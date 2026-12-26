#!/usr/bin/env python3
"""Mopedljudet till ABC väska M ur ett CC0-ljud på Freesound (originalet i produktion/ljud-original/openverse/abc-vaska-m/).
Fyra enskilda puttar ur en riktig vespa, dämpade och glesade till en liten leksaksmoped: putt, putt, putt. Toppen −9 dBFS.
Skriver assets/ljud/effekter/moped-leksak/moped-leksak-1.m4a (går, loopas) och -2 (saktar in och stannar)

  uv run --with numpy produktion/youtube/alfabet/abc-vaska-m/gor-ljud.py
"""
import subprocess
from pathlib import Path
import numpy as np
ROT = Path(__file__).resolve().parents[4]
ORIG, UT, SR = ROT / "produktion/ljud-original/openverse/abc-vaska-m/448131.mp3", ROT / "assets/ljud/effekter/moped-leksak", 48000
x = np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(ORIG), "-ac", "1", "-ar", str(SR), "-f", "f32le", "-"], capture_output=True, check=True).stdout, np.float32).astype(float)
x = x[int(17.5 * SR):int(24.5 * SR)]
F, f = np.fft.rfft(x), np.fft.rfftfreq(len(x), 1 / SR)
x = np.fft.irfft(F / np.sqrt(1 + (110 / np.maximum(f, 1)) ** 4) / np.sqrt(1 + (f / 1300) ** 6), len(x))
# de fyra tydligaste puttarna: starkast över sin omgivning, minst 0,3 s isär
r = np.sqrt(np.convolve(x ** 2, np.ones(480) / 480, "same")); lugn = np.convolve(r, np.ones(9600) / 9600, "same"); k = (r / (lugn + 1e-6)) * (r > np.percentile(r, 85)); k[:9600] = 0; k[-9600:] = 0
topp = []
while len(topp) < 4: i = int(np.argmax(k)); topp.append(i); k[max(0, i - 14400):i + 14400] = 0
def putt(i):
    q = x[i - int(.018 * SR):i + int(.085 * SR)].copy(); n = len(q); a = int(.006 * SR)
    q[:a] *= np.linspace(0, 1, a); q *= np.exp(-np.maximum(0, np.arange(n) - .03 * SR) / (.022 * SR)); q[-a:] *= np.linspace(1, 0, a); return q / np.abs(q).max()
P = [putt(i) for i in topp]
def spara(namn, tider, langd):
    y = np.zeros(int(langd * SR))
    for j, (t, v) in enumerate(tider): q = P[j % 4] * v; a = int(t * SR); q = q[:len(y) - a]; y[a:a + len(q)] += q
    y *= 10 ** (-9 / 20) / np.abs(y).max(); UT.mkdir(exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(SR), "-ac", "1", "-i", "-", "-c:a", "aac", "-b:a", "160k", str(UT / f"{namn}.m4a")], input=y.astype(np.float32).tobytes(), check=True)
    print(namn, round(langd, 2), "s")
STEG = .15
spara("moped-leksak-1", [(j * STEG, [1., .7, .85, .7][j % 4]) for j in range(16)], 16 * STEG)
t, s, L = 0., STEG, []
for j in range(9): L.append((t, 1. - .06 * j)); t += s; s *= 1.16
spara("moped-leksak-2", L, t + .1)
