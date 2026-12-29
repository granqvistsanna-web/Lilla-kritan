#!/usr/bin/env python3
"""De nya ljuden till ABC väska A, ur filer vi redan har och tre CC0-ljud (Balloon Squeaks 2 och 4, Geoff-Bremner-Audio, och glass beads 02, Anthousai, Freesound). Inga krediter.
  ballong-gnek-1, -2, -3   gummi som gnids: kort, kort, långt (armpuffarna)
  parlor-klirr-1, -2       pärlor som klirrar: armbanden
  alg-nynn-1, -2           älgens eget ooo stämt till en liten egen melodi (E G A, G E D), och en lång ton (G). Inga ord
  simhall-1                badvattnet med eko, 30 s, loopas

  uv run --with numpy produktion/youtube/alfabet/abc-vaska-a/gor-ljud.py
"""
import subprocess
from pathlib import Path
import numpy as np
ROT = Path(__file__).resolve().parents[4]; E = ROT / "assets/ljud/effekter"; O = ROT / "produktion/ljud-original/openverse/abc-vaska-a"; HZ = 48000
def las(f, filt="anull"): return np.frombuffer(subprocess.run(["ffmpeg", "-v", "error", "-i", str(f), "-af", filt, "-f", "f32le", "-ac", "1", "-ar", str(HZ), "-"], capture_output=True, check=True).stdout, np.float32).copy()
def tona(x, inn, ut): n, m = int(inn * HZ), int(ut * HZ); x = x.copy(); x[:n] *= np.linspace(0, 1, n); x[-m:] *= np.linspace(1, 0, m); return x
def spara(x, namn, topp=-9.):
    x = x / np.abs(x).max() * 10 ** (topp / 20); d = E / namn.rsplit("-", 1)[0]; d.mkdir(exist_ok=True)
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "f32le", "-ar", str(HZ), "-ac", "1", "-i", "-", "-c:a", "aac", "-b:a", "160k", str(d / f"{namn}.m4a")], input=x.astype(np.float32).tobytes(), check=True); print(namn, round(len(x) / HZ, 2))
bit = lambda x, a, b: tona(x[int(a * HZ):int(b * HZ)], 0.015, 0.06)
a, b = las(O / "725627_10643461-hq.mp3", "highpass=f=200,lowpass=f=5000"), las(O / "725629_10643461-hq.mp3", "highpass=f=200,lowpass=f=5000")
spara(bit(b, 0.05, 0.36), "ballong-gnek-1"); spara(bit(b, 0.33, 0.72), "ballong-gnek-2"); spara(bit(a, 2.15, 3.35), "ballong-gnek-3")
c = las(O / "399006_5923045-hq.mp3", "highpass=f=300,lowpass=f=9000"); spara(bit(c, 6.06, 6.58), "parlor-klirr-1"); spara(bit(c, 0.0, 0.42), "parlor-klirr-2")
# nynnandet: den jämna delen av alg-ooo-3 (174 Hz) flyttad till tonen, utan att tempot ändras
def ton(hz, langd):
    k = hz / 174.; x = las(E / "alg-ooo/alg-ooo-3.m4a", f"atrim=0.36:1.2,asetrate={round(HZ * k)},aresample={HZ},atempo={min(2., max(.5, 0.84 / k / langd)):.4f}"); n = int(langd * HZ); x = np.pad(x, (0, max(0, n - len(x))))[:n]; return tona(x, 0.05, 0.09)
E3, G3, A3, D3 = 164.8, 196., 220., 146.8
spara(np.concatenate([ton(E3, .4), ton(G3, .4), ton(A3, .8), ton(G3, .4), ton(E3, .4), ton(D3, .8)]), "alg-nynn-1"); spara(ton(G3, 1.3), "alg-nynn-2")
# simhallen: lugnt badvatten med långt eko, skarven överblandad 2 s
x = las(E / "badrumsljud/badrumsljud-1.m4a", "atrim=20:52,aecho=0.8:0.7:90|170|310|520:0.45|0.35|0.25|0.15,lowpass=f=3500"); n = 2 * HZ; y = x[:30 * HZ].copy(); k = np.linspace(0, 1, n); y[:n] = y[:n] * k + x[30 * HZ:32 * HZ] * (1 - k); spara(y, "simhall-1", -14.)
