#!/usr/bin/env python3
"""Frilägger klockan (Flow, vit botten -> alfa), med hålet i öglan, i 700 px höjd. python3 bilder/frilagg.py. fri() är avsnitt 7:s (dinon-och-flygdinon/bilder/frilagg.py)."""
import cv2, json, numpy as np, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
a = cv2.imread('original/klocka.jpg').astype(np.float32); H, W = a.shape[:2]
vit = (a.min(2) > 226).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(vit)
ute = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1])
ute |= {i for i in range(1, n) if st[i][4] > H * W * 0.0006 and st[i][1] < H * 0.22 and abs(st[i][0] + st[i][2] / 2 - W / 2) < W * 0.05}   # hålet i öglan
ute.discard(0)
inne = cv2.erode(1 - np.isin(lab, list(ute)).astype(np.uint8), np.ones((3, 3), np.uint8)); al = cv2.GaussianBlur(inne.astype(np.float32), (0, 0), 1.1)
karna = cv2.erode(inne, np.ones((7, 7), np.uint8)); vikt = cv2.GaussianBlur(karna.astype(np.float32), (0, 0), 5) + 1e-4
inifran = cv2.GaussianBlur(a * karna[..., None], (0, 0), 5) / vikt[..., None]; band = ((inne == 1) & (karna == 0) & (a.min(2) > 150)) | (inne == 0)
a[band] = inifran[band] * 0.9
b = np.dstack([a.clip(0, 255), al * 255]).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats((b[..., 3] > 40).astype(np.uint8)); b[lab != 1 + st[1:, 4].argmax()] = 0
ys, xs = np.nonzero(b[..., 3]); b = b[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; b = cv2.resize(b, None, fx=700 / b.shape[0], fy=700 / b.shape[0], interpolation=cv2.INTER_AREA)
cv2.imwrite('klocka.png', b); json.dump({'w': b.shape[1], 'h': b.shape[0]}, open('matt.json', 'w')); print(b.shape)
