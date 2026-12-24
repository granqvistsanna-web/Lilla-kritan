#!/usr/bin/env python3
"""Stenbackens två målade grupper: frilägger original/stengrupp-v.jpg och -h.jpg (Google Flow, jobb-plats.json) -> stengrupp-v.webp, stengrupp-h.webp + platsen.json (mått).
Bara den vita botten utanför tas bort (ljusa dagrar i stenarna är kvar), ingen dimma: färgen ska vara lika stark som i Dinoland 1.
   uv run --with opencv-python-headless --with numpy python platsen.py"""
import cv2, json, os, numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__))); matt = {}
for n in ('stengrupp-v', 'stengrupp-h'):
    b = cv2.imread(f'original/{n}.jpg'); H, W = b.shape[:2]; v = (b.min(2) > 238).astype(np.uint8)
    k, l, st, _ = cv2.connectedComponentsWithStats(v, connectivity=4); ute = np.zeros((H, W), np.uint8)
    for i in range(1, k):   # det vita som når kanten, och glipor mellan bladen
        if st[i, 0] == 0 or st[i, 1] == 0 or st[i, 0] + st[i, 2] == W or st[i, 1] + st[i, 3] == H or st[i, 4] > 1500: ute[l == i] = 1
    k, l, st, _ = cv2.connectedComponentsWithStats(1 - ute); a = (l == 1 + np.argmax(st[1:, 4])).astype(np.uint8) * 255
    a = cv2.GaussianBlur(cv2.erode(a, np.ones((3, 3), np.uint8)), (0, 0), 1.2)
    ys, xs = np.nonzero(a > 100); ut = np.dstack([b, a])[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    s = min(1, 1600 / ut.shape[1]); ut = cv2.resize(ut, None, fx=s, fy=s, interpolation=cv2.INTER_AREA)
    cv2.imwrite(f'{n}.webp', ut, [cv2.IMWRITE_WEBP_QUALITY, 92]); matt[n] = dict(w=ut.shape[1], h=ut.shape[0]); print(n, matt[n])
json.dump(matt, open('platsen.json', 'w'), indent=1)
