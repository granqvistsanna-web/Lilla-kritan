#!/usr/bin/env python3
"""Astronauthjälmen ur Flow-bilden av älgen i hjälm (ABC väska R, ersätter ../../rymdhjalm). Bilden är riggens ruta (1024).
Bakgrunden och klistermärkeskanten hittas som det vita som hänger ihop med bildens kant. Det som är kvar och inte är älg (brunt och gräddgult) är hjälmen.
Skriver cut/astronauthjalm.png i dubbel upplösning med genomskinlig öppning, -glas.png (öppningen som ljusblått glas, samma ruta) och .json.
Öronen ligger under skalet: den som använder hjälmen gömmer riggens öron.

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/astronauthjalm/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
TAGNING, KANT, N = 2, 6, 2048
a = np.asarray(Image.open(HAR / f"original/algen-astronauthjalm-{TAGNING}.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]; yy, xx = np.mgrid[:N, :N]
mjuk = lambda m, s=1.2: ndimage.gaussian_filter(m.astype(np.float32), s)
def storsta(m, n=1):
    lab, k = ndimage.label(m); s = ndimage.sum(m, lab, range(1, k + 1)); return np.isin(lab, 1 + np.argsort(s)[::-1][:n])
brunt = (r - b > 28) & (g > 0.43 * r)      # inte det röda
# öppningen: det bruna och mulen mitt i bilden
lab, _ = ndimage.label(ndimage.binary_opening(brunt, iterations=5)); hal = ndimage.binary_fill_holes(lab == lab[640, 1024])
hal = mjuk(ndimage.binary_dilation(hal, iterations=3), 4) > 0.5
linje = ndimage.binary_closing(a.min(2) < 236, iterations=9)      # konturerna, hopkopplade där kritan är tunn
lab, _ = ndimage.label(~linje); ute = lab == lab[4, 4]
form = ~ute & ~ndimage.binary_opening(brunt, iterations=3) | hal
form = ndimage.binary_fill_holes(storsta(ndimage.binary_opening(form, iterations=7)))
form = mjuk(form, 3) > 0.5
skal = form & ~hal
vit = mjuk(ndimage.distance_transform_edt(~form) < 2 * KANT, 1)
k = mjuk(skal); u = vit * (1 - k) * (1 - mjuk(hal)); al = np.clip(k + u, 0, 1)
inre = ndimage.binary_erosion(skal, iterations=3); _, (iy, ix) = ndimage.distance_transform_edt(~inre, return_indices=True); a = np.where(inre[..., None], a, a[iy, ix])
rgb = (a * k[..., None] + 255 * u[..., None]) / np.maximum(al, 1e-3)[..., None]
ys, xs = np.nonzero(al > 0.01); x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3
klipp = lambda q: Image.fromarray(q.clip(0, 255).round().astype(np.uint8)[y0:y1, x0:x1])
klipp(np.dstack([rgb, 255 * al])).save(HAR / "cut/astronauthjalm.png")
hy, hx = np.nonzero(hal); glas = mjuk(ndimage.binary_dilation(hal, iterations=8))
s = (xx - hx.min()) / np.ptp(hx) + 0.55 * (yy - hy.min()) / np.ptp(hy); ref = mjuk(((s > 0.16) & (s < 0.25)) | ((s > 0.29) & (s < 0.32)), 3)
klipp(np.dstack([np.full((N, N), v) + (255 - v) * ref for v in (190, 226, 248)] + [255 * glas * (0.17 + 0.3 * ref)])).save(HAR / "cut/astronauthjalm-glas.png")
ruta = lambda x, y, x2, y2: [float(q) / 2 for q in (x, y, x2 - x, y2 - y)]
j = {"flow": f"original/algen-astronauthjalm-{TAGNING}.jpeg", "modell": "Nano Banana 2.1", "rigg_ruta": ruta(x0, y0, x1, y1), "oppning": ruta(hx.min(), hy.min(), hx.max() + 1, hy.max() + 1)}
json.dump(j, open(HAR / "cut/astronauthjalm.json", "w")); print(j)
