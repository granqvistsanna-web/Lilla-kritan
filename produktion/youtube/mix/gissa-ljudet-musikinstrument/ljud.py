#!/usr/bin/env python3
"""De tio instrumentljuden: assets/ljud/effekter/gissa-<sak>/gissa-<sak>-1.m4a (originalet), jämnat till ljud/<sak>.m4a, och ljud.json.

  python3 ljud.py            jämnar det som finns i effekter/ (byt en fil där och kör om)
  python3 ljud.py --toner    gör först om ljuden av de fria källorna (toner.py, och xylofonen av effekter/xylofon/)

slag i ljud.json = när tonerna kommer, mätt i ljudet: filmen låter trumpinnarna, stråken och klubborna följa dem.
"""
import json, subprocess as sp, sys, tempfile
from pathlib import Path
import numpy as np
HAR = Path(__file__).resolve().parent; ROT = HAR.parents[3]; E = ROT / 'assets/ljud/effekter'
S = 'trumma piano gitarr trumpet flojt fiol triangel maracas dragspel xylofon'.split(); MAL = -15.5; ut = {}
SLAG = dict(trumma=[0, .55, 1.1], piano=[0, .36, .72, 1.08, 1.44], gitarr=[0, 1.1, 2.2], trumpet=[0, .32, .64], flojt=[0, .54, 1.08, 1.62], fiol=[0, 1.25, 1.65],
            triangel=[0], maracas=[0, .42, .84, 1.01, 1.18, 1.35], dragspel=[0, 1.17, 2.1, 2.75], xylofon=[0, .32, .64, .96, 1.28])   # när, om filen är ur --toner
def ff(*a): return sp.run(['ffmpeg', '-y', '-nostats', *map(str, a)], capture_output=True, text=True).stderr
def matt(f): o = ff('-i', f, '-af', 'apad=pad_dur=1,ebur128=peak=true', '-f', 'null', '-').rsplit('Summary', 1)[1]; return float(o.split('I:')[1].split()[0]), float(o.split('Peak:')[1].split()[0])
def langd(f): return float(sp.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout)
if '--toner' in sys.argv:
    with tempfile.TemporaryDirectory() as T:
        sp.run([sys.executable, HAR / 'toner.py', T], check=True)
        i = [x for n in 'cdefg' for x in ('-i', E / f'xylofon/xylofon-{n}.m4a')]
        ff(*i, '-filter_complex', ''.join(f'[{j}]adelay={320 * j}:all=1[a{j}];' for j in range(5)) + '[a0][a1][a2][a3][a4]amix=inputs=5:normalize=0,atrim=0:2.4', f'{T}/xylofon.wav')
        for n in S:
            (E / f'gissa-{n}').mkdir(exist_ok=True); topp = matt(f'{T}/{n}.wav')[1]; l = langd(f'{T}/{n}.wav')
            ff('-i', f'{T}/{n}.wav', '-af', f'aresample=48000,volume={-9 - topp}dB,afade=t=out:st={l - .35:.2f}:d=0.35', '-ac', 1, '-c:a', 'aac', '-b:a', '192k', E / f'gissa-{n}/gissa-{n}-1.m4a')
(HAR / 'ljud').mkdir(exist_ok=True)
for n in S:
    f = E / f'gissa-{n}/gissa-{n}-1.m4a'; u = HAR / f'ljud/{n}.m4a'; l0, p0 = matt(f)
    g = min(MAL - l0, -2 - p0 + (12 if n == "maracas" else 6))   # topparna tas ner högst 6 dB, som i hemma; maracas är bara korta toppar
    ff('-i', f, '-af', f'aresample=48000,volume={g}dB,alimiter=limit=0.75:attack=2:release=60:level=disabled', '-c:a', 'aac', '-b:a', '192k', u); l, p = matt(u)
    x = np.frombuffer(sp.run(['ffmpeg', '-v', 'error', '-i', u, '-ac', '1', '-ar', '8000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    e = np.sqrt(np.convolve(x ** 2, np.ones(80) / 80, 'same')); t0 = float(np.argmax(e > .1 * e.max())) / 8000   # när första tonen hörs
    ut[n] = dict(fil=str(u.relative_to(ROT)), langd=round(langd(f), 2), x=round(10 ** ((l - MAL) / 20), 3), slag=[round(t0 + s, 2) for s in SLAG[n]])
    print(f'{n:9} {ut[n]["langd"]:.2f} s  +{g:.1f} dB -> {l} LUFS, topp {p}, första ton {t0:.2f} s')
json.dump(ut, open(HAR / 'ljud.json', 'w'), indent=2)
# alla i rad, 0,8 s emellan
i = [x for n in S for x in ('-i', HAR / f'ljud/{n}.m4a')]
ff(*i, '-filter_complex', ''.join(f'[{j}]apad=pad_dur=0.8[a{j}];' for j in range(10)) + ''.join(f'[a{j}]' for j in range(10)) + 'concat=n=10:v=0:a=1', '-c:a', 'aac', '-b:a', '160k', HAR / 'provlyssna-ljud.m4a')
