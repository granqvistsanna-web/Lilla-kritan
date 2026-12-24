#!/usr/bin/env python3
"""Frilägger bilderna i original/ (vit botten bort, mjuk kant, beskurna) till bilder/ och skriver saker.json med mått och kritans drag för viktstenen.
   uv run --with opencv-python-headless --with numpy python frilagg.py"""
import cv2, json, subprocess, sys, numpy as np
UT = {}
for n, h in (('rundsten2', 620), ('viktsten', 520), ('blomma', 620)):
    b = cv2.imread(f'original/{n}.png'); H, W = b.shape[:2]
    m = np.zeros((H + 2, W + 2), np.uint8); f = b.copy()
    for p in ((0, 0), (W - 1, 0), (0, H - 1), (W - 1, H - 1)): cv2.floodFill(f, m, p, 0, (9,) * 3, (9,) * 3, 4 | (255 << 8) | cv2.FLOODFILL_MASK_ONLY | cv2.FLOODFILL_FIXED_RANGE)
    a = (m[1:-1, 1:-1] == 0).astype(np.uint8)
    k, l, st, _ = cv2.connectedComponentsWithStats(a); a = (l == 1 + np.argmax(st[1:, 4])).astype(np.uint8) * 255   # bara saken, inga lösa prickar
    a = cv2.erode(a, np.ones((3, 3), np.uint8)); a = cv2.GaussianBlur(a, (0, 0), 1.2)
    ys, xs = np.nonzero(a > 100); x0, x1, y0, y1 = xs.min() - 3, xs.max() + 4, ys.min() - 3, ys.max() + 4
    if n != 'viktsten': y1 = ys.max() + 1
    ut = np.dstack([b, a])[max(0, y0):y1, max(0, x0):x1]; s = h / ut.shape[0]; ut = cv2.resize(ut, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'{n}.png', ut); UT[n] = dict(fil=f'{n}.png', w=ut.shape[1], h=ut.shape[0])
for n in ('bark', 'tra'): cv2.imwrite(f'{n}.jpg', cv2.imread(f'original/{n}.png'), [cv2.IMWRITE_JPEG_QUALITY, 90])
subprocess.run([sys.executable, '../../../../verktyg/kontur.py', 'viktsten.png', 'viktsten-kontur.json', '--mitt'], check=True)
k = json.load(open('viktsten-kontur.json')); print({x: (v if len(str(v)) < 90 else '…') for x, v in k.items()})
UT['viktsten']['kontur'] = k['d'] if 'd' in k else k; UT['viktsten']['mitt'] = k.get('mitt')
json.dump(UT, open('saker.json', 'w'), indent=1); print({n: (v['w'], v['h']) for n, v in UT.items()})
