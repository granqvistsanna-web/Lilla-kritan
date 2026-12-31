#!/usr/bin/env python3
"""Introts bilder för Sydpolen: python3 intro/bygg.py  ->  sydpolsstolpe.png, sydpolsstolpe-skugga.png och varldskarta-syd.jpg i nalle-flow/intro/media/
Ikonen är lagrets stolpe (den randiga stolpen med blank kula, dit bussen kommer i slutet; Sanna 30/12, förr isgrottan) med tunn vit kant och mjuk skugga som isbergets.
Kartan är en egen kopia med vit is längst ner."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
A = Path(__file__).resolve().parents[1]; UT = A.parents[1] / 'produktion/kritans-resa/nalle-flow/intro/media'
# ikonen
g = Image.open(A / 'lager/syd-stolpe.png').convert('RGBA'); P = 40; HOJD = 1100; g = g.resize((round(g.width * HOJD / g.height), HOJD), Image.LANCZOS)
f = Image.new('RGBA', (g.width + 2 * P, HOJD + 2 * P)); f.paste(g, (P, P)); a = np.asarray(f).astype(float); al = a[..., 3] / 255
ut = nd.distance_transform_edt(al < .5); kant = nd.gaussian_filter(np.clip(12.5 - ut, 0, 1), .8)
rgb = a[..., :3] * al[..., None] + np.array([255, 254, 250]) * (1 - al[..., None]); alfa = np.maximum(al, kant)
Image.fromarray(np.dstack([rgb, alfa * 255]).clip(0, 255).astype(np.uint8)).save(UT / 'sydpolsstolpe.png', optimize=True)
s0 = np.asarray(Image.open(UT / 'isberg-skugga.png').convert('RGBA')).astype(float); farg = np.median(s0[s0[..., 3] > .9 * s0[..., 3].max()], 0)
sk = nd.gaussian_filter(np.roll((alfa > .5).astype(float), (10, 0), (0, 1)), 9) * farg[3]
Image.fromarray(np.dstack([np.broadcast_to(farg[:3], (*sk.shape, 3)), sk]).clip(0, 255).astype(np.uint8)).save(UT / 'sydpolsstolpe-skugga.png', optimize=True)
# kartan
K = np.asarray(Image.open(UT / 'varldskarta.jpg').convert('RGB')).astype(float); H, W = K.shape[:2]; v = nd.gaussian_filter(np.pad(np.ones((110, 260)), 25), 9)[..., None]; K[1660:1820, 1575:1885] = K[1660:1820, 1575:1885] * (1 - v) + K[1660:1820, 2500:2810] * v  # vågstrecken som iskanten annars klipper av
r = np.random.default_rng(4)
x = np.arange(W) / W * 2 * np.pi; y = np.arange(H)[:, None]
kust = H * (.862 + .010 * np.sin(3 * x + 1) + .007 * np.sin(7 * x + 2.2) + .004 * np.sin(13 * x))          # hel våg varvet runt, ingen skarv
land = nd.binary_opening((K[..., 2] - K[..., 0]) < 45, iterations=3); lab, n = nd.label(land); yta = nd.sum(land, lab, range(1, n + 1)); land = np.isin(lab, 1 + np.nonzero(yta > 20000)[0])
fri = nd.distance_transform_edt(~land)                                                                        # havet syns runt Sydamerika
d = np.minimum(y - kust, fri - 46); d = nd.gaussian_filter(d, 7)                                             # px innanför iskanten
korn = nd.gaussian_filter(r.normal(0, 1, (H, W)), (2, 9)); korn /= korn.std()
is_ = np.array([238, 247, 252]) - np.array([26, 15, 6]) * np.clip((korn - 1.1) / 1.2, 0, 1)[..., None] * .8
skugga = np.exp(-((d - 26) / 13) ** 2)[..., None] * .75; is_ = is_ * (1 - skugga) + np.array([176, 214, 240]) * skugga      # mjuk blå ton innanför kanten
m = np.clip(d / 2 + .5, 0, 1)[..., None]; sl = (np.exp(-np.clip(-d, 0, None) / 9) * .28 * (d < 0))[..., None]
ut = (K * (1 - sl) + np.array([40, 110, 160]) * sl) * (1 - m) + is_ * m
Image.fromarray(ut.clip(0, 255).astype(np.uint8)).save(UT / 'varldskarta-syd.jpg', quality=90)
print('ikon_hb', f.height, '/', f.width)
