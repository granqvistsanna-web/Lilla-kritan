#!/usr/bin/env python3
"""Bilderna till Dammen i den långa dalen (&dal): back-torr.webp (dalens bäck, färgad som en torr sandfåra), sten-flat.webp (en av de flata stenarna i dalens damm) och ormbunke.webp (trädormbunken ur Flow, original/ormbunke.jpg).
uv run --with numpy --with pillow --with scipy python bilder/dal.py"""
import numpy as np, os
from PIL import Image
from scipy import ndimage as nd
os.chdir(os.path.dirname(os.path.abspath(__file__))); D = '../../platser/langa-dalen/v3-lager/'
def blanda(a, f, v): return a * (1 - v[..., None]) + np.array(f, float) * v[..., None]
# bäcken: strandens sand överallt, ingen kant mellan bädd och strand (den såg ut som en väg), fuktigare och mörkare in mot mitten. De målade strecken skymtar igenom
b = np.asarray(Image.open(D + 'back.png').convert('RGBA'), float); rgb, al = b[..., :3], b[..., 3] / 255; H, W = al.shape
bl = nd.gaussian_filter(np.clip((rgb[..., 2] - rgb[..., 0] + 4) / 18, 0, 1) * al, 2); lum = rgb.mean(-1); d = nd.distance_transform_edt(np.pad(al > .5, 1, mode='edge'))[1:-1, 1:-1]
r = np.random.default_rng(3); brus = nd.gaussian_filter(r.standard_normal((H, W)), (9, 26)); brus /= brus.std(); fot = np.clip((H - np.arange(H)) / 110, 0, 1)[:, None]
t = blanda(np.zeros((H, W, 3)), (234, 216, 184), np.ones((H, W))); t = blanda(t, (221, 194, 150), np.clip((d + 7 * brus - 30) / 26, 0, 1) * .9); t = blanda(t, (190, 150, 103), np.clip((d + 11 * brus - 66) / 34, 0, 1) * .75 * fot)
t *= 1 + .5 * ((lum - nd.gaussian_filter(lum, 14)) / 255 * np.clip(bl, 0, 1))[..., None]
yy, xx = np.mgrid[:H, :W]
for y, x in r.permutation(np.argwhere(d > 45))[:34]:   # småsten i fåran, hoptryckta på höjden eftersom ytan ses från sidan (en bildpunkt är 1 cm i sidled och 2,8 cm på djupet)
    s = r.uniform(7, 15); e = np.hypot((xx - x) / s, (yy - y) / (s * .45)); t = blanda(t, (112, 100, 84), np.clip((1.12 - e) * s / 2, 0, 1) * .9); t = blanda(t, (176, 164, 145), np.clip((.86 - np.hypot((xx - x) / s, (yy - y - 1) / (s * .45))) * s / 2, 0, 1))
Image.fromarray(np.dstack([np.clip(t, 0, 255), al * 255]).astype(np.uint8)).save('back-torr.webp', quality=92)
# stenen: den fria av de två flata stenarna framför dalens damm
s = Image.open(D + 'puts-damm-bred.png').convert('RGBA').crop((1560, 296, 1860, 400)); a = np.array(s); n, _ = nd.label(a[..., 3] > 60); n0 = nd.sum(a[..., 3] > 60, n, range(1, n.max() + 1)); a[..., 3] = np.where(n == 1 + int(np.argmax(n0)), a[..., 3], 0); s = Image.fromarray(a); s = s.crop(s.getbbox()); s.save('sten-flat.webp', quality=95); print('sten', s.size)
# trädormbunken på palmkortets duk (1337 × 1452, här 1,5 gånger större), så att kortet, foten och gungningen gäller som de är: den inre bladspetsen hamnar på palmens SPETS (507, 540).
# Flow gav för kort stam (spetsen hängde en tredjedel upp): kronan är som den är, stammen läggs två varv (skarven ligger under ett band) och görs så lång och bred som punkterna kräver
o = np.asarray(Image.open('original/ormbunke.jpg').convert('RGB'), float); vit = o.min(-1) > 232; n, k = nd.label(vit); st = nd.sum(vit, n, range(1, k + 1)); bak = np.isin(n, 1 + np.flatnonzero(st > 260))
mask = ~nd.binary_dilation(bak, iterations=2); al = np.clip(nd.gaussian_filter(mask.astype(float), 1.2) * 1.6 - .3, 0, 1); i = nd.distance_transform_edt(~nd.binary_erosion(mask, iterations=1), return_distances=False, return_indices=True); o = o[i[0], i[1]]   # kantens vita dras inåt ur strecket
K, SK = 1.5, .82 * 1.5 / 2; W, H = int(1337 * K), int(1452 * K); SX, SY = 820, 1424   # spetsen i originalet (2048 px)
brun = nd.binary_opening(o[..., 0] > o[..., 1] + 14, iterations=2) & mask; n, k = nd.label(brun); brun = n == 1 + int(np.argmax(nd.sum(brun, n, range(1, k + 1)))); brun = nd.binary_dilation(brun, iterations=12) & (o[..., 1] < o[..., 0] + 3)
yy, xx = np.mgrid[:H, :W].astype(float); prov = lambda b, sy, sx: nd.map_coordinates(b, [sy, sx], order=1, mode='constant')
krona = np.where(brun, 0, al); krona = nd.gaussian_filter(krona, .5); sy, sx = (yy - 540 * K) / SK + SY, (xx - 507 * K) / SK + SX; kr = np.dstack([prov(o[..., c], sy, sx) for c in range(3)]); ka = prov(krona, sy, sx)
rad = np.r_[np.arange(612, 1532), np.arange(952, 1950)]; vk = lambda y: np.where(brun[y, 880:1200])[0][[0, -1]] + 880; kant = np.array([vk(y) for y in range(612, 1950)], float); kant = nd.uniform_filter1d(nd.median_filter(kant, (31, 1)), 9, axis=0)
y0 = 207 * K; u = np.clip((yy[:, 0] - y0) / (H - 2 - y0), 0, 1); r_ = np.interp(u * (len(rad) - 1), np.arange(len(rad)), rad); hopp = np.abs(np.diff(r_, append=r_[-1])) > 3; r_[hopp] = 952; L, R_ = [np.interp(r_, np.arange(612, 1950), kant[:, j]) for j in (0, 1)]
v = yy[:, 0] / K; halv = np.interp(v, [207, 360, 700, 1280, 1375, 1452], [27, 35, 40, 46, 62, 92]) * K; mitt = np.interp(v, [207, 700, 960, 1452], [596, 588, 583, 586]) * K; mitt = nd.gaussian_filter1d(mitt, 90)
sx = (xx - mitt[:, None]) / halv[:, None] * ((R_ - L) / 2)[:, None] + ((L + R_) / 2)[:, None]; sy = np.repeat(r_[:, None], W, 1); ta = prov(np.where(brun, al, 0), sy, sx) * (yy >= y0) * (r_ < 1949)[:, None]; tr = np.dstack([prov(o[..., c], sy, sx) for c in range(3)])
a = ka + ta * (1 - ka); f = (kr * ka[..., None] + tr * (ta * (1 - ka))[..., None]) / np.maximum(a, 1e-4)[..., None]
Image.fromarray(np.dstack([np.clip(f, 0, 255), a * 255]).astype(np.uint8)).save('ormbunke.webp', quality=93); print('ormbunke', W, H)
