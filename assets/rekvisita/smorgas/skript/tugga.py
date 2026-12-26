#!/usr/bin/env python3
"""Smörgåsen med en och två tuggor borta (ABC väska S), klippt ur cut/smorgas.png.
Varje tugga är tre bågar, som bullens i ABC väska B. Den vita kanten räknas om till 1,8 % av största måttet
(som de andra sakerna i ABC väska) och följer med in i tuggan. Skriver cut/smorgas-biten-1.png och -2.png, 1000 px höga.

  uv run --with pillow --with numpy --with scipy assets/rekvisita/smorgas/skript/tugga.py
"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

CUT = Path(__file__).resolve().parents[1] / "cut"
H = 1000
im = Image.open(CUT / "smorgas.png").convert("RGBA")
im = im.resize((round(im.width * H / im.height), H), Image.LANCZOS)
a = np.asarray(im).astype(float)
rgb = a[..., :3]
farg = ndimage.binary_opening((a[..., 3] > 128) & ~((rgb.min(2) > 228) & (np.ptp(rgb, 2) < 16)), iterations=2)
lab, n = ndimage.label(farg)
farg = ndimage.binary_fill_holes(lab == 1 + int(np.argmax(ndimage.sum(farg, lab, range(1, n + 1)))))
ys, xs = np.nonzero(farg)
x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
b, h = x1 - x0, y1 - y0
yy, xx = np.mgrid[:a.shape[0], :a.shape[1]]

# bågarnas mitt (andel av brödets ruta, från vänster och uppifrån) och radie (andel av bredden)
TUGGA_1 = [(0.74, 0.00, 0.12), (0.88, 0.10, 0.15), (1.00, 0.24, 0.12)]      # övre högra hörnet
TUGGA_2 = [(0.50, 0.00, 0.13), (0.64, 0.10, 0.14), (0.76, 0.20, 0.13), (0.90, 0.32, 0.13), (1.00, 0.42, 0.11)]
KANT = 0.018 * max(b, h)

for nr, bagar in [(1, TUGGA_1), (2, TUGGA_1 + TUGGA_2)]:
    m = farg.copy()
    for u, v, r in bagar:
        m &= np.hypot(xx - (x0 + u * b), yy - (y0 + v * h)) > r * b
    lab, n = ndimage.label(m)
    m = lab == 1 + int(np.argmax(ndimage.sum(m, lab, range(1, n + 1))))      # inga lösa smulor
    ut = np.zeros_like(a); ut[..., :3] = 255
    k = ndimage.gaussian_filter(m.astype(float), 0.8)[..., None]
    ut[..., :3] = 255 * (1 - k) + rgb * k
    ut[..., 3] = 255 * np.clip(KANT - ndimage.distance_transform_edt(~m) + 0.5, 0, 1)
    ny = Image.fromarray(ut.round().astype(np.uint8)); ny = ny.crop(ny.getbbox())
    ny.save(CUT / f"smorgas-biten-{nr}.png"); print(f"smorgas-biten-{nr}.png", ny.size)
