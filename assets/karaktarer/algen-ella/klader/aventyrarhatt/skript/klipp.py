#!/usr/bin/env python3
"""Äventyrarhatten ur Flow-bilden av älgen i hatt (ABC väska Ä). Flow-bilden är 1200 × 896, så älgen passas först in i riggens ruta (1024)
mot algen-utan-ansikte.png: samma bredd mellan klövarna och samma fot. Hatten (det gröna och den röda fjädern) blir ett eget lager med vit
kant, och flyttas upp så att brättets lägsta punkt ligger ovanför ögonbrynen (y 308), som cowboyhatten.
Skriver cut/aventyrarhatt.png i dubbel upplösning och rutan i riggen i cut/aventyrarhatt.json.

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/aventyrarhatt/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
TAGNING, N, KANT, UNDER = 2, 2048, 10, 304.
rgb = lambda f: np.asarray(Image.open(f).convert("RGB")).astype(np.float32)
def figur(a):
    m = ndimage.binary_opening((a.max(2) - a.min(2) > 22) | (a.min(2) < 150), iterations=2); lab, k = ndimage.label(m)
    y, x = np.nonzero(lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, k + 1)))); return x.min(), x.max(), y.max()
flow = Image.open(HAR / f"original/algen-aventyrarhatt-{TAGNING}.jpeg").convert("RGB")
(rx0, rx1, rfot), (fx0, fx1, ffot) = figur(rgb(HAR.parent / "algen-utan-ansikte.png")), figur(np.asarray(flow).astype(np.float32))
k = (rx1 - rx0) / (fx1 - fx0)
a = np.asarray(flow.transform((N, N), Image.AFFINE, (1 / (2 * k), 0, fx0 - rx0 / k, 0, 1 / (2 * k), ffot - rfot / k), Image.BICUBIC, fillcolor=(255, 255, 255))).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]; mjuk = lambda m, s=1.2: ndimage.gaussian_filter(m.astype(np.float32), s)
# hatten är grön (bandet mörkare grönt), fjädern röd: älgen har ingetdera
hatt = ((g - r > 22) & (g - b > 22)) | ((r - g > 85) & (r - b > 65))
form = ndimage.binary_fill_holes(ndimage.binary_closing(ndimage.binary_opening(hatt, iterations=2), iterations=6)); lab, n = ndimage.label(form)
form = mjuk(np.isin(lab, 1 + np.nonzero(ndimage.sum(form, lab, range(1, n + 1)) > 4000)[0]), 3) > 0.5
kk = mjuk(form); al = np.maximum(kk, np.clip(KANT + 0.5 - ndimage.distance_transform_edt(~form), 0, 1))
inre = ndimage.binary_erosion(form, iterations=4); _, (iy, ix) = ndimage.distance_transform_edt(~inre, return_indices=True); f = a[iy, ix]; f[inre] = a[inre]
ut = np.dstack([(f * kk[..., None] + 255 * (al - kk)[..., None]) / np.maximum(al, 1e-3)[..., None], 255 * al])
ys, xs = np.nonzero(al > 0.01); x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3
Image.fromarray(ut.clip(0, 255).round().astype(np.uint8)[y0:y1, x0:x1]).save(HAR / "cut/aventyrarhatt.png")
botten = np.nonzero(form.any(1))[0].max() / 2; upp = botten - UNDER
j = {"flow": f"original/algen-aventyrarhatt-{TAGNING}.jpeg", "modell": "Nano Banana 2.1", "rigg_ruta": [round(float(q), 2) for q in (x0 / 2, y0 / 2 - upp, (x1 - x0) / 2, (y1 - y0) / 2)], "bild": [int(x1 - x0), int(y1 - y0)]}
json.dump(j, open(HAR / "cut/aventyrarhatt.json", "w")); print(j, "skala", round(k, 4), "brättets underkant i bilden", botten, "flyttad upp", round(upp, 1))
