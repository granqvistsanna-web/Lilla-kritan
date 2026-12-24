#!/usr/bin/env python3
"""Grottans mynning i närbild (akt 2 och 3 med &dal): original/mynning.jpg ur Google Flow -> mynning.png och mynning-inne.png (vitt = grottans insida, som får egen ton).
Kör: python3 bilder/mynning.py"""
import sys; sys.dont_write_bytecode = True
from pathlib import Path
import numpy as np
from scipy import ndimage
from PIL import Image, ImageDraw, ImageEnhance
B = Path(__file__).resolve().parent; sys.path.insert(0, str(B.parent.parent / 'platser/langa-dalen/v3-lager'))
from saker import klipp   # samma friläggning och färg som dalens landformer
m, al = klipp(str(B / 'original/mynning.jpg'), True); m = Image.merge('RGBA', (*ImageEnhance.Color(m.convert('RGB')).enhance(1.14).split(), m.getchannel('A')))
k = m.width / 1200; inne = Image.new('L', m.size); ImageDraw.Draw(inne).polygon([(x * k, y * k) for x, y in [(430, 470), (470, 408), (530, 328), (572, 272), (650, 231), (700, 219), (770, 213), (812, 223), (870, 250), (940, 279), (985, 321), (1030, 381), (1055, 436), (1080, 470)]], 255)
y, x = np.where(al > .3); bas = np.flatnonzero((al > .3).mean(1) > .6).max() - 14; r = (x.min(), y.min(), m.width - 4, bas); a = np.array(m.crop(r)).astype(float); i = np.array(inne.crop(r)).astype(float); h, w = a.shape[:2]
# sanden ljusare och blekare, så att den gula dinon och bladen är starkast i bilden
o = (np.clip((a[..., 0] - a[..., 2] - 75) / 40, 0, 1) * (i > 128))[..., None]; a[..., :3] = a[..., :3] * (1 - .5 * o) + np.array([240, 208, 164]) * .5 * o
# den släta väggen dras ut längst till höger och ovanför valvet, så att klippan går ut genom bildens kanter
dra = lambda n, v0, v1, k: np.interp(np.arange(int(n + (v1 - v0) * (k - 1))), [0, v0, v0 + (v1 - v0) * k, n + (v1 - v0) * (k - 1)], [0, v0, v1, n])
rader, kol = np.meshgrid(dra(h, int(.13 * h), int(.35 * h), 2.8), dra(w, int(.93 * w), w - 2, 6.5), indexing='ij'); t = lambda c: ndimage.map_coordinates(c, [rader, kol], order=1, mode='nearest'); a = np.dstack([t(a[..., c]) for c in range(4)]); i = t(i); h, w = i.shape
# valvet bredare (x 1,25) och högre (x 1,2), väggen till vänster om det smalare: båda dinornas huvuden ligger då inne i valvet, och klippans kant och himlen står kvar
W = np.array([0, 300, 452, 900, 1430]) / 1430 * w; N = np.array([0, 300, 393, 953, 1483]) / 1430 * w; K = np.interp(np.arange(int(N[-1])), N, W); R = np.arange(h); f = np.clip((K - W[1]) / (W[2] - W[1]), 0, 1); f = f * f * (3 - 2 * f)
rader = R[:, None] * (1 - f) + np.interp(R, [0, .30 * h, .46 * h, h], [0, .30 * h, .55 * h, h])[:, None] * f; kol = np.broadcast_to(K, rader.shape); a = np.dstack([t(a[..., c]) for c in range(4)]); i = t(i); h, w = i.shape
# foten tonar ut i gräset, sanden i mynningen mest och ojämnt
u = np.arange(w); sand = ndimage.gaussian_filter1d((i[-20] > 128).astype(float), 40); ton = h * (.012 + .05 * sand); hack = (7 * np.sin(u * .031) + 5 * np.sin(u * .083 + 1) + 3 * np.sin(u * .21)) * (.3 + 1.7 * sand)
t = np.clip((h - 4 - np.abs(hack)[None] - np.arange(h)[:, None]) / ton, 0, 1); a[..., 3] *= t * t * (3 - 2 * t)
Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(B / 'mynning.png', optimize=True); Image.fromarray(ndimage.gaussian_filter(i, 5).astype(np.uint8)).resize((w // 4, h // 4)).save(B / 'mynning-inne.png')
s = np.flatnonzero(i[-20] > 128); print(w, h, 'mynningens mitt i andel av bredden:', round((s[0] + s[-1]) / 2 / w, 3), 'och bredd', round((s[-1] - s[0]) / w, 3), 'höjd / bredd', round(h / w, 3))
