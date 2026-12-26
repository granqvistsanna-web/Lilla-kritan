#!/usr/bin/env python3
"""Reflexvästen i två delar: västen utan knapp och knappen för sig (den flyger iväg i ABC väska V). Under knappen fortsätter reflexbandet
och springan: varje rad hämtas från kanten av knappen, och springan från strax ovanför.

  uv run --with pillow --with numpy --with scipy assets/rekvisita/reflexvast/skript/knapp.py
"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
CUT = Path(__file__).resolve().parents[1] / "cut"
a = np.asarray(Image.open(CUT / "reflexvast.png").convert("RGBA")).astype(np.float32); H, W = a.shape[:2]; yy, xx = np.mgrid[:H, :W]
m = (a[..., 0] - a[..., 1] > 70) & (a[..., 2] < 110) & (a[..., 0] > 170) & (a[..., 3] > 200) & (np.abs(xx - W / 2) < 250); lab, n = ndimage.label(ndimage.binary_opening(m, iterations=6))
m = lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, n + 1))); m = ndimage.binary_fill_holes(m); ys, xs = np.nonzero(m); cx, cy, r = xs.mean(), ys.mean(), (np.ptp(xs) + np.ptp(ys)) / 4 - 5
print("knappen", round(cx), round(cy), round(r), "av", W, H)
d = np.hypot(xx - cx, yy - cy); L = 3; k = a.copy(); k[..., 3] = 255 * np.clip(r + 0.5 - d, 0, 1); kant = 10
ram = np.zeros_like(k); ram[..., :3] = 255; ram[..., 3] = 255 * np.clip(r + kant + 0.5 - d, 0, 1); al = k[..., 3:] / 255
ut = np.dstack([k[..., :3] * al + 255 * (1 - al), ram[..., 3]]); u = Image.fromarray(ut.round().astype(np.uint8)); u.crop(u.getbbox()).save(CUT / "reflexvast-knapp.png")
R = round(r + 45); x0, x1, y0, y1 = round(cx) - R, round(cx) + R, round(cy) - R, round(cy) + R + 14; f = a.copy()
for y in range(y0, y1):
    for x in range(x0, x1): f[y, x] = a[y, (2 * x0 - x if x < cx else 2 * x1 - x)]
s = 13; bit = a[y0 - (y1 - y0):y0, round(cx) - s:round(cx) + s].copy(); v = (1 - np.abs(np.arange(2 * s) - s) / s)[None, :, None] ** .5; morkt = bit[..., :3].min(2, keepdims=True) < 60
f[y0:y1, round(cx) - s:round(cx) + s] = f[y0:y1, round(cx) - s:round(cx) + s] * (1 - v * morkt) + bit * v * morkt
g = np.clip((R + 2 - np.maximum(np.abs(xx - cx), np.abs(yy - cy - 7))) / 10, 0, 1)[..., None]; f = a * (1 - g) + f * g
Image.fromarray(f.round().clip(0, 255).astype(np.uint8)).save(CUT / "reflexvast-utan-knapp.png")
