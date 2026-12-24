#!/usr/bin/env python3
"""Stocken i Flow-bilden (scene-01-v2) krockade med gungan och rosa dinons svans. Här stryks den, och Dinoland 1:s låga sten (blågrå) läggs där den låg -> original/stengrupp-v.jpg.
   uv run --with opencv-python-headless --with numpy python utan_stock.py"""
import cv2, os, numpy as np
os.chdir(os.path.dirname(os.path.abspath(__file__)))
b = cv2.imread('original/stengrupp-v-med-stock.jpg').astype(np.float32); s = b.shape[1] / 900
d = cv2.imread('../../stenar-till-frukten/kritig/stenar-gra-flow.jpg').astype(np.float32); q = d.shape[1] / 1000
d = d[int(300 * q):int(455 * q), int(45 * q):int(342 * q)]
v = (d.min(2) > 236).astype(np.uint8); k, l, st, _ = cv2.connectedComponentsWithStats(1 - v); i = 1 + np.argmax(st[1:, 4]); x, y, w, h = st[i, :4]
a = (l == i).astype(np.uint8); a = 1 - cv2.morphologyEx(1 - a, cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)); d, a = d[y:y + h, x:x + w], a[y:y + h, x:x + w].astype(np.float32)
fyll = a.astype(np.uint8); c, _ = cv2.findContours(fyll, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); cv2.drawContours(fyll, c, -1, 1, -1); a = cv2.GaussianBlur(cv2.erode(fyll, np.ones((3, 3), np.uint8)).astype(np.float32), (0, 0), 1)
g = d.mean(2, keepdims=True); d = (g + 0.35 * (d - g)) * np.float32([1.1, 1.01, 0.94]); d = np.clip(d, 0, 255)   # BGR: brungrå till blågrå
B, X, Y = int(310 * s), int(452 * s), int(462 * s); H = int(h * B / w); d, a = cv2.resize(d, (B, H), interpolation=cv2.INTER_CUBIC), cv2.resize(a, (B, H))[..., None]
b[int(341 * s):, int(531 * s):] = 255; b[int(352 * s):, int(503 * s):] = 255; b[int(334 * s):int(352 * s), int(646 * s):] = 255   # stocken
r = b[Y - H:Y, X:X + B]; b[Y - H:Y, X:X + B] = r * (1 - a) + d * a
cv2.imwrite('original/stengrupp-v.jpg', b.clip(0, 255).astype(np.uint8), [cv2.IMWRITE_JPEG_QUALITY, 95])
