#!/usr/bin/env python3
"""Discots klistermärken: sakerna beskurna till sin egen ruta, fjärilen urklippt ur fia-platt.png med tunn kant. Kör: python3 gor-marken.py"""
import os, numpy as np
from PIL import Image
from scipy import ndimage as ndi
H = os.path.dirname(os.path.abspath(__file__)); A = H + '/../../../../assets/'
for n in ('tulpan-lila', 'boll-lila', 'hjalm-lila'):
    im = Image.open(f'{A}rekvisita/{n}/cut/{n}.png').convert('RGBA'); im.crop(im.getbbox()).save(f'{H}/marke-{n}.png')
rgb = np.asarray(Image.open(A + 'karaktarer/fjarilen-fia/premium/original/fia-platt.png').convert('RGB')).astype(np.float32)
m = ((rgb.max(2) - rgb.min(2)) > 28) | (rgb.max(2) < 150)
m = ndi.binary_fill_holes(ndi.binary_closing(m, iterations=6)); l, k = ndi.label(m); s = ndi.sum(m, l, range(1, k + 1)); m = np.isin(l, 1 + np.nonzero(s > 300)[0])
m = ndi.gaussian_filter(m.astype(np.float32), 2) > .5
ut = ndi.gaussian_filter(ndi.distance_transform_edt(~m), 1.5); F = ndi.gaussian_filter(m.astype(np.float32), .8)[..., None]
a = np.maximum(np.clip(10.5 - ut, 0, 1), m); im = Image.fromarray(np.dstack([rgb * F + 255 * (1 - F), a * 255]).clip(0, 255).astype(np.uint8)); im.crop(im.getbbox()).save(f'{H}/marke-fjaril.png')
