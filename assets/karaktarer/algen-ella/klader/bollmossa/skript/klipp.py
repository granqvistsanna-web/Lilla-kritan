#!/usr/bin/env python3
"""Bollmössan ur Flow-bilden av älgen i stickad mössa (ABC väska V). Bilden är riggens ruta (1024), men mössan sitter för långt ner:
den vita kanten täcker ögonen (y 360). Därför görs den mindre och flyttas upp (STORLEK, UPP) tills den ligger ovanför ögonbrynen (y 308).
Bollen är en egen bild i samma ruta, så att den kan gunga kring FASTE. Skriver cut/bollmossa.png, bollmossa-boll.png och bollmossa.json.

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/bollmossa/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
TAGNING, N, KANT = 2, 2048, 11
STORLEK, MITT, NER = 0.80, 509., (392., 291.)      # skalan, mitten i x, och kantens underkant mitt fram: före → efter (riggpx)
a = np.asarray(Image.open(HAR / f"original/algen-bollmossa-{TAGNING}.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]; yy, xx = np.mgrid[:N, :N]; mjuk = lambda m, s=1.2: ndimage.gaussian_filter(m.astype(np.float32), s)
def storsta(m): lab, k = ndimage.label(m); return lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, k + 1)))
fargad = ndimage.binary_closing(a.min(2) < 238, iterations=2)
brun = ndimage.binary_opening((g > b + 12) & (r < 190) & (r - b > 40), iterations=3)      # pälsen; mössan är vinröd (b ≥ g) och gräddvit
mitt = np.abs(xx - 2 * MITT) < 540
GRANS = 2 * 207      # här slutar bollen och mössan börjar
rod = ndimage.binary_opening((b > g + 8) & (r < 200) & (r - g > 40), iterations=2)      # kullen
kant = (g > b) & (yy > 2 * (300 + 37 * ((xx / 2 - 510) / 210) ** 2))      # den gräddvita kanten: under den här bågen (ovanför ligger hornen och öronen)
m = fargad & ~ndimage.binary_dilation(brun, iterations=2) & mitt & (yy < 2 * 445)
kula = storsta(ndimage.binary_opening(ndimage.binary_closing(m & (rod | kant), iterations=5), iterations=6)); kula = ndimage.binary_fill_holes(ndimage.binary_closing(kula, iterations=8))
boll = storsta(ndimage.binary_opening(m & (yy < GRANS + 6) & (np.abs(xx - 2 * MITT) < 180) & (g > b), iterations=5)); boll = ndimage.binary_fill_holes(ndimage.binary_closing(boll, iterations=6))
def lager(form, till=None):
    form = mjuk(form, 3) > 0.5; k = mjuk(form); al = np.maximum(k, np.clip(KANT + 0.5 - ndimage.distance_transform_edt(~form), 0, 1))
    inre = ndimage.binary_erosion(form, iterations=4); _, (iy, ix) = ndimage.distance_transform_edt(~inre, return_indices=True); f = a[iy, ix]; f[inre] = a[inre]
    return np.dstack([(f * k[..., None] + 255 * (al - k)[..., None]) / np.maximum(al, 1e-3)[..., None], 255 * al])
L = {"bollmossa": lager(kula), "bollmossa-boll": lager(boll)}
al = np.maximum(*[v[..., 3] for v in L.values()]); ys, xs = np.nonzero(al > 2); x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3
for n, v in L.items(): Image.fromarray(v.clip(0, 255).round().astype(np.uint8)[y0:y1, x0:x1]).save(HAR / f"cut/{n}.png")
p = lambda x, y: [MITT + (x / 2 - MITT) * STORLEK, NER[1] + (y / 2 - NER[0]) * STORLEK]
(rx, ry), (sx, sy) = p(x0, y0), p(x1, y1); f = p(2 * MITT, GRANS + 14)
j = {"flow": f"original/algen-bollmossa-{TAGNING}.jpeg", "modell": "Nano Banana 2.1", "rigg_ruta": [round(q, 2) for q in (rx, ry, sx - rx, sy - ry)], "boll_faste": [round(q, 1) for q in f]}
j = json.loads(json.dumps(j, default=float)); json.dump(j, open(HAR / "cut/bollmossa.json", "w")); print(j)
