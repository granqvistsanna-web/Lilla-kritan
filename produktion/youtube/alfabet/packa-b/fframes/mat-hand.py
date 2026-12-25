#!/usr/bin/env python3
"""Mäter var saken är i bild när älgen håller upp den och när handen släpper den i kastet (TING.hand och TING.slapp i src/video.rs),
och bullens plats i den sittande älgens hand (BULL_HAND). Renderar bildrutorna och letar upp sakens bild i dem (minsta färgskillnad).

  python3 mat-hand.py        (från den här mappen, cargo i PATH)
"""
import os, re, subprocess, tempfile
import numpy as np
from PIL import Image

ES = 0.85
SAKER = {1: ("banan", -50, .7), 2: ("bulle", -12, .62), 3: ("filt", -6, .6), 4: ("blabar", -12, .62), 5: ("bok", -14, .66)}
src = open("src/video.rs").read()
t0, t = {}, 0.0
for i, d in re.findall(r'slag\("(\w+)", \w+, ([\d.]+)', src): t0[i] = t; t += float(d)
jobb = []      # (namn, tid, bild, vinkel, skala i bild, gissning, kamera)
for i, (n, v, sk) in SAKER.items():
    jobb.append((f"hand {i}", t0[f"{i}e"] + 0.3, n, v, sk * ES, (960, 450), None))
    jobb.append((f"slapp {i}", t0[f"{i}g"] + (1.9 if i == 3 else 0.6) - 1 / 30, n, v, sk * ES, (950, 430), None))
jobb.append(("BULL_HAND", t0["g7"] + 1.6, "bulle", 0, .62 * ES * .9, (1640, 615), (900, 480, .9)))
d = tempfile.mkdtemp(prefix="mat-")
subprocess.run(["cargo", "run", "--release", "-q", "--", "frame", ",".join(f"{j[1]:.4f}s" for j in jobb), "-o", d], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
filer = sorted(os.listdir(d), key=lambda f: float(f[:-5]))
for (namn, tid, bild, v, sk, (gx, gy), kam), f in zip(sorted(jobb, key=lambda j: j[1]), filer):
    ruta = np.asarray(Image.open(os.path.join(d, f)).convert("RGB")).astype(np.float32)
    im = Image.open(f"media/{bild}.png").convert("RGBA")
    im = im.resize((round(im.width * sk), round(im.height * sk)), Image.LANCZOS).rotate(-v, expand=True, resample=Image.BICUBIC)
    m = np.asarray(im).astype(np.float32); al = m[..., 3] > 200
    al[int(al.shape[0] * .8):] = False          # nedersta delen kan ligga bakom handen
    h, w = al.shape
    def fel(cx, cy):
        x, y = round(cx - w / 2), round(cy - h / 2)
        if x < 0 or y < 0 or x + w > 1920 or y + h > 1080: return 1e9
        return float(np.abs(ruta[y:y + h, x:x + w] - m[..., :3])[al].mean())
    bast = (1e9, gx, gy)
    for steg, r in [(8, 120), (2, 10), (1, 2)]:
        _, bx, by = bast
        bast = min((fel(x, y), x, y) for x in range(bx - r, bx + r + 1, steg) for y in range(by - r, by + r + 1, steg))
    e, x, y = bast
    if kam: x, y = (x - 960) / kam[2] + kam[0], (y - 540) / kam[2] + kam[1]
    print(f"{namn}: [{x:.0f}., {y:.0f}.]   fel {e:.1f}  ({f})")
print("bilderna:", d)
