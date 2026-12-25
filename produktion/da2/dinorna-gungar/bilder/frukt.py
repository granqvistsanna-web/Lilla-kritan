#!/usr/bin/env python3
"""Frilägger original/frukt.jpg (Google Flow, jobb-frukt.json) -> frukt.png. Den vita botten bort, även gluggarna mellan stjälken, bladet och druvorna.
   uv run --with opencv-python-headless --with numpy python frukt.py"""
import cv2, os, numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)))
b = cv2.imread('original/frukt.jpg'); H, W = b.shape[:2]
k, l, st, _ = cv2.connectedComponentsWithStats((b.min(2) > 225).astype(np.uint8), connectivity=4); ute = np.zeros((H, W), np.uint8); ute[l == l[2, 2]] = 1
for i in range(1, k):   # inneslutna gluggar: helt vita. Glansen på druvorna är rosa
    if st[i, 4] > 60 and b[l == i].min(1).mean() > 243: ute[l == i] = 1
k, l, st, _ = cv2.connectedComponentsWithStats(1 - ute); a = (l == 1 + np.argmax(st[1:, 4])).astype(np.uint8) * 255
a = cv2.GaussianBlur(cv2.erode(a, np.ones((3, 3), np.uint8), iterations=2), (0, 0), 1.2)
ys, xs = np.nonzero(a > 100); ut = np.dstack([b, a])[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
s = 640 / ut.shape[0]; ut = cv2.resize(ut, None, fx=s, fy=s, interpolation=cv2.INTER_AREA); cv2.imwrite('frukt.png', ut); print(ut.shape)
