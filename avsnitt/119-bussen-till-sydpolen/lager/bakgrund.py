#!/usr/bin/env python3
"""Sydpolens bakgrund (B, vald av Sanna) med jämn himmel och molnet till höger lägre: python3 lager/bakgrund.py  ->  lager/syd.jpg
Fönstret lägger bilden spegelvänd bredvid sig själv, så himlen får samma färg i varje kolumn (annars syns ett V i skarven)."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, gaussian_filter1d
M = Path(__file__).resolve().parent; W, H = 1920, 1080
J = np.asarray(Image.open(M.parent / 'original/bakgrund-b-2k.jpeg').convert('RGB').resize((W, H), Image.LANCZOS)).astype(float)
MOLN = [(270, 165, 550, 255, 0), (1085, 75, 1410, 175, 62)]          # x0 y0 x1 y1, px nedåt
mol = np.zeros((H, W)); 
for x0, y0, x1, y1, _ in MOLN: mol[y0:y1, x0:x1] = 1
v = 1 - mol; bred = lambda a: gaussian_filter1d(a, 110, axis=1, mode='nearest')
rad = np.sum(J * v[..., None], 1) / v.sum(1)[:, None]; rad[:500] = gaussian_filter1d(rad[:500], 6, axis=0, mode='nearest')
ljus = bred(J * v[..., None]) / np.maximum(bred(v), .02)[..., None]
korn = J - gaussian_filter(J, (12, 12, 0)); tomkorn = np.roll(korn, 330, 1)
himmel = np.where(mol[..., None] > 0, rad[:, None] + tomkorn, J - ljus + rad[:, None])
for x0, y0, x1, y1, ned in MOLN:                                      # molnet = det som är ljusare än himlen bakom
    m = J[y0:y1, x0:x1]; bak = ljus[y0:y1, x0:x1]; a = np.clip(((m - bak)[..., 1:].min(-1) - 7) / 16, 0, 1)
    g = gaussian_filter(np.pad(np.ones((y1 - y0 - 12, x1 - x0 - 12)), 6), 3); a = (gaussian_filter(a, .7) * g)[..., None]
    s = np.s_[y0 + ned:y1 + ned, x0:x1]; himmel[s] = himmel[s] * (1 - a) + m * a
y = np.arange(H)[:, None, None]; t = np.clip((525 - y) / 40, 0, 1)    # bara himlen, ovanför åsarna
Image.fromarray((himmel * t + J * (1 - t)).clip(0, 255).astype(np.uint8)).save(M / 'syd.jpg', quality=94)
