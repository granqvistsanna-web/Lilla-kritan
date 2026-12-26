#!/usr/bin/env python3
"""Kepsen ur Flow-bilden av älgen i keps (ABC väska G). Bilden är riggens ruta (1024). Kepsen flyttas upp och görs lite större, så att skärmen
ligger ovanför ögonbrynen (y 308). Ett eget lager med vit kant runt om: grävskopan lyfter av den, och under den är älgen som vanligt.
Skriver cut/keps.png i dubbel upplösning och rutan i riggen i cut/keps.json.

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/keps/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
TAGNING, N, KANT = 2, 2048, 10
STORLEK, MITT, NER = 1.10, 510., (332., 300.)      # skalan, mitten i x, skärmens underkant: före → efter (riggpx)
a = np.asarray(Image.open(HAR / f"original/algen-keps-{TAGNING}.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]; yy, xx = np.mgrid[:N, :N]; mjuk = lambda m, s=1.2: ndimage.gaussian_filter(m.astype(np.float32), s)
def storsta(m): lab, k = ndimage.label(m); return lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, k + 1)))
nara = (np.abs(xx - 2 * MITT) < 290) & (yy < 2 * 340)
knapp = (r > 200) & (b < 120) & (g > 140) & (yy < 2 * 165)
form = storsta(ndimage.binary_closing(((g > r + 12) & (g > b + 8) | knapp) & nara, iterations=5)); form = mjuk(ndimage.binary_opening(ndimage.binary_fill_holes(form), iterations=5), 3) > 0.5
k = mjuk(form); al = np.maximum(k, np.clip(KANT + 0.5 - ndimage.distance_transform_edt(~form), 0, 1))
inre = ndimage.binary_erosion(form, iterations=4); _, (iy, ix) = ndimage.distance_transform_edt(~inre, return_indices=True); f = a[iy, ix]; f[inre] = a[inre]
ut = np.dstack([(f * k[..., None] + 255 * (al - k)[..., None]) / np.maximum(al, 1e-3)[..., None], 255 * al])
ys, xs = np.nonzero(al > 0.01); x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3
Image.fromarray(ut.clip(0, 255).round().astype(np.uint8)[y0:y1, x0:x1]).save(HAR / "cut/keps.png")
p = lambda x, y: [MITT + (x / 2 - MITT) * STORLEK, NER[1] + (y / 2 - NER[0]) * STORLEK]
(rx, ry), (sx, sy) = p(x0, y0), p(x1, y1)
j = {"flow": f"original/algen-keps-{TAGNING}.jpeg", "modell": "Nano Banana 2.1", "rigg_ruta": [round(float(q), 2) for q in (rx, ry, sx - rx, sy - ry)], "bild": [int(x1 - x0), int(y1 - y0)]}
json.dump(j, open(HAR / "cut/keps.json", "w")); print(j)
