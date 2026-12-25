#!/usr/bin/env python3
"""Bilderna till Dammen i den långa dalen (&dal): back-torr.webp (dalens bäck, färgad som en torr sandfåra), back-full.webp (samma bäck med vatten och dammens sand till stränder), sten-flat.webp (en av de flata stenarna i dalens damm) och ormbunke.webp (trädormbunken ur Flow, original/ormbunke.jpg).
uv run --with numpy --with pillow --with scipy python bilder/dal.py"""
import numpy as np, os
from PIL import Image
from scipy import ndimage as nd
os.chdir(os.path.dirname(os.path.abspath(__file__))); D = '../../platser/langa-dalen/v3-lager/'
def blanda(a, f, v): return a * (1 - v[..., None]) + np.array(f, float) * v[..., None]
# bäcken: strandens sand överallt, ingen kant mellan bädd och strand (den såg ut som en väg), fuktigare och mörkare in mot mitten. De målade strecken skymtar igenom
b = np.asarray(Image.open(D + 'back.png').convert('RGBA'), float); b = np.pad(b, ((0, 0), (150, 150), (0, 0))); rgb, al = b[..., :3], b[..., 3] / 255; H, W = al.shape   # 1,5 m luft på varje sida, så att mynningen kan vidgas (film.js skalar planet lika mycket)
bl = nd.gaussian_filter(np.clip((rgb[..., 2] - rgb[..., 0] + 4) / 18, 0, 1) * al, 2); lum = rgb.mean(-1); d = nd.distance_transform_edt(np.pad(al > .5, 1, mode='edge'))[1:-1, 1:-1]
r = np.random.default_rng(3); brus = nd.gaussian_filter(r.standard_normal((H, W)), (9, 26)); brus /= brus.std(); fot = np.clip((H - np.arange(H)) / 110, 0, 1)[:, None]
t = blanda(np.zeros((H, W, 3)), (234, 216, 184), np.ones((H, W))); t = blanda(t, (221, 194, 150), np.clip((d + 7 * brus - 30) / 26, 0, 1) * .9); t = blanda(t, (190, 150, 103), np.clip((d + 11 * brus - 66) / 34, 0, 1) * .75 * fot)
t *= 1 + .5 * ((lum - nd.gaussian_filter(lum, 14)) / 255 * np.clip(bl, 0, 1))[..., None]
yy, xx = np.mgrid[:H, :W]
for y, x in r.permutation(np.argwhere(d > 45))[:34]:   # småsten i fåran, hoptryckta på höjden eftersom ytan ses från sidan (en bildpunkt är 1 cm i sidled och 2,8 cm på djupet)
    s = r.uniform(7, 15); e = np.hypot((xx - x) / s, (yy - y) / (s * .45)); t = blanda(t, (112, 100, 84), np.clip((1.12 - e) * s / 2, 0, 1) * .9); t = blanda(t, (176, 164, 145), np.clip((.86 - np.hypot((xx - x) / s, (yy - y - 1) / (s * .45))) * s / 2, 0, 1))
