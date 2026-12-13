#!/usr/bin/env python3
# Nya leopardljud 9–18 (Sanna 2026-12-13): klipper tystnaden, topp −3 dBFS, lägger i ljudbanken och bygger provlyssna-nya-spinn.m4a
import os, re, subprocess, tempfile
R = os.path.abspath(os.path.dirname(__file__) + '/../../..'); O = R + '/produktion/ljud-original/effekter/spinn-gullig/'; E = R + '/assets/ljud/effekter/spinn-gullig/'
VAL = {9: ('besviken', 1, 3), 10: ('ledsen', 1), 11: ('häpen', 1, 2), 12: ('stolt', 1, 2), 13: ('tar i', 1, 2), 14: ('lättad', 1, 3), 15: ('vaknar', 2), 16: ('undrar', 1, 2), 17: ('ivrig', 1, 3), 18: ('fniss i tassen', 1, 3)}
def ff(*a): return subprocess.run(['ffmpeg', '-hide_banner', '-y', *a], capture_output=True, text=True, check=True).stderr
def topp(f): return float(re.search(r'max_volume: ([-0-9.]+)', ff('-i', f, '-af', 'volumedetect', '-f', 'null', '-'))[1])
def langd(f): return float(subprocess.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
TRIM = 'silenceremove=start_periods=1:start_threshold=-45dB:start_silence=0.03'
t, ut, rad = 0, [], []
with tempfile.TemporaryDirectory() as T:
    for n, (namn, *tag) in VAL.items():
        for i, tn in enumerate(tag):
            src, w, m = f'{O}spinn-gullig-{n}_tagning{tn}.mp3', f'{T}/{n}{i}.wav', f'{E}spinn-gullig-{n}{"b" if i else ""}.m4a'
            ff('-i', src, '-af', f'{TRIM},areverse,{TRIM.replace("0.03", "0.12")},afade=t=in:d=0.04,areverse,aresample=48000', '-ac', '1', w)
            ff('-i', w, '-af', f'volume={-3 - topp(w)}dB', '-c:a', 'aac', '-b:a', '160k', m)
            L = langd(m); rad.append(f'{int(t // 60)}:{t % 60:04.1f}  {n}{"b" if i else ""} {namn}  ({L:.2f} s, topp {topp(m):.1f})'); t += L + 1; ut.append(m)
    ff(*sum((['-i', f] for f in ut), []), '-filter_complex', ''.join(f'[{i}]volume=-6dB,apad=pad_dur=1[a{i}];' for i in range(len(ut))) + ''.join(f'[a{i}]' for i in range(len(ut))) + f'concat=n={len(ut)}:v=0:a=1', '-c:a', 'aac', '-b:a', '160k', os.path.dirname(os.path.abspath(__file__)) + '/provlyssna-nya-spinn.m4a')
open(os.path.dirname(os.path.abspath(__file__)) + '/provlyssna-nya-spinn.txt', 'w').write('\n'.join(rad) + '\n'); print(*rad, sep='\n')
