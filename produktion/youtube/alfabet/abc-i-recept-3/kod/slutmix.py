"""Tvåpass ljudnormalisering av I-förhandsvisningen. Bevarar den ursprungliga mixen."""
from pathlib import Path
import json
import re
import subprocess

BASE = Path(__file__).resolve().parents[1]
FILE = BASE / 'abc-i-recept-3.mp4'
QA = BASE / 'granskning'
OLD = BASE / 'aldre/abc-i-recept-3-fore-ljudmix.mp4'


def run(args):
    return subprocess.run(['ffmpeg', '-hide_banner', *args], capture_output=True, text=True, check=True)


def json_stats(output):
    return json.loads(re.findall(r'\{[^{}]+\}', output)[-1])


OLD.parent.mkdir(exist_ok=True)
source = FILE
stats = json_stats(run(['-i', str(source), '-af',
    'loudnorm=I=-14:TP=-2.2:LRA=11:print_format=json', '-vn', '-f', 'null', '-']).stderr)
(QA / 'mix-fore.json').write_text(json.dumps(stats, indent=2) + '\n')
target = BASE / 'abc-i-recept-3-mix.mp4'
af = ('loudnorm=I=-14:TP=-2.2:LRA=11:'
      f"measured_I={stats['input_i']}:measured_TP={stats['input_tp']}:"
      f"measured_LRA={stats['input_lra']}:measured_thresh={stats['input_thresh']}:"
      f"offset={stats['target_offset']}:linear=true:print_format=json")
result = run(['-y', '-i', str(source), '-map', '0:v:0', '-map', '0:a:0',
              '-c:v', 'copy', '-af', af, '-ar', '48000', '-c:a', 'aac',
              '-b:a', '192k', '-movflags', '+faststart', str(target)])
check = run(['-i', str(target), '-af', 'ebur128=peak=true', '-vn', '-f', 'null', '-']).stderr
lufs = float(re.findall(r'\n\s+I:\s+(-?[\d.]+) LUFS', check)[-1])
true_peak = float(re.findall(r'Peak:\s+(-?[\d.]+) dBFS', check)[-1])
assert true_peak <= -1.5, (lufs, true_peak)
assert -15.5 <= lufs <= -13.0, lufs
def video_hash(path):
    return subprocess.check_output(['ffmpeg', '-v', 'error', '-i', str(path),
        '-map', '0:v:0', '-c', 'copy', '-f', 'hash', '-hash', 'sha256', '-'], text=True).strip()
assert video_hash(source) == video_hash(target)
if not OLD.exists():
    FILE.rename(OLD)
target.replace(FILE)
(QA / 'slutmix.json').write_text(json.dumps({
    'lufs': lufs, 'true_peak_dbtp': true_peak,
    'videostrom_oforandrad': True, 'aldre': str(OLD),
    'loudnorm': json_stats(result.stderr)}, ensure_ascii=False, indent=2) + '\n')
print(f'Slutmix: {lufs:.1f} LUFS, true peak {true_peak:.1f} dBTP. Bildströmmen oförändrad.')
