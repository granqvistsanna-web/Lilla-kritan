#!/usr/bin/env python3
"""Klipp Flow-bilderna (ljusgrå bakgrund) till genomskinlig PNG: fyll bakgrunden från hörnen, behåll den vita kanten."""
import sys
import cv2
import numpy as np

src, dst = sys.argv[1], sys.argv[2]
a = cv2.imread(src)
h, w = a.shape[:2]
mask = np.zeros((h + 2, w + 2), np.uint8)
for p in ((0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)):
    cv2.floodFill(a.copy(), mask, p, 0, (9, 9, 9), (9, 9, 9), cv2.FLOODFILL_MASK_ONLY | cv2.FLOODFILL_FIXED_RANGE | 4 | (255 << 8))
bg = mask[1:-1, 1:-1] > 0
alfa = cv2.GaussianBlur((~bg).astype(np.float32), (0, 0), 0.8)
ut = np.dstack([a, (alfa * 255).astype(np.uint8)])
cv2.imwrite(dst, ut)
ys, xs = np.nonzero(~bg)
print(dst, 'bbox', xs.min(), ys.min(), xs.max(), ys.max())
