#!/usr/bin/env python3
"""De nya ljuden till ABC väska T ur CC0-ljud på Freesound (originalen i produktion/ljud-original/openverse/abc-vaska-t/).
Klipper ut händelsen, mjukar upp (hög- och lågpass), tonar in och ut och lägger toppen på −9 dBFS. Skriver assets/ljud/effekter/<namn>/<namn>-N.m4a

  uv run --with numpy produktion/youtube/alfabet/abc-vaska-t/gor-ljud.py
"""
import subprocess
from pathlib import Path
import numpy as np
ROT = Path(__file__).resolve().parents[4]
ORIG, UT, SR = ROT / "produktion/ljud-original/openverse/abc-vaska-t", ROT / "assets/ljud/effekter", 48000
# namn, original, från, till, högpass, lågpass, in, ut
L = [("kalastuta-1", 379617, 27.93, 28.60, 200, 2400, .02, .10),      # låg ton (685 Hz), 0,65 s: älgen hemma
     ("kalastuta-2", 379617, 7.63, 8.40, 200, 2400, .02, .12),        # 0,75 s: på kalaset
     ("nysning-1", 686480, 0.10, 1.15, 120, 7000, .02, .10), ("nysning-2", 539224, 1.68, 2.16, 100, 6000, .02, .10),
     ("galgar-1", 248020, 1.66, 3.30, 200, 7000, .02, .20), ("garderob-knarr-1", 778462, 0.00, 0.85, 150, 4000, .03, .15),
     ("sax-klipp-1", 629513, 0.52, 0.78, 200, 9000, .01, .06), ("papperstuta-rulle-1", 710764, 0.84, 1.84, 300, 8000, .08, .15)]
las = lambda i: np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(ORIG / f"{i}.mp3"), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
def band(x, lo, hi):
    X, f = np.fft.rfft(x), np.fft.rfftfreq(len(x), 1 / SR)
    return np.fft.irfft(X / np.sqrt(1 + (lo / np.maximum(f, 1)) ** 4) / np.sqrt(1 + (f / hi) ** 6), len(x))
def tona(x, a, b):
    x = x.copy(); a, b = int(a * SR), int(b * SR); x[:a] *= np.linspace(0, 1, a); x[-b:] *= np.linspace(1, 0, b) ** 1.5; return x
def spara(namn, x):
    x = x / np.abs(x).max() * 10 ** (-9 / 20); m = UT / namn.rsplit("-", 1)[0]; m.mkdir(exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "aac", "-b:a", "160k", str(m / f"{namn}.m4a")], input=x.astype(np.float32).tobytes(), check=True)
    print(namn, round(len(x) / SR, 2), "s")
for namn, i, a, b, lo, hi, inn, ut in L: spara(namn, tona(band(las(i)[int(a * SR):int(b * SR)], lo, hi), inn, ut))
# leksakståget: samma ånglokspuff, en kvart upp så att den låter liten, fyra puffar i jämn takt med betoning på den första. Går att loopa
p = las(623817); p = np.interp(np.arange(0, len(p), 1.335), np.arange(len(p)), p); p = tona(band(p, 120, 3500), .004, .08); steg = int(.36 * SR)
x = np.zeros(4 * steg)
for k, v in enumerate((1., .62, .8, .62)): q = p[:steg] * v; q[-1200:] *= np.linspace(1, 0, 1200); x[k * steg:k * steg + len(q)] += q
spara("tuff-leksak-1", x)
