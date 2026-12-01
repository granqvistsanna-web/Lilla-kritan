#!/usr/bin/env python3
"""Klipper ut lila hjälmen (framifrån) med egen vit kant. Kör: python3 klipp-hjalm.py"""
import os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
H = os.path.dirname(os.path.abspath(__file__)); KANT = 20    # visas i ca 0,46 på hunden: ca 9 px som hundens egen kant
rgb = np.asarray(Image.open(f'{H}/../original/hjalm-lila.jpg').convert('RGB')).astype(np.float32)
m = (rgb.max(2) - rgb.min(2)) > 45
m = ndi.binary_fill_holes(ndi.binary_closing(m, iterations=6)); lab, n = ndi.label(m); m = lab == 1 + np.argmax(ndi.sum(m, lab, range(1, n + 1)))
m = ndi.gaussian_filter(m.astype(np.float32), 3) > .5
inre = ndi.distance_transform_edt(m) > 3; i = ndi.distance_transform_edt(~inre, return_distances=False, return_indices=True)
f = rgb.copy(); e = m & ~inre; f[e] = rgb[i[0][e], i[1][e]]
ut = ndi.gaussian_filter(ndi.distance_transform_edt(~m), 2); F = ndi.gaussian_filter(m.astype(np.float32), .8)[..., None]
a = np.maximum(np.clip(KANT + .5 - ut, 0, 1), m); f = f * F + 255 * (1 - F)
Image.fromarray(np.dstack([f, a * 255]).clip(0, 255).astype(np.uint8)).save(f'{H}/hjalm-lila.png')
y, x = np.nonzero(m); print(x.min(), x.max(), y.min(), y.max(), y[x == 512].max())