Image.fromarray(np.dstack([np.clip(t, 0, 255), al * 255]).astype(np.uint8)).save('back-torr.webp', quality=92)
# med vatten: vattnet som det är, stränderna i dammens ljusa sand utan den grå kanten (nära kameran såg den ut som trottoarkant), fuktig sand närmast vattnet. De sista 2,5 m går vattnet över i dammens blå, så att mynningen inte får en skarv
vm = nd.binary_fill_holes(nd.binary_closing(np.pad(bl, ((0, 40), (0, 0)), mode='edge') > .5, iterations=5))[:H]; vm = nd.binary_erosion(vm, iterations=2, border_value=1); va = nd.gaussian_filter(vm.astype(float), 1.1); ut = nd.distance_transform_edt(~vm)
f = blanda(np.zeros((H, W, 3)), (234, 216, 184), np.ones((H, W))); f = blanda(f, (217, 189, 142), np.clip((13 + 3 * brus - ut) / 8, 0, 1)); f *= 1 + .35 * ((lum - nd.gaussian_filter(lum, 14)) / 255 * (ut > 14))[..., None]
i = nd.distance_transform_edt(~vm, return_distances=False, return_indices=True); vatt = rgb[i[0], i[1]]; ner = np.clip((np.arange(H) - (H - 92)) / 84, 0, 1)[:, None] ** 1.3; vatt = vatt * (1 - .75 * ner[..., None]) + np.median(vatt[-90:][vm[-90:]], axis=0) * .75 * ner[..., None]; vatt = vatt * (1 + ner[..., None] * (np.array([.854, 1.02, 1.086]) - 1))
f = f * (1 - va[..., None]) + vatt * va[..., None]; f = np.dstack([np.clip(f, 0, 255), al * 255])
# de sista 2,2 m vidgas bäcken åt höger, upp till 0,3 m, så att stranden går i en båge ut i dammens (film.js, MYNN, fortsätter bågen)
xc = np.array([np.flatnonzero(r)[[0, -1]].mean() if r.any() else W / 2 for r in vm]); hb = vm.sum(1) / 2; vid = 30 * np.clip((np.arange(H) - (H - 78)) / 78, 0, 1) ** 2.4; s_ = np.clip((xx - xc[:, None]) / np.maximum(hb, 1)[:, None], 0, 1)
f = np.dstack([nd.map_coordinates(f[..., c], [yy, xx - vid[:, None] * s_ * s_ * (3 - 2 * s_)], order=1, mode='nearest') for c in range(4)]); Image.fromarray(f.astype(np.uint8)).save('back-full.webp', quality=93)
# stenen: den fria av de två flata stenarna framför dalens damm
s = Image.open(D + 'puts-damm-bred.png').convert('RGBA').crop((1560, 296, 1860, 400)); a = np.array(s); n, _ = nd.label(a[..., 3] > 60); n0 = nd.sum(a[..., 3] > 60, n, range(1, n.max() + 1)); a[..., 3] = np.where(n == 1 + int(np.argmax(n0)), a[..., 3], 0); s = Image.fromarray(a); s = s.crop(s.getbbox())
a = np.array(s); h, w = a.shape[:2]; yy, xx = np.mgrid[:h, :w]; sp = a[:, ::-1]; m = (yy > np.interp(xx / w, [.62, .66, .93, 1], [2 * h, .74 * h, .56 * h, .47 * h])); a = np.where(m[..., None], sp, a); s = Image.fromarray(a)   # nederkanten till höger är vänsterkanten speglad: originalets gräs mot foten lämnade hack
s.save('sten-flat.webp', quality=95); print('sten', s.size)
# trädormbunken på palmkortets duk (1337 × 1452, här 1,5 gånger större), så att kortet, foten och gungningen gäller som de är: den inre bladspetsen hamnar på palmens SPETS (507, 540).
# Flow gav för kort stam (spetsen hängde en tredjedel upp): kronan är som den är, stammen läggs två varv (skarven ligger under ett band, och överst speglas den nedanför kronans fäste, så att den går hel in bakom bladen) och görs så lång och bred som punkterna kräver
o = np.asarray(Image.open('original/ormbunke.jpg').convert('RGB'), float); vit = o.min(-1) > 232; n, k = nd.label(vit); st = nd.sum(vit, n, range(1, k + 1)); bak = np.isin(n, 1 + np.flatnonzero(st > 260))
mask = ~nd.binary_dilation(bak, iterations=2); al = np.clip(nd.gaussian_filter(mask.astype(float), 1.2) * 1.6 - .3, 0, 1); i = nd.distance_transform_edt(~nd.binary_erosion(mask, iterations=1), return_distances=False, return_indices=True); o = o[i[0], i[1]]   # kantens vita dras inåt ur strecket
K, SK = 1.5, .82 * 1.5 / 2; W, H = int(1337 * K), int(1452 * K); SX, SY = 820, 1424   # spetsen i originalet (2048 px)
brun = nd.binary_opening(o[..., 0] > o[..., 1] + 14, iterations=2) & mask; n, k = nd.label(brun); brun = n == 1 + int(np.argmax(nd.sum(brun, n, range(1, k + 1)))); brun = nd.binary_dilation(brun, iterations=12) & (o[..., 1] < o[..., 0] + 3)
yy, xx = np.mgrid[:H, :W].astype(float); prov = lambda b, sy, sx: nd.map_coordinates(b, [sy, sx], order=1, mode='constant')
krona = np.where(brun, 0, al); krona = nd.gaussian_filter(krona, .5); sy, sx = (yy - 540 * K) / SK + SY, (xx - 507 * K) / SK + SX; kr = np.dstack([prov(o[..., c], sy, sx) for c in range(3)]); ka = prov(krona, sy, sx)
rad = np.r_[np.arange(612, 1532), np.arange(952, 1950)]; vk = lambda y: np.where(brun[y, 880:1200])[0][[0, -1]] + 880; kant = np.array([vk(y) for y in range(612, 1950)], float); kant = nd.uniform_filter1d(nd.median_filter(kant, (31, 1)), 9, axis=0)
y0 = 207 * K; u = np.clip((yy[:, 0] - y0) / (H - 2 - y0), 0, 1); r_ = np.interp(u * (len(rad) - 1), np.arange(len(rad)), rad); hopp = np.abs(np.diff(r_, append=r_[-1])) > 3; r_[hopp] = 952; r_ = np.where(r_ < 752, 1504 - r_, r_); L, R_ = [np.interp(r_, np.arange(612, 1950), kant[:, j]) for j in (0, 1)]
v = yy[:, 0] / K; halv = np.interp(v, [207, 360, 700, 1280, 1375, 1452], [27, 35, 40, 46, 62, 92]) * K; mitt = np.interp(v, [207, 700, 960, 1452], [596, 588, 583, 586]) * K; mitt = nd.gaussian_filter1d(mitt, 90)
sx = (xx - mitt[:, None]) / halv[:, None] * ((R_ - L) / 2)[:, None] + ((L + R_) / 2)[:, None]; sy = np.repeat(r_[:, None], W, 1); ta = prov(np.where(brun, al, 0), sy, sx) * (yy >= y0) * (r_ < 1949)[:, None]; tr = np.dstack([prov(o[..., c], sy, sx) for c in range(3)])
a = ka + ta * (1 - ka); f = (kr * ka[..., None] + tr * (ta * (1 - ka))[..., None]) / np.maximum(a, 1e-4)[..., None]
Image.fromarray(np.dstack([np.clip(f, 0, 255), a * 255]).astype(np.uint8)).save('ormbunke.webp', quality=93); print('ormbunke', W, H)
