#!/usr/bin/env python3
"""Loket på ritpapperet (ritintrot): original/lok-rit-3.jpeg → lok-rit.png, beskuret, vit kant som de andra, fönstret genomskinligt."""
import os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
HER = os.path.dirname(os.path.abspath(__file__))
rgb = np.asarray(Image.open(os.path.join(HER, '..', 'original', 'lok-rit-3.jpeg')).convert('RGB')).astype(np.float32); K = rgb.shape[1] / 2752 * 2
mn, sat = rgb.min(2), np.ptp(rgb, axis=2)
F = ndi.binary_opening((mn < 150) | (sat > 24), iterations=3)
lab, n = ndi.label(F); s = ndi.sum(F, lab, range(1, n + 1)); F = lab == 1 + np.argmax(s)
hal = ndi.binary_fill_holes(F) & ~F; lab, n = ndi.label(hal)
for i, z in enumerate(ndi.sum(hal, lab, range(1, n + 1)), 1):
    if z < 150000: F |= lab == i   # allt utom fönstret
F = ndi.gaussian_filter(F.astype(np.float32), 1.6 * K) > .5
karna = ndi.distance_transform_edt(F) > 3 * K
idx = ndi.distance_transform_edt(~karna, return_distances=False, return_indices=True); col = rgb.copy(); m = F & ~karna; col[m] = rgb[idx[0][m], idx[1][m]]
d = ndi.distance_transform_edt(~F); a = np.maximum(np.clip(9 * K + .5 - ndi.gaussian_filter(d, 2.2 * K), 0, 1), F)
Fa = ndi.gaussian_filter(F.astype(np.float32), .7)[..., None]; col = col * Fa + 255 * (1 - Fa)
ys, xs = np.nonzero(a > 0); y0, x0 = ys.min() - 10, xs.min() - 10
Image.fromarray(np.dstack([col, a * 255]).clip(0, 255).astype(np.uint8)).crop((x0, y0, xs.max() + 10, ys.max() + 10)).save(os.path.join(HER, 'lok-rit.png'))
