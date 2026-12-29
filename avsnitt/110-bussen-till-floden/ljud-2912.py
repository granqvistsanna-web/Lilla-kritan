#!/usr/bin/env python3
"""Ljuden från 29/12 (ElevenLabs Sound Effects) ur produktion/ljud-original/elevenlabs/110-floden/ -> assets/ljud/effekter/: strutsens läte, stegen när den springer, motorbåten."""
import subprocess, numpy as np
from pathlib import Path
R = Path(__file__).resolve().parents[2]; O = R / 'produktion/ljud-original/elevenlabs/110-floden'; UT = R / 'assets/ljud/effekter'; SR = 48000
def las(f): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', O / f'{f}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
def gor(namn, x, inn=.01, ut=.1):      # tonad i kanterna, topp −3 dBFS
    k = np.arange(len(x)) / SR; x = x * np.minimum(1, k / inn) * np.clip((len(x) / SR - k) / ut, 0, 1); x = np.repeat((x * 10 ** (-3 / 20) / abs(x).max())[:, None], 2, 1); d = UT / namn.rsplit('-', 1)[0]; d.mkdir(exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'aac', '-b:a', '192k', d / f'{namn}.m4a'], input=x.astype(np.float32).tobytes(), check=True); print(namn, round(len(x) / SR, 2), 's')
def bit(f, a, b): return las(f)[int(a * SR):int(b * SR)]
gor('struts-hoo-1', bit('struts-a-1', 0, 1.25), ut=.25); gor('struts-hoo-2', bit('struts-a-2', 0, 1.15), ut=.25)
s = las('spring-1'); h = 240; e = np.array([np.abs(s[i:i + h]).max() for i in range(0, len(s) - h, h)]); steg = []      # stegen: topparna i filen, minst 0,2 s emellan
for i in np.argsort(-e):
    if all(abs(i - j) * h / SR > .2 for j in steg): steg.append(i)
    if len(steg) == 2: break
for n, i in enumerate(sorted(steg), 1): a = max(i * h - int(.02 * SR), 0); gor(f'struts-steg-{n}', s[a:a + int(.17 * SR)], .004, .08)
b = las('bat-2'); gor('bat-motor-1', b[:int(8.6 * SR)], .6, .8)
gor('bat-forbi-1', b[:int(8.8 * SR)], 3.2, 3.6)      # åker förbi: växer och tonar bort
