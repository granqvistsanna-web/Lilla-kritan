#!/usr/bin/env python3
"""Klipper de lila cyklarna (a svängt styre, b rakt styre) i delar: ram, styre (kan sänkas i gaffelröret), två hjul.
Hjulet bakom ramen fylls ur samma hjul, vridet en eker i taget. Kör: python3 klipp-cyklar.py"""
import os, json
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
H = os.path.dirname(os.path.abspath(__file__))
C = {'a': dict(hjul={'fram': (791, 735, 188), 'bak': (186, 780, 143)}, vev=(433, 747, 66), grepp=(587, 181), sadel=(342, 470), klipp=394, ekrar=6, mark=925),
     'b': dict(hjul={'fram': (798, 772, 188), 'bak': (185, 816, 147)}, vev=(432, 789, 62), grepp=(590, 130), sadel=(342, 515), klipp=426, ekrar=8, mark=960)}
KANT = 10            # px i filen: (3 + 1 % av höjden ca 620 px i bild) / scenskala ca 0,9
for bok, c in C.items():
    rgb = np.asarray(Image.open(f'{H}/../original/cykel-lila-{bok}.jpg').convert('RGB')).astype(np.float32)
    N = rgb.shape[0]; yy, xx = np.mgrid[0:N, 0:N].astype(np.float32); r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    dist = {k: np.hypot(xx - x, yy - y) for k, (x, y, R) in c['hjul'].items()}
    lila = (b - g > 26) & (r - g > 6)
    ram = lila | ((r - b > 60) & (r > 170)) | ((r - b > 12) & (r > 185) & (g > 160))
    ram = ndi.binary_opening(ram, iterations=2)
    vx, vy, vr = c['vev']; ram |= (np.hypot(xx - vx, yy - vy) < vr) & (rgb.min(2) < 225)
    ram = ndi.binary_closing(ram, iterations=7)
    if bok == 'a':   # skruvarna i rörens ändar
        for d in dist.values(): ram |= d < 15
    lab, n = ndi.label(ram); s = ndi.sum(ram, lab, range(1, n + 1)); ram = np.isin(lab, 1 + np.nonzero(s > 900)[0])
    ram = ndi.gaussian_filter(ram.astype(np.float32), 2.5) > .5

    def spara(namn, mask, farg, kant=KANT):
        karna = ndi.distance_transform_edt(mask) > 3
        i = ndi.distance_transform_edt(~karna, return_distances=False, return_indices=True)
        f = farg.copy(); e = mask & ~karna; f[e] = farg[i[0][e], i[1][e]]
        ut = ndi.gaussian_filter(ndi.distance_transform_edt(~mask), 1.6); Fa = ndi.gaussian_filter(mask.astype(np.float32), .7)
        a = np.maximum(np.clip(kant + .5 - ut, 0, 1), mask); f = f * Fa[..., None] + 255 * (1 - Fa[..., None])
        Image.fromarray(np.dstack([f, a * 255]).clip(0, 255).astype(np.uint8)).save(f'{H}/cykel-lila-{bok}-{namn}.png')

    # svarta däckpixlar i rörens kant får rörets egen färg
    ren = rgb.copy(); svart = ram & ~lila & (rgb.max(2) < 120) & (np.hypot(xx - vx, yy - vy) > vr)
    svart = ndi.binary_dilation(svart, iterations=2) & ram
    i = ndi.distance_transform_edt(~(ram & ~svart), return_distances=False, return_indices=True)
    ren[svart] = ren[i[0][svart], i[1][svart]]
    styre = ram & (yy < c['klipp']) & (xx > 540)
    spara('styre', styre, ren); spara('ram', ram & ~styre, ren)
    for k, (x, y, R) in c['hjul'].items():
        disk = dist[k] <= R; ny = rgb.copy()
        tackt = ndi.binary_dilation(ram, iterations=5).astype(np.float32); sk = (tackt > 0) & disk
        for n_ in range(1, c['ekrar']):
            a = n_ * 2 * np.pi / c['ekrar']
            sx = x + (xx - x) * np.cos(a) - (yy - y) * np.sin(a); sy = y + (xx - x) * np.sin(a) + (yy - y) * np.cos(a)
            ok = sk & (ndi.map_coordinates(tackt, [sy, sx], order=0) < .5)
            for ch in range(3): ny[..., ch][ok] = ndi.map_coordinates(rgb[..., ch], [sy, sx], order=1)[ok]
            sk &= ~ok
        nav = dist[k] < (44 if k == 'fram' else 34)
        ny[nav & (sk | lila)] = (184, 186, 189)
        spara('hjul-' + k, disk, ny)
    json.dump({'storlek': N, **c}, open(f'{H}/../cykel-lila-{bok}-rigg.json', 'w'))
