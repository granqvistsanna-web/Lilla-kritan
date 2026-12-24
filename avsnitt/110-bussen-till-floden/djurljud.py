#!/usr/bin/env python3
"""Djurljuden till 110 ur originalen (Freesound, CC0) i produktion/ljud-original/openverse/110-floden/ -> assets/ljud/effekter/."""
import subprocess, numpy as np
from pathlib import Path
from scipy.signal import butter, sosfiltfilt, resample
R = Path(__file__).resolve().parents[2]; O = R / 'produktion/ljud-original/openverse/110-floden'; UT = R / 'assets/ljud/effekter'; SR = 48000
def las(f, a, d): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(d), '-i', O / f'{f}.mp3', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
def fil(x, l, h): return sosfiltfilt(butter(3, [l, h], 'bandpass', fs=SR, output='sos'), x)
def ton(x, inn=.03, ut=.12): k = np.arange(len(x)) / SR; return x * np.minimum(1, k / inn) * np.clip((len(x) / SR - k) / ut, 0, 1)
def gor(namn, x, driv=2.5):      # mjuk mättnad (tätare, och övertoner som hörs i en telefon), topp −3 dBFS
    x = np.tanh(driv * x / abs(x).max()); x = np.repeat((x * 10 ** (-3 / 20) / abs(x).max())[:, None], 2, 1); d = UT / namn.rsplit('-', 1)[0]; d.mkdir(exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'aac', '-b:a', '192k', d / f'{namn}.m4a'], input=x.astype(np.float32).tobytes(), check=True); print(namn, round(len(x) / SR, 2), 's')
def tag(f, a, d, fart, l, h, inn=.03, ut=.12): x = las(f, a, d); return ton(fil(resample(x, int(len(x) / fart)), l, h), inn, ut)      # fart < 1: långsammare och djupare
# strutsen: ett dovt, runt bo-bo (en duvas låga kuttrande, sänkt), och ett kortare ur en emus riktiga brum
for i, (f, a, d, v, h, l1) in enumerate((('855913', .4, .72, .62, 900, .55), ('861137', .06, .34, .85, 1100, 1.)), 1):
    x = tag(f, a, d, v, 90, h, .05, .2); y = tag(f, a, d * l1, v, 90, h, .05, .12); gor(f'struts-bo-{i}', np.concatenate([y * .8, np.zeros(int(.09 * SR)), x]))
gor('noshorning-puff-1', tag('535810', 4.68, .42, .85, 80, 2600)); gor('noshorning-puff-2', tag('535810', 7.12, .45, .85, 80, 2600)); gor('noshorning-puff-3', tag('535810', 1.22, .72, .75, 80, 1800))
gor('krokodil-brum-1', tag('575933', 4.5, .7, .62, 60, 1100, .15, .35), 6); gor('krokodil-brum-2', tag('575933', 1.8, .72, .55, 60, 1100, .15, .4), 6)
gor('fjader-prassel-1', tag('688555', .15, .6, 1., 200, 5000)); gor('fjader-prassel-2', tag('207275', 13.8, 1.1, 1., 250, 5000))
gor('skrap-bark-1', tag('846406', .75, .34, .8, 160, 2400, .12, .2)); gor('skrap-bark-2', tag('846406', .05, .34, .8, 160, 2400, .12, .2))
