#!/usr/bin/env python3
"""Utsidans lager ur land-1: gard-ute.jpg (vägen längst ner är gräs) och gard-vag.png (grusvägen som ett eget band, bussen står på den),
och lamm-fonster.png (lammet i bussens främre fönster, 645 × 721 som ryggsäcken). python3 utsidan.py <mediamapp>"""
import sys, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
L = __file__.rsplit('/', 1)[0]; ut = sys.argv[1]; R = L + '/original/lamm-'
J = np.asarray(Image.open(L + '/original/land-1.png').convert('RGB')).astype(float); H, W, _ = J.shape
y0 = next(y for y in range(int(.6 * H), H) if np.median(J[y, :, 0]) > np.median(J[y, :, 1]))      # vägens överkant: mer rött än grönt
print('vägen från', y0, 'av', H)
t = y0 - 26; n = H - t; G = J.copy(); u = 60; k = np.clip(np.arange(n + 50) / 50, 0, 1)[:, None, None]; G[t - 50:] = J[t - 50:] * 0 + G[t - 50:] * (1 - k) + J[t - 50 - u - n:t - u] * k; Image.fromarray(G.astype(np.uint8)).resize((1920, round(1920 * H / W)), Image.LANCZOS).save(ut + '/gard-ute.jpg', quality=95)
b = J[y0 + 14:H - 6]; b = np.concatenate([b, b[:, ::-1]], 1); h, w, _ = b.shape
r = np.random.default_rng(4); kant = lambda: ndimage.gaussian_filter1d(r.normal(size=w), 14, mode='wrap') * 26 + ndimage.gaussian_filter1d(r.normal(size=w), 2, mode='wrap') * 2.5
y = np.arange(h)[:, None]; a = np.clip(y - 12 - kant()[None], 0, 1) * np.clip(h - 12 - y - kant()[None], 0, 1)
Image.fromarray(np.dstack([b, ndimage.gaussian_filter(a, .8) * 255]).astype(np.uint8)).resize((3840, round(3840 * h / w)), Image.LANCZOS).save(ut + '/gard-vag.png'); print('band', w, h)
# sitter framifrån: kroppen förminskad mitt under huvudet
# lammets delar (original/) får först hel vit kant (10 px), sedan svag där de ligger över lammet i just den här posen (Sanna 2026-12-27, verktyg/mjuk_innerkant.py)
sys.path.insert(0, L + '/../../../verktyg'); from mjuk_innerkant import kant as vitkant, mjuka, ton
def las(d):
    i = Image.open(f'{R}{d}.png').convert('RGBA'); q = np.asarray(i); f = (q[..., 3] > 200) & (q[..., :3].min(-1) < 245); f = ndimage.binary_fill_holes(ndimage.binary_opening(f, iterations=2)); v = np.full(q.shape, 255, np.uint8)
    v[..., 3] = np.clip(10.5 - ndimage.distance_transform_edt(~f), 0, 1) * 255; v = Image.fromarray(v); v.alpha_composite(i); return v
P = Image.new('RGBA', (1024, 1024)); b = las('body'); b = b.crop(b.getbbox()); k = 430 / b.width; b = b.resize((430, round(b.height * k)), Image.LANCZOS)
P.alpha_composite(b, (338 - 215, 768 - b.height + 20)); a = np.asarray(P); under = (a[..., 3] > 128) & ~vitkant(a)[0]
for x in ('ora-1', 'ora-2', 'huvud'):
    a = np.asarray(las(x)); P.alpha_composite(Image.fromarray(mjuka(a, under, ton(a, np.asarray(las('body'))), langd=7))); under |= (a[..., 3] > 128) & ~vitkant(a)[0]
d = ImageDraw.Draw(P)
for x, y in ((288, 400), (388, 400)): d.ellipse((x - 14, y - 16, x + 14, y + 16), fill='#2B2523'); d.ellipse((x - 9, y - 11, x - 1, y - 3), fill='white')
d.arc((315, 484, 361, 520), 10, 170, fill='#5A3A2A', width=6)
P.crop((48, 120, 628, 768)).resize((645, 721), Image.LANCZOS).save(ut + '/lamm-fonster.png')
