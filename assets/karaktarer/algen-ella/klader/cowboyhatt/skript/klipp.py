#!/usr/bin/env python3
"""Cowboyhatten ur Flow-bilden av älgen i hatt (ABC väska H). Bilden är riggens ruta (1024). Hatten är ett eget lager med vit kant runt om,
så att den kan åka upp på hårtofsen: under den är älgen som vanligt. Brättet flyttas upp så att det ligger ovanför ögonbrynen (y 308).
Skriver cut/cowboyhatt.png i dubbel upplösning och rutan i riggen i cut/cowboyhatt.json.

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/cowboyhatt/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
TAGNING, N, KANT = 1, 2048, 10
STORLEK, MITT, UNDER = 1.0, 512., 300.      # skalan, mitten i x, brättets underkant i riggen
a = np.asarray(Image.open(HAR / f"original/algen-cowboyhatt-{TAGNING}.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]; yy, xx = np.mgrid[:N, :N]; mjuk = lambda m, s=1.2: ndimage.gaussian_filter(m.astype(np.float32), s)
def storsta(m): lab, k = ndimage.label(m); return lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, k + 1)))
# hatten är gyllene (blått långt under rött, ljusare än pälsen), bandet rent rött, stjärnan gul
oronen = (g > 150) & (b > 118)
gyllene = (r > 148) & (r - b > 72) & (g > 78) & ~oronen; band = (r > 95) & (g < 62) & (b < 62) & (yy < 2 * 330)
form = storsta(ndimage.binary_opening(ndimage.binary_closing((gyllene | band) & (yy < 2 * 400), iterations=4), iterations=5))
form = mjuk(storsta(ndimage.binary_opening(ndimage.binary_fill_holes(form), iterations=16)), 6) > 0.5
k = mjuk(form); al = np.maximum(k, np.clip(KANT + 0.5 - ndimage.distance_transform_edt(~form), 0, 1))
inre = ndimage.binary_erosion(form, iterations=4); _, (iy, ix) = ndimage.distance_transform_edt(~inre, return_indices=True); f = a[iy, ix]; f[inre] = a[inre]
ut = np.dstack([(f * k[..., None] + 255 * (al - k)[..., None]) / np.maximum(al, 1e-3)[..., None], 255 * al])
ys, xs = np.nonzero(al > 0.01); x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3; mx = (xs.min() + xs.max()) / 4
Image.fromarray(ut.clip(0, 255).round().astype(np.uint8)[y0:y1, x0:x1]).save(HAR / "cut/cowboyhatt.png")
p = lambda x, y: [MITT + (x / 2 - mx) * STORLEK, UNDER + (y / 2 - y1 / 2) * STORLEK]
(rx, ry), (sx, sy) = p(x0, y0), p(x1, y1)
j = {"flow": f"original/algen-cowboyhatt-{TAGNING}.jpeg", "modell": "Nano Banana 2.1", "rigg_ruta": [round(float(q), 2) for q in (rx, ry, sx - rx, sy - ry)], "bild": [int(x1 - x0), int(y1 - y0)]}
json.dump(j, open(HAR / "cut/cowboyhatt.json", "w")); print(j, "underkant i bilden", y1 / 2)
