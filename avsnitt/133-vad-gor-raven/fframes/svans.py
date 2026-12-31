#!/usr/bin/env python3
"""Lammets svans till 133: ulltofsen ur originalteckningen, ritad klar till en hel tofs (Sanna 2026-12-30: "polish lamm svans").
Riggens ludde-tail.png är bara skärvan som syns utanför kroppen, på en pinne. Här: samma krämvita ull, rosabeige kritkant och en krusning,
och en lång rot i egen färg in bakom kroppen. Kantens krita och line boil läggs i main.rs (svansen). Kör: uv run --with pillow --with numpy --with scipy svans.py
Bilden är riggens ruta 610–830 i dubbel storlek → media/lamm-svans.png"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
S, X0, N = 2, 610, 440
r = np.random.default_rng(7)
y, x = (np.mgrid[:N, :N] + 0.5) / S + X0
C, R = np.array([749., 757.]), 50.
rund = lambda cx, cy, rad: np.hypot(x - cx, y - cy) - rad
form = rund(*C, R)
for i in range(8):   # ullens bulor, lite ojämna som i originalet
    a = np.radians(45 * i + 14 + [0, 5, -4, 3, -3, 5, 0, -5][i]); form = np.minimum(form, rund(C[0] + 39 * np.cos(a), C[1] + 39 * np.sin(a), [21, 23, 20, 22, 21, 23, 20, 22][i]))
a, b = C, np.array([662., 668.]); t = np.clip(((x - a[0]) * (b - a)[0] + (y - a[1]) * (b - a)[1]) / ((b - a) @ (b - a)), 0, 1)   # roten
form = np.minimum(form, np.hypot(x - a[0] - t * (b - a)[0], y - a[1] - t * (b - a)[1]) - 30)
brus = lambda s: (lambda n: (n - n.mean()) / n.std())(nd.gaussian_filter(r.standard_normal((N, N)), s))
form += 0.4 * brus(6)
streck = nd.rotate(nd.gaussian_filter(r.standard_normal((N * 2, N * 2)), (1.1, 12)), 38, reshape=False)[N // 2:N // 2 + N, N // 2:N // 2 + N]; streck /= streck.std()
korn = brus(0.9)
blanda = lambda f, g, k: f + (np.array(g, float) - f) * np.clip(k, 0, 1)[..., None]
f = np.ones((N, N, 3)) * [250, 233, 216]
f = blanda(f, [255, 246, 234], 0.55 * (streck > 0.7)); f = blanda(f, [240, 211, 190], 0.5 * (streck < -0.9))
d = np.hypot(x - 700, y - 706); f = blanda(f, [226, 188, 165], 0.55 * np.clip((52 - d) / 40, 0, 1) * (0.75 + 0.25 * korn))   # skuggan närmast kroppen
v = np.linspace(0, 1, 400); kx = 744 + 26 * v + 9.5 * np.cos(2 * np.pi * 1.5 * v + 2.6); ky = 778 - 24 * v + 9.5 * np.sin(2 * np.pi * 1.5 * v + 2.6)   # krusningen
krus = np.min([np.hypot(x - p, y - q) for p, q in zip(kx[::4], ky[::4])], axis=0)
f = blanda(f, [196, 158, 138], 0.8 * np.clip(2. - krus, 0, 1) * (korn > -0.9))
kant = np.clip((form + 5.2 + 0.7 * brus(4)) / 1.2, 0, 1) * np.where(korn > -1.1, 1, 0.45)   # kritkanten
f = blanda(f, [210, 160, 136], 0.92 * kant)
f = blanda(f, [255, 255, 255], 0.5 + form * S / 1.5)   # den vita grundkanten, 9 px som på riggens andra delar
alfa = np.clip(0.5 - (nd.distance_transform_edt(form > 0) / S - 9 + 0.3 * brus(6)) * S / 1.5, 0, 1)
ut = Path(__file__).parent / "media/lamm-svans.png"
Image.fromarray(np.dstack([f.clip(0, 255), alfa * 255]).astype("uint8"), "RGBA").save(ut); print(ut)
