#!/usr/bin/env python3
"""Nivåjustera delade I-tagningar; kör från repots rot efter klippkontrollen."""
from pathlib import Path
import json
import re
import subprocess
import numpy as np

BASE = Path(__file__).resolve().parent
ROOT = BASE.parents[3]
ROST = ROOT / 'assets/ljud/roster/alfabet/abc-i-recept-3'
QA = BASE / 'ljudkontroll'


def pcm(path):
    return np.frombuffer(subprocess.check_output([
        'ffmpeg', '-v', 'error', '-i', str(path), '-ac', '1',
        '-ar', '48000', '-f', 'f32le', '-']), dtype=np.float32)


def peak(samples):
    return float(20 * np.log10(max(float(np.max(np.abs(samples))), 1e-12)))


def duration(path):
    return float(subprocess.check_output([
        'ffprobe', '-v', 'error', '-show_entries', 'format=duration',
        '-of', 'csv=p=0', str(path)], text=True))


def main():
    records, levels = {}, []
    for voice, script in [('malin', 'malin-i-recept-3.txt'),
                          ('olivia', 'olivia-i-recept-3.txt')]:
        lines = (BASE / script).read_text().splitlines()
        records[voice] = []
        for line in lines:
            name, tag, text = re.fullmatch(r'(\S+)\s+\[([^\]]+)\]\s+(.+)', line).groups()
            source = ROST / f'{voice}-1/{name}.m4a'
            target = ROST / f'{name}.m4a'
            assert source.exists(), source
            samples = pcm(source)
            before = peak(samples)
            assert before > -40, (name, 'tyst klipp', before)
            gain = -3.6 - before
            # Mät även efter AAC-kodning; justera vid eventuell intersample-topp.
            for attempt in range(4):
                subprocess.run([
                    'ffmpeg', '-v', 'error', '-y', '-i', str(source),
                    '-af', f'volume={gain:.5f}dB', '-ar', '44100',
                    '-c:a', 'aac', '-b:a', '128k', str(target)], check=True)
                check = subprocess.run([
                    'ffmpeg', '-hide_banner', '-i', str(target), '-af',
                    'ebur128=peak=true', '-f', 'null', '-'],
                    capture_output=True, text=True, check=True)
                true_peak = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', check.stderr)[-1])
                after = peak(pcm(target))
                if max(after, true_peak) <= -3.0:
                    break
                gain -= max(after, true_peak) + 3.2
            assert max(after, true_peak) <= -3.0, name
            length = duration(target)
            records[voice].append({
                'id': name, 'text': text, 'tagg': tag,
                'fil': '/' + str(target.relative_to(ROOT)), 'langd': length})
            levels.append({'id': name, 'rost': voice, 'langd_s': length,
                           'topp_fore_dbfs': round(before, 3),
                           'andring_db': round(gain, 3),
                           'topp_efter_dbfs': round(after, 3),
                           'true_peak_dbtp': true_peak})
    assert len(records['malin']) == 60 and len(records['olivia']) == 9
    for voice, rows in records.items():
        (BASE / f'{voice}-klipp.json').write_text(json.dumps(rows, ensure_ascii=False, indent=2) + '\n')
    (BASE / 'ljudning-klipp.json').write_text(json.dumps(
        [r for r in records['olivia'] if r['id'].startswith('p-')],
        ensure_ascii=False, indent=2) + '\n')
    (QA / 'normalisering.json').write_text(json.dumps(levels, ensure_ascii=False, indent=2) + '\n')
    print(f"68 klipp klara, högsta true peak {max(r['true_peak_dbtp'] for r in levels):.1f} dBTP", flush=True)


if __name__ == '__main__':
    main()
