#!/usr/bin/env python3
"""Kort styre till cykel a: stammen ur gaffelröret, en mjuk böj bakåt och det gula handtaget, ringklockan ovanpå.
Fylls med cykelns egen krita (ramens lila, handtaget och klockan ur originalet). Kör: python3 rita-styre-kort.py"""
import os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
H = os.path.dirname(os.path.abspath(__file__)); KANT = 10
rgb = np.asarray(Image.open(f'{H}/../original/cykel-lila-a.jpg').convert('RGB')).astype(np.float32); N = 1024
yy, xx = np.mgrid[0:N, 0:N].astype(np.float32); r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
# mittlinjen: ner i röret, upp, mjuk böj, bakåt till handtaget
P = [(738, 500), (718, 400)]
p0, p1, p2 = (718, 400), (707, 345), (668, 345)
P += [tuple((1-t)**2*np.array(p0) + 2*t*(1-t)*np.array(p1) + t*t*np.array(p2)) for t in np.linspace(0, 1, 24)] + [(664, 345)]
d = np.full((N, N), 1e9, np.float32)
for (x0, y0), (x1, y1) in zip(P, P[1:]):
    dx, dy = x1-x0, y1-y0; L = dx*dx+dy*dy
    if L < 1e-6: continue
    t = np.clip(((xx-x0)*dx + (yy-y0)*dy) / L, 0, 1); d = np.minimum(d, np.hypot(xx-x0-t*dx, yy-y0-t*dy))
R = 19
ror = d < R
# kritans korn ur gaffelröret: ljusstyrkan runt medelfärgen
lila = (b - g > 26) & (r - g > 6); karna = ndi.binary_erosion(lila, iterations=10)
medel = np.median(rgb[karna], 0); kant = np.median(rgb[lila & ~ndi.binary_erosion(lila, iterations=5)], 0)
rng = np.random.default_rng(8)
korn = rng.normal(0, 1, (N, N)); korn = ndi.gaussian_filter(korn, (1.0, 2.6)); korn = korn / korn.std() * np.std(rgb[karna].mean(1)) * .8
f = np.empty_like(rgb); k = np.clip((d - (R - 8)) / 4, 0, 1)[..., None]
f[:] = medel * (1 - k) + kant * k + korn[..., None]
mask = ror.copy()
def lagg(x0, y0, x1, y1, villkor, dx, dy):
    global mask
    m = np.zeros((N, N), bool); m[y0:y1, x0:x1] = villkor[y0:y1, x0:x1]
    m = ndi.gaussian_filter(ndi.binary_fill_holes(ndi.binary_closing(m, iterations=3)).astype(np.float32), 1.5) > .5
    lab, n = ndi.label(m); m = lab == 1 + np.argmax(ndi.sum(m, lab, range(1, n+1)))
    inre = ndi.binary_erosion(m, iterations=2); i = ndi.distance_transform_edt(~inre, return_distances=False, return_indices=True)
    fl = rgb[i[0], i[1]]
    fl, m = np.roll(fl, (dy, dx), (0, 1)), np.roll(m, (dy, dx), (0, 1)); f[m] = fl[m]; mask |= m
gul = (r - b > 60) & (r > 150)
lagg(620, 90, 715, 200, gul, 702-672, 296-130)      # ringklockan
lagg(540, 130, 628, 235, gul, 668-574, 345-176)     # handtaget
karna = ndi.distance_transform_edt(mask) > 1
i = ndi.distance_transform_edt(~karna, return_distances=False, return_indices=True); e = mask & ~karna; f[e] = f[i[0][e], i[1][e]]
ut = ndi.gaussian_filter(ndi.distance_transform_edt(~mask), 1.6); Fa = ndi.gaussian_filter(mask.astype(np.float32), .7)
a = np.maximum(np.clip(KANT + .5 - ut, 0, 1), mask); f = f * Fa[..., None] + 255 * (1 - Fa[..., None])
Image.fromarray(np.dstack([f, a*255]).clip(0, 255).astype(np.uint8)).save(f'{H}/cykel-lila-a-styre-kort.png')

# gaffelröret kortas i toppen, med samma vita kant där det klipps
ram = np.asarray(Image.open(f'{H}/cykel-lila-a-ram.png')).copy(); TOPP = 428; topp = np.zeros((N, N), bool); topp[:TOPP + 12, 600:] = True
inre = (ram[..., 3] > 0) & topp; ram[inre, :3] = 255; ram[:TOPP, 600:, 3] = 0
Image.fromarray(ram).save(f'{H}/cykel-lila-a-ram-kort.png')
