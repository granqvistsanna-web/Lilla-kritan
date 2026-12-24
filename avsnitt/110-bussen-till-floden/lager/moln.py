#!/usr/bin/env python3
"""Flodens molnlager utan upprepning i bild: python3 moln.py (efter bakgrund.py)  ->  moln-bred.png, 3280 × 320.
moln.png har samma tre moln var 1640:e px, och i floden.jpg speglades de kring skarven (Sanna 24/12: "cloud pattern is mirrored on left and right side").
Här ligger sex moln ojämnt över två bildbredder: de tre formerna i olika storlek, höjd och håll. Lagret ritas ospeglat med perioden 3280."""
from pathlib import Path
import numpy as np
from PIL import Image
H = Path(__file__).resolve().parent
A = np.asarray(Image.open(H / 'moln.png'))[..., 3]
kol = np.nonzero(A.max(0) > 40)[0]; grupper = np.split(kol, np.nonzero(np.diff(kol) > 15)[0] + 1); assert len(grupper) == 3, len(grupper)
def form(g):
    rad = np.nonzero(A[:, g[0]:g[-1] + 1].max(1) > 8)[0]; return Image.fromarray(A[max(rad[0] - 6, 0):rad[-1] + 7, max(g[0] - 12, 0):g[-1] + 13])
mellan, liten, stor = [form(g) for g in grupper]
# (form, mitten x, överkant y, skala, spegelvänd): ojämna avstånd, inget moln över lagrets kant
MOLN = [(stor, 300, 78, 1., False), (liten, 790, 150, 1.15, True), (mellan, 1370, 96, .9, False),
        (stor, 2030, 132, .78, True), (liten, 2470, 70, .95, False), (mellan, 2960, 118, 1.1, True)]
ut = np.zeros((320, 3280), np.uint8)
for im, x, y, s, vand in MOLN:
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    if vand: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    x0 = x - im.width // 2; ut[y:y + im.height, x0:x0 + im.width] = np.maximum(ut[y:y + im.height, x0:x0 + im.width], np.asarray(im))
Image.fromarray(np.dstack([np.full((320, 3280, 3), (255, 248, 238), np.uint8), ut])).save(H / 'moln-bred.png', optimize=True)
print('moln-bred.png', [(m[1], m[2]) for m in MOLN])
