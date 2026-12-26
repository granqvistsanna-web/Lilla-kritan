#!/usr/bin/env python3
"""De gula sandalerna ur Flow-bilden (tagning 2). Skriver i cut/, alla i samma skala, vit kant 1,8 % av parets största mått:
  sandaler-gula.png                    paret (i handen, i facket)
  sandal-v.png, sandal-h.png           en i taget (landar i väskan: klipp, klapp)
  sandal-v-fram.png, sandal-h-fram.png bara den breda remmen, samma duk som sandalen: läggs framför klöven
Hålet i hälremmen är genomskinligt.

  uv run --with pillow --with numpy --with scipy assets/rekvisita/sandaler-gula/skript/klipp.py
"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
N = 1400
im = Image.open(HAR / "original/sandaler-gula-2.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)
a = np.asarray(im).astype(np.float32)
farg = ndimage.binary_opening(np.ptp(a, 2) > 45, iterations=2)
lab, k = ndimage.label(farg)
s = ndimage.sum(farg, lab, range(1, k + 1))
farg = np.isin(lab, 1 + np.argsort(s)[::-1][:2])                      # två sandaler
hal = ndimage.binary_fill_holes(farg) & ~farg
lab, k = ndimage.label(hal)
s = ndimage.sum(hal, lab, range(1, k + 1))
farg |= np.isin(lab, 1 + np.nonzero(s < 1500)[0])                     # ljusa glimtar är färg, hälremmens hål är hål
ys, xs = np.nonzero(farg)
KANT = 0.018 * max(np.ptp(xs), np.ptp(ys))

def lager(m, kant):
    ut = np.full((N, N, 4), 255, np.float32)
    k = ndimage.gaussian_filter(m.astype(np.float32), 0.8)[..., None]
    ut[..., :3] = 255 * (1 - k) + a * k if kant else a
    ut[..., 3] = 255 * (np.clip(KANT - ndimage.distance_transform_edt(~m) + 0.5, 0, 1) if kant else k[..., 0])
    return Image.fromarray(ut.round().astype(np.uint8))

def spara(bild, namn, ruta): bild.crop(ruta).save(HAR / f"cut/{namn}.png"); print(namn, bild.crop(ruta).size)

par = lager(farg, True); spara(par, "sandaler-gula", par.getbbox())
# den breda remmens överkant och sidor på vänster sandal, i 1932-px-bilden; den högra är spegelvänd
REM = [(240, 1240), (250, 1100), (328, 880), (385, 838), (450, 815), (530, 807), (640, 815), (750, 842), (840, 885), (892, 940), (914, 1010), (905, 1180), (870, 1310), (820, 1300), (700, 1190), (300, 1240)]
rod = ndimage.binary_closing((a[..., 0] - a[..., 1] > 88) & farg, iterations=2)
mitt = N // 2
for sida, spegel in [("v", False), ("h", True)]:
    halva = np.zeros_like(farg); halva[:, :mitt] = True
    if spegel: halva = ~halva
    m = farg & halva
    hel = lager(m, True); ruta = hel.getbbox(); spara(hel, f"sandal-{sida}", ruta)
    p = Image.new("L", (N, N)); ImageDraw.Draw(p).polygon([((1932 - x if spegel else x) * N / 1932, y * N / 1932) for x, y in REM], fill=255)
    rem = (np.asarray(p) > 0) & rod & m
    lab, k = ndimage.label(rem); s = ndimage.sum(rem, lab, range(1, k + 1))
    rem = ndimage.binary_fill_holes(lab == 1 + int(np.argmax(s)))
    spara(lager(rem, False), f"sandal-{sida}-fram", ruta)
