#!/usr/bin/env python3
"""Djungelns bakgrund som går att spegla utan synlig skarv: python3 bakgrund.py  ->  djungeln.jpeg (ur original/djungeln-lugn.jpeg).
Fönstret lägger bilden spegelvänd bredvid sig själv. Ljuset jämnas därför ut i sidled (samma himmel och mark i varje kolumn) och ytterkanterna tonas till tom himmel och mark."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter1d
M = Path(__file__).resolve().parent
J = np.asarray(Image.open(M / 'original/djungeln-lugn.jpeg').convert('RGB').resize((1640, 923), Image.LANCZOS)).astype(float); H, W = J.shape[:2]
TOM = slice(700, 960); KANT = (90, 430)          # kolumner utan växter i mitten; tona kanten mellan de här två avstånden
rad = np.median(J[:, TOM], 1); rad[:640] = gaussian_filter1d(rad[:640], 6, axis=0, mode='nearest'); rad[660:] = gaussian_filter1d(rad[660:], 6, axis=0, mode='nearest')
vaxt = np.zeros((H, W)); vaxt[500:672] = 1; vaxt[240:672, 330:640] = 1; vaxt[350:680, 990:1360] = 1          # palmerna, bananplantan och trädlinjen räknas inte som ljus
v = 1 - vaxt; v[:, TOM] = 1
g = lambda a: gaussian_filter1d(a, 90, axis=1, mode='nearest')
ljus = (g(J * v[..., None]) + 0.03 * rad[:, None]) / (g(v) + 0.03)[..., None]          # långt från tom himmel: mittens färg
jamn = J - ljus + rad[:, None]
korn = np.tile(np.concatenate([J[:, TOM], J[:, TOM][:, ::-1]], 1) - gaussian_filter1d(np.concatenate([J[:, TOM], J[:, TOM][:, ::-1]], 1), 20, axis=1, mode='wrap'), (1, 4, 1))[:, :W]
tom = rad[:, None] + korn
dis = np.zeros((H, W, 1)); dis[330:655, 970:1380] = 0.38; dis[230:655, 330:640] = 0.15; dis = gaussian_filter1d(dis, 12, axis=1)          # bananplantan och palmerna längre bort i diset
jamn = jamn * (1 - dis) + tom * dis
x = np.arange(W); u = np.clip((np.minimum(x, W - 1 - x) - KANT[0]) / (KANT[1] - KANT[0]), 0, 1); u = (u * u * (3 - 2 * u))[None, :, None]
Image.fromarray(np.clip(tom * (1 - u) + jamn * u, 0, 255).astype(np.uint8)).save(M / 'djungeln.jpeg', quality=95)
