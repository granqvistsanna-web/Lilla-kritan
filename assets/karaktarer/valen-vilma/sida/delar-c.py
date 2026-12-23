#!/usr/bin/env python3
"""Delar valen från sidan (cut/valen-sida-c.png, rörs inte) i kropp och fena, så att fenan kan vinka (Kritans ABC V, Sannas val 2026-12-23).

Kör i mappen: ~/.claude/skills/ai-video/.venv/bin/python delar-c.py  ->  cut/valen-sida-c-{kropp,fena}.png, samma ruta som originalet.
Kroppen under fenan fylls i: blått ovanför magens kant, vitt under, och den översta randen dras vidare.
"""
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy.ndimage import gaussian_filter

im = Image.open('cut/valen-sida-c.png').convert('RGBA'); W, H = im.size
A = np.asarray(im).astype(float)
px = lambda L: [(560 + x / 3, 600 + y / 3) for x, y in L]          # punkterna är mätta i en 3 gånger förstorad ruta kring fenan
FENA = [(530, 163), (440, 212), (368, 268), (306, 338), (270, 410), (240, 500), (212, 580), (168, 655), (160, 720), (192, 784), (248, 825), (330, 842), (430, 830),
        (558, 790), (690, 724), (798, 649), (884, 558), (948, 458), (988, 378), (1024, 266), (1014, 236), (880, 130), (760, 95), (640, 105)]
SKUGGA = [(212, 520), (230, 330), (340, 190), (520, 100), (1040, 200), (1025, 375), (995, 490), (940, 600), (860, 710), (770, 805), (700, 852), (500, 872), (250, 900), (170, 850), (145, 740), (165, 640)]
def mask(poly, sudd):
    m = Image.new('L', (W * 2, H * 2)); ImageDraw.Draw(m).polygon([(x * 2, y * 2) for x, y in px(poly)], fill=255)
    return np.asarray(m.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(sudd))).astype(float) / 255

# fenan: hel där den har kontur, mjuk upptill där den växer ihop med kroppen
yy, xx = np.mgrid[0:H, 0:W].astype(float)
cx, cy = (xx - 560) * 3, (yy - 600) * 3
rot = np.clip((cy - 110 - 0.14 * (cx - 530)) / 75, 0, 1)
f = A.copy(); f[..., 3] = A[..., 3] * mask(FENA, 0.7) * rot
Image.fromarray(f.round().astype(np.uint8)).save('cut/valen-sida-c-fena.png')

# kroppen under fenan
rng = np.random.default_rng(7); korn = gaussian_filter(rng.normal(0, 1, (H, W)), 1.1); korn /= korn.std()
prov = lambda x, y, r=8: A[int(600 + y / 3) - r:int(600 + y / 3) + r, int(560 + x / 3) - r:int(560 + x / 3) + r, :3].reshape(-1, 3).mean(0)
kx = np.clip((cx - 140) / 880, 0, 1)[..., None]
bla = prov(150, 380) * (1 - kx) + prov(1120, 200) * kx
v_o = prov(120, 640, 5) * (1 - kx) + prov(1150, 450, 8) * kx       # ovanför randen
v_u = prov(120, 850, 5) * (1 - kx) + prov(1050, 700, 8) * kx       # under randen
kant = 514 + (cx - 230) * (372 - 514) / 770 - 26 * np.sin(np.pi * np.clip((cx - 230) / 770, 0, 1)) + 5 * korn   # magens övre kant, kritigt ojämn
rand = 740 + (cx - 165) * (622 - 740) / 675 - 22 * np.sin(np.pi * np.clip((cx - 165) / 675, 0, 1))              # den översta randen
vit = np.where((cy < rand)[..., None], v_o, v_u)
r = np.clip((21 - np.abs(cy - rand) + 1.5 * korn) / 5, 0, 1)[..., None]
vit = vit * (1 - r) + prov(1000, 600, 3) * r
b = np.clip((kant - cy) / 5 + 0.5, 0, 1)[..., None]
ny = bla * b + vit * (1 - b) + korn[..., None] * 1.8
m = mask(SKUGGA, 1.5)[..., None]
k = A.copy(); k[..., :3] = A[..., :3] * (1 - m) + ny * m
Image.fromarray(k.clip(0, 255).round().astype(np.uint8)).save('cut/valen-sida-c-kropp.png')
