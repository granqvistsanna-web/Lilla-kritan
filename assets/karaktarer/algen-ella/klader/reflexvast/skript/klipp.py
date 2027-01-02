#!/usr/bin/env python3
"""Reflexvästen på älgen (ABC väska V) ur Flow-bilden av älgen med öppen väst. Läggs i riggens ruta (1024, dubbel upplösning), med vit kant
bara där västen sticker ut utanför kroppen. Skriver cut/vast-pa.png och cut/vast-pa.json (rigg_ruta), och ett prov om en sökväg ges.

  uv run --with pillow --with numpy --with scipy --with opencv-python-headless assets/karaktarer/algen-ella/klader/reflexvast/skript/klipp.py [prov.jpg]
"""
import json, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image
from scipy import ndimage
HAR = Path(__file__).resolve().parents[1]; ROT = HAR.parents[4]; MED = ROT / "produktion/youtube/alfabet/abc-vaska/v/media"; TAGNING = 1; K = 2
g = np.asarray(Image.open(HAR / f"original/alg-med-vast-oppen-{TAGNING}.jpeg").convert("RGB")).astype(np.float32); b = cv2.bilateralFilter(g, 9, 30, 5)
R, G, B = b[..., 0], b[..., 1], b[..., 2]
def storst(m, n=1): l, k = ndimage.label(m); s = ndimage.sum(m, l, range(1, k + 1)); return np.isin(l, 1 + np.argsort(s)[::-1][:n])
gul = ((R - B > 105) & (G > 120) & (R > 165)); gra = (B > R + 4) & (B > 185) & (R < 226)      # tyget med sina mörkare linjer, och reflexbanden
m = storst(ndimage.binary_closing(ndimage.binary_opening(gul | gra, iterations=2), iterations=5), 2); m = ndimage.binary_fill_holes(m)
m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 2.5) > .5
inn = ndimage.binary_erosion(m, iterations=4); _, (iy, ix) = ndimage.distance_transform_edt(~inn, return_indices=True); rgb = g[iy, ix]      # färgen dras ut under kanten
# älgen i bilden → riggens: mulens mitt och bredd, mätt i båda (den ljusa fläcken)
ljus = lambda a: (a[..., 0] > 200) & (a[..., 0] - a[..., 2] > 50) & (a[..., 0] - a[..., 2] < 100) & (a[..., 1] > 165)
def ruta(q): y, x = np.nonzero(q); return x.min(), y.min(), x.max(), y.max()
l, k = ndimage.label(ndimage.binary_opening(ljus(b), iterations=4)); H, W = l.shape
mul = [ruta(l == i) for i in range(1, k + 1) if (l == i).sum() > 30000]; mul = next(r for r in mul if r[1] > .3 * H and r[3] < .6 * H and abs((r[0] + r[2]) / 2 - W / 2) < 80)
def las(n): return np.asarray(Image.open(MED / f"{n}.png").convert("RGBA").resize((1024 * K, 1024 * K), Image.LANCZOS))
nos = ruta(las("ella-nos")[..., 3] > 128); kropp = las("ella-body-tom")[..., 3] > 128; kr = ruta(kropp)
brun = storst(ndimage.binary_opening((g.min(2) < 200), iterations=3)); rad = lambda q, y: (lambda p: (p.min(), p.max()))(np.nonzero(q[y])[0])
print("mulen i bilden", mul, "i riggen", nos, "kroppen", kr)
s = (nos[2] - nos[0]) / (mul[2] - mul[0]); S = np.array([[s, 0, (nos[0] + nos[2]) / 2 - s * (mul[0] + mul[2]) / 2], [0, s, (nos[1] + nos[3]) / 2 - s * (mul[1] + mul[3]) / 2]], np.float32); print("skala", s / K)
w = lambda a: cv2.warpAffine(a.astype(np.float32), S, (1024 * K, 1024 * K), flags=cv2.INTER_AREA)
al = np.clip(w(cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.2)), 0, 1); rgb = w(rgb)
d = ndimage.distance_transform_edt(al < .5); kant = cv2.GaussianBlur((np.clip(6.2 * K + .5 - d, 0, 1) * (1 - ndimage.binary_erosion(kropp, iterations=5 * K))).astype(np.float32), (0, 0), .8)
A = al + (1 - al) * kant; ut = (rgb * al[..., None] + 255 * ((1 - al) * kant)[..., None]) / np.maximum(A, 1e-4)[..., None]
im = Image.fromarray(np.dstack([ut, 255 * A]).round().clip(0, 255).astype(np.uint8)); bb = im.getbbox(); bb = (bb[0] - 2, bb[1] - 2, bb[2] + 2, bb[3] + 2); im.crop(bb).save(HAR / "cut/vast-pa.png")
j = {"flow": f"original/alg-med-vast-oppen-{TAGNING}.jpeg", "modell": "Nano Banana 2.1", "rigg_ruta": [bb[0] / K, bb[1] / K, (bb[2] - bb[0]) / K, (bb[3] - bb[1]) / K]}; json.dump(j, open(HAR / "cut/vast-pa.json", "w")); print(j)
if len(sys.argv) > 1:
    f = Image.new("RGBA", (2048, 2048), (250, 226, 205, 255))
    for n in ("tail", "horn-l", "horn-r", "ear-l", "ear-r", "leg-l", "leg-r", "arm-l", "arm-r", "body-tom"): f.alpha_composite(Image.fromarray(las(f"ella-{n}")))
    f.alpha_composite(im); f.alpha_composite(Image.fromarray(las("ella-nos"))); f.crop((250, 150, 1750, 1950)).resize((1000, 1200)).convert("RGB").save(sys.argv[1])
