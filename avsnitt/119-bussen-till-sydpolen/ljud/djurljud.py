#!/usr/bin/env python3
"""Djurlätena till 119: python3 ljud/djurljud.py  ->  ljud/*.m4a och ljud/lyssna.mp4 (alla efter varandra, med djuret i bild).
Originalen: Freesound, CC0, i produktion/ljud-original/openverse/119-sydpolen/ (705861 storkar, 680734 sjölejon, 705839 och 459341 pingvin) och vår egen mu-5."""
import subprocess, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy.signal import butter, resample, sosfiltfilt
H = Path(__file__).resolve().parent; R = H.parents[2]; O = R / 'produktion/ljud-original/openverse/119-sydpolen'; SR = 48000
def las(f, a, d): return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-ss', str(a), '-t', str(d), '-i', f, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32).astype(float)
def ton(x, inn, ut): k = np.arange(len(x)) / SR; return x * np.minimum(1, k / inn) * np.clip((len(x) / SR - k) / ut, 0, 1)
def tag(f, a, d, fart, l, h, inn, ut, driv, topp=-6):      # fart < 1: långsammare och djupare. driv: mjuk mättnad, så att det låga hörs i en telefon
    x = las(f, a, d); x = resample(x, int(len(x) / fart)); x = np.tanh(driv * x / abs(x).max())
    x = ton(sosfiltfilt(butter(3, [l, h], 'bandpass', fs=SR, output='sos'), x), inn, ut); return x * 10 ** (topp / 20) / abs(x).max()
LJUD = [('albatross-klapper-1', 'Albatrossen A', tag(O / '705861.mp3', 6.03, .95, .9, 500, 4200, .004, .06, 1.5)),       # sex lugna klapp
        ('albatross-klapper-2', 'Albatrossen B', tag(O / '705861.mp3', 3.05, .8, .85, 500, 3800, .004, .2, 1.5)),        # ett tätt, rullande klapper
        ('sjoelefant-moo-1', 'Sjöelefanten A', tag(R / 'assets/ljud/effekter/mu/mu-5.m4a', .12, 1.4, .56, 70, 1500, .1, .4, 1.8, -15)),
        ('sjoelefant-moo-2', 'Sjöelefanten B', tag(O / '680734.mp3', 0, .87, 1.0, 55, 1300, .1, .3, 5, -14)),
        ('pingvin-trut-1', 'Pingvinen A', tag(O / '705839.mp3', .045, .235, .72, 300, 3200, .015, .08, 1.2, -10)),
        ('pingvin-trut-2', 'Pingvinen B', tag(O / '459341.mp3', 0, .232, .8, 250, 2600, .012, .08, 1., -8))]
for n, _, x in LJUD:
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '2', '-i', '-', '-c:a', 'aac', '-b:a', '192k', H / f'{n}.m4a'], input=np.repeat(x[:, None], 2, 1).astype(np.float32).tobytes(), check=True); print(n, round(len(x) / SR, 2), 's')
# lyssningsprovet: varje ljud två gånger, 5 s per djur
sys.path.insert(0, str(H.parent / 'original')); from fonsterprov import djur
F = ImageFont.truetype(str(R / 'produktion/kritans-resa/nalle-flow/intro/media/Fredoka-Bold.ttf'), 90); BG = Image.open(H.parent / 'lager/syd.jpg').convert('RGBA'); spar = np.zeros(len(LJUD) * 5 * SR)
for i, (n, namn, x) in enumerate(LJUD):
    f = BG.copy(); art = n.split('-')[0]; djur(f, art, {}, dict(albatross=520, sjoelefant=560, pingvin=520)[art], 960, 960); ImageDraw.Draw(f).text((960, 170), namn, fill='#24487A', font=F, anchor='mm'); f.convert('RGB').resize((1280, 720)).save(H / f'p{i}.png')
    for s in (.6, 3.): a = int((i * 5 + s) * SR); y = x[:(i + 1) * 5 * SR - a]; spar[a:a + len(y)] += y
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '1/5', '-i', H / 'p%d.png', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-r', '30', '-c:v', 'libx264', '-crf', '20', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k', '-shortest', H / 'lyssna.mp4'], input=spar.astype(np.float32).tobytes(), check=True)
for i in range(len(LJUD)): (H / f'p{i}.png').unlink()
