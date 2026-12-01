#!/usr/bin/env python3
"""Klipper den lila cykeln i delar ur original/cykel-lila.jpg: ram, styre (glider i gaffelröret), två hjul.
Det som ramen skymmer på hjulen fylls ur samma hjul vridet 60 grader. Kör: python3 klipp-cykel.py"""
import os, json
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
H = os.path.dirname(os.path.abspath(__file__))
rgb = np.asarray(Image.open(H + '/../original/cykel-lila.jpg').convert('RGB')).astype(np.float32)
N = rgb.shape[0]; yy, xx = np.mgrid[0:N, 0:N].astype(np.float32)
KANT = 10                                   # px i filen: (3 + 1 % av höjden ca 620 px) / scenskala ca 0,9
HJUL = {'fram': (791, 735, 188), 'bak': (186, 780, 143)}
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
lila = (b - g > 35) & (r - g > 12)
gul = (r - b > 60) & (r > 180)
kram = (r - b > 14) & (r > 190) & ~gul
F = (rgb.min(2) < 226) & (rgb.min(2) < 222) | (rgb.max(2) - rgb.min(2) > 18)
lab, n = ndi.label(ndi.binary_opening(F)); s = ndi.sum(F, lab, range(1, n + 1))
F = np.isin(lab, 1 + np.nonzero(s > 1200)[0])
dist = {k: np.hypot(xx - x, yy - y) for k, (x, y, R) in HJUL.items()}
vev = np.hypot(xx - 433, yy - 747) < 66
ram = ndi.binary_opening(lila | gul | kram, iterations=2) | (vev & F)
for k, (x, y, R) in HJUL.items(): ram |= (dist[k] < 14) & ndi.binary_dilation(lila, iterations=14)   # skruven i gaffelns ände
lab, n = ndi.label(ram); s = ndi.sum(ram, lab, range(1, n + 1)); ram = np.isin(lab, 1 + np.nonzero(s > 900)[0])
ram = ndi.binary_fill_holes(ndi.binary_dilation(ram, iterations=2)) & (F | ndi.binary_fill_holes(ram))
ram = ndi.binary_erosion(ndi.binary_dilation(ram)) & F
def spara(namn, mask, farg, kant=KANT):
    d_in = ndi.distance_transform_edt(mask); core = d_in > 2.5
    i = ndi.distance_transform_edt(~core, return_distances=False, return_indices=True)
    c = farg.copy(); e = mask & ~core; c[e] = farg[i[0][e], i[1][e]]
    ut = ndi.gaussian_filter(ndi.distance_transform_edt(~mask), 1.6)
    Fa = ndi.gaussian_filter(mask.astype(np.float32), .7)
    a = np.maximum(np.clip(kant + .5 - ut, 0, 1), mask)
    c = c * Fa[..., None] + 255 * (1 - Fa[..., None])
    Image.fromarray(np.dstack([c, a * 255]).clip(0, 255).astype(np.uint8)).save(f'{H}/cykel-lila-{namn}.png')
# styret: allt ovanför gaffelrörets överkant (y < 392). Förlängs nedåt så att det kan sänkas i röret.
styre = ram & (yy < 394) & (xx > 540)
spara('styre', styre, rgb); spara('ram', ram & ~styre, rgb)
for k, (x, y, R) in HJUL.items():
    disk = dist[k] <= R; ny = rgb.copy(); sk = ndi.binary_dilation(ram, iterations=5) & disk
    for v in (60, 120, 180, 240, 300):
        a = np.deg2rad(v); sx = x + (xx - x) * np.cos(a) - (yy - y) * np.sin(a); sy = y + (xx - x) * np.sin(a) + (yy - y) * np.cos(a)
        ok = sk & (ndi.map_coordinates(ndi.binary_dilation(ram, iterations=5).astype(np.float32), [sy, sx], order=0) < .5)
        for ch in range(3): ny[..., ch][ok] = ndi.map_coordinates(rgb[..., ch], [sy, sx], order=1)[ok]
        sk &= ~ok
    print(k, 'kvar', sk.sum()); spara('hjul-' + k, disk, ny)
json.dump({'storlek': N, 'hjul': HJUL, 'vev': [433, 747], 'grepp': [587, 181], 'sadel': [342, 470], 'mark': 925}, open(H + '/../cykel-lila-rigg.json', 'w'), indent=1)
