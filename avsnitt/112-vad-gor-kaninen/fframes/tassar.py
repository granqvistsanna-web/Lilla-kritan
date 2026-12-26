#!/usr/bin/env python3
"""media/kanel-arm-{l,r}-fram.png → media/kanel-tass-{l,r}.png: samma arm, men roten tonas mjukt bort i stället för att sluta i en rak kant.
Används av tassarna som scenen ritar (armar() i src/video.rs). Kör sedan egna-matt.py, se marken.py."""
import json, os
import numpy as np
from PIL import Image
M = os.path.dirname(os.path.abspath(__file__)) + '/media/'
AXEL = {'l': (212, 567), 'r': (799, 566)}
for n, (ax, ay) in AXEL.items():
    im = np.array(Image.open(f'{M}kanel-arm-{n}-fram.png').convert('RGBA')).astype(float); y, x = np.nonzero(im[..., 3] > 8)
    i = np.argmax((x - ax) ** 2 + (y - ay) ** 2); d = np.array([x[i] - ax, y[i] - ay], float); l = np.hypot(*d); d /= l   # axeln → tassens spets
    t = (x - ax) * d[0] + (y - ay) * d[1]; k = np.clip((t - t.min()) / (0.25 * (t.max() - t.min())), 0, 1); im[y, x, 3] *= k * k * (3 - 2 * k)
    Image.fromarray(im.round().astype('uint8')).save(f'{M}kanel-tass-{n}.png')
