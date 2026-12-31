#!/usr/bin/env python3
"""Mäter var saken är i bild när älgen håller upp den (Ting.hand) och när handen släpper den i kastet (Ting.slapp). Renderar
bildrutorna och letar upp sakens bild i dem (minsta färgskillnad). Skriver raderna att klistra in i film.rs.

  uv run --with pillow --with numpy motor/mat-hand.py k [--till g7+1.6:bulle:0:0.62:1640,615 …]

--till: ett eget ögonblick, slag+s : bilden : vinkeln i handen : sakens skala i handen (sak()) : ungefär var i bild (skärmens px).
Svaret är i världens mått, alltså det som hemma()/ute() ritar i. Fel över ca 25 betyder att den inte hittades: titta på bildrutan.
"""
import os, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image

ABC = Path(__file__).resolve().parents[1]; ROT = ABC.parents[3]
HAR = ABC / sys.argv[1]
ES = 0.85
subprocess.run(["cargo", "build", "--release", "-q"], cwd=HAR, check=True, stderr=subprocess.DEVNULL)
prog = str(ROT / f"target-rust/release/abc_vaska_{sys.argv[1]}")
kor = lambda *a: subprocess.run([prog, *a], cwd=HAR, check=True, capture_output=True, text=True).stdout.split("\n")[:-1]
jobb = []      # (namn, tid, bild, vinkel, skala, gissning)
slagen = {r.split()[0] for r in kor("tid")}      # en slinga utan frågan (e) mäts i närbilden (d): samma pose
for r in kor("saker"):
    i, bild, v, sk = r.split(); v, sk = float(v), float(sk)
    jobb.append((f"{bild} hand", f"{i}e+0.3" if f"{i}e" in slagen else f"{i}d+0.3", bild, v, sk, (960, 450)))
    if i != "3": jobb.append((f"{bild} slapp", f"{i}g+{0.6 - 1 / 30:.4f}", bild, v, sk, (950, 430)))
for x in sys.argv[sys.argv.index("--till") + 1:] if "--till" in sys.argv else []:
    nar, bild, v, sk, var = x.split(":"); jobb.append((f"{bild} {nar}", nar, bild, float(v), float(sk), tuple(map(int, var.split(",")))))
kam = [tuple(map(float, r.split()[1:])) for r in kor("tid", *[j[1] for j in jobb])]      # sekunden och kameran
d = Path(tempfile.mkdtemp(prefix="mat-"))
subprocess.run(["bash", str(ROT / "verktyg/rendera-plats.sh"), prog, "frame", ",".join(dict.fromkeys(f"{k[0]:.4f}s" for k in kam)), "-o", str(d)], cwd=HAR, check=True, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
filer = {float(f.name[:-5]): f for f in d.glob("*.png")}
for (namn, _, bild, v, sk, (gx, gy)), (t, kx, ky, z) in zip(jobb, kam):
    f = filer[min(filer, key=lambda x: abs(x - t))]
    ruta = np.asarray(Image.open(f).convert("RGB")).astype(np.float32)
    im = Image.open(HAR / f"media/{bild}.png").convert("RGBA"); s = sk * ES * z
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS).rotate(-v, expand=True, resample=Image.BICUBIC)
    m = np.asarray(im).astype(np.float32); al = m[..., 3] > 200
    al[int(al.shape[0] * .8):] = False          # nedersta delen kan ligga bakom handen
    h, w = al.shape
    def fel(cx, cy):
        x, y = round(cx - w / 2), round(cy - h / 2)
        if x < 0 or y < 0 or x + w > 1920 or y + h > 1080: return 1e9
        return float(np.abs(ruta[y:y + h, x:x + w] - m[..., :3])[al].mean())
    bast = (1e9, gx, gy)
    for steg, r in [(8, 160), (2, 10), (1, 2)]:
        _, bx, by = bast
        bast = min((fel(x, y), x, y) for x in range(bx - r, bx + r + 1, steg) for y in range(by - r, by + r + 1, steg))
    e, x, y = bast
    print(f"{namn}: [{(x - 960) / z + kx:.0f}., {(y - 540) / z + ky:.0f}.]   fel {e:.1f}  ({f.name})")
print("bilderna:", d)
