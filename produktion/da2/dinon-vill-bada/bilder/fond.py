#!/usr/bin/env python3
"""Växterna vid dammen (platsen Dammen och Fräkenkärret), frilagda ur Google Flow: original/dungen.jpg -> dungen.webp och original/raden.jpg -> raden.webp, med mått i fond.json.
uv run --with opencv-python-headless --with numpy --with pillow python bilder/fond.py
Det vita utanför konturen tas bort från bildkanten och inåt, och större vita gluggar mellan bladen. De vita kritprickarna inne i växterna är kvar, som i palmen."""
import cv2, json, numpy as np, os
from PIL import Image
os.chdir(os.path.dirname(os.path.abspath(__file__)))
MATT = {}
for namn in ('dungen', 'raden'):
    if not os.path.exists(f'original/{namn}.jpg'): continue
    a = cv2.imread(f'original/{namn}.jpg'); vit = (cv2.GaussianBlur(a, (0, 0), 1.2).min(2) > 226).astype(np.uint8)
    n, lab, st, _ = cv2.connectedComponentsWithStats(vit, connectivity=4); H, W = vit.shape
    bort = np.isin(lab, [i for i in range(1, n) if st[i][4] > 240 * (W / 2752) ** 2 or st[i][0] == 0 or st[i][1] == 0])
    m = cv2.erode((~bort).astype(np.uint8), np.ones((3, 3), np.uint8)); k, l2, s2, _ = cv2.connectedComponentsWithStats(m, connectivity=8); m = np.isin(l2, [i for i in range(1, k) if s2[i][4] > 0.004 * W * H])   # lösa prickar bort
    al = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.3); f = a.astype(np.float32)
    f = np.where(al[..., None] > 0.97, f, np.clip((f - 255 * (1 - al[..., None]) * 0.6) / np.maximum(1 - (1 - al[..., None]) * 0.6, 0.3), 0, 255))   # det vita i kanten räknas bort
    b = Image.fromarray(cv2.cvtColor(np.dstack([f, al * 255]).astype(np.uint8), cv2.COLOR_BGRA2RGBA)); b = b.crop(b.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox())
    if b.width > 1800: b = b.resize((1800, round(b.height * 1800 / b.width)), Image.LANCZOS)
    x = np.array(b).astype(np.float32); y = np.arange(b.height)[:, None]; vag = 5 * np.sin(np.arange(b.width) / 23) + 4 * np.sin(np.arange(b.width) / 9.7); x[..., 3] *= np.clip((b.height - y + vag - 6) / 34, 0, 1); b = Image.fromarray(x.astype(np.uint8))   # foten tonar ut i ängen
    b.save(f'{namn}.webp', quality=92); MATT[namn] = [b.width, b.height]
json.dump(MATT, open('fond.json', 'w')); print(MATT)
