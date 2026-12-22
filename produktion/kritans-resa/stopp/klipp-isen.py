#!/usr/bin/env python3
"""Klipper isens lager (106) ur det gröna i Flow-bilderna och sparar dem i media/.

  python3 klipp-isen.py UTMAPP fil.jpeg namn [namn2 …]      # sakerna från vänster till höger
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

ut, fil, namn = Path(sys.argv[1]), sys.argv[2], sys.argv[3:]
a = np.asarray(Image.open(fil).convert("RGB")).astype(float)
gron = a[..., 1] - np.maximum(a[..., 0], a[..., 2])          # det gröna sticker ut; isen och vattnet är blå
bg = ndimage.median_filter(gron, 5) > 22
fg = ndimage.binary_opening(~bg, iterations=2)
lab, n = ndimage.label(fg)
yta = ndimage.sum(fg, lab, range(1, n + 1))
val = sorted(1 + np.argsort(yta)[::-1][:len(namn)], key=lambda i: ndimage.center_of_mass(lab == i)[1])
assert len(val) == len(namn), f"hittade {len(val)} saker"
for i, nm in zip(val, namn):
    m = ndimage.binary_fill_holes(lab == i)
    m = ndimage.gaussian_filter(m.astype(float), 1.6) > 0.5              # slät kontur
    alfa = ndimage.gaussian_filter(m.astype(float), 0.7)
    # konturen behålls som den är ritad: bara det gröna spillet tas bort, och färgen utanför kanten är linjens egen
    rgb = a.copy()
    rgb[..., 1] = np.minimum(rgb[..., 1], np.maximum(rgb[..., 0], rgb[..., 2]) - 4 * (gron > 0))
    ok = m & (gron < 14)
    _, (iy, ix) = ndimage.distance_transform_edt(~ok, return_indices=True)
    rgb = np.where((~ok)[..., None], rgb[iy, ix], rgb)
    im = Image.fromarray(np.dstack([rgb, alfa * 255]).clip(0, 255).astype(np.uint8))
    im = im.crop(im.getbbox())
    im.save(ut / f"{nm}.png", optimize=True)
    print(nm, im.size)
