#!/usr/bin/env python3
"""Gör mammas sidoark (kropp, huvud med hals, kam, svans) läsbart för djur_rund.py (2026-12-18).

djur_rund.py tar de fyra största bitarna: kropp, huvud och två "öron". Svansen ska inte sitta på huvudet, så
den klipps ut till svans.png (en målad svans, "sort": "bild"), och dess plats på arket blir vit. I stället
läggs en liten orange prick som andra "örat" (gömd bakom huvudet i riggen). Linjer som Flow ritat inne i
huvudet (näbbens kant, hakan) målas över med huvudets egen färg, så att bara ansiktet i kod syns.

  python3 assets/karaktarer/mamma-tuta/skript/sida-ark.py <tagning.jpeg> <mapp>   ->  <mapp>/dockark.png, <mapp>/svans.png
"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

src, ut = sys.argv[1], Path(sys.argv[2])
J = np.asarray(Image.open(src).convert('RGB')).copy()
gra = (J.max(2).astype(int) - J.min(2) < 14) & (J.min(2) > 150)
fyll = ndimage.binary_fill_holes(ndimage.binary_closing((J.min(2) < 228) & ~gra, iterations=3))
lab, n = ndimage.label(ndimage.binary_opening(fyll, iterations=2))
stl = ndimage.sum(np.ones_like(lab), lab, range(1, n + 1)); ids = 1 + np.argsort(-stl)[:4]
kropp, huvud = ids[0], ids[1]
ovr = sorted(ids[2:], key=lambda i: -stl[i - 1])          # svansen är större än kammen
svans, kam = ovr[0], ovr[1]
# svansen ut, med vit kant (bitens mask vidgad 14 px)
m = ndimage.binary_dilation(lab == svans, iterations=14)
r = ndimage.find_objects(m.astype(int))[0]
a = np.dstack([J[r], m[r] * 255]).astype(np.uint8)
Image.fromarray(a).save(ut / 'svans.png')
J[ndimage.binary_dilation(m, iterations=20)] = 255
# linjer inne i huvudet: mörkare än fyllningen, minst 18 px från huvudets kant
h = lab == huvud; inne = ndimage.binary_erosion(h, iterations=18)
farg = np.median(J[inne], 0); mork = inne & (J.astype(int).sum(2) < farg.sum() - 45)
mork = ndimage.binary_dilation(mork, iterations=3) & inne
J[mork] = farg.astype(np.uint8)
# en liten orange prick som andra "örat"
im = Image.fromarray(J); d = ImageDraw.Draw(im)
x, y = 2690, 1000; d.ellipse([x - 52, y - 52, x + 52, y + 52], fill='white'); d.ellipse([x - 38, y - 38, x + 38, y + 38], fill=(242, 154, 58))
im.save(ut / 'dockark.png')
ys, xs = np.nonzero(a[..., 3] > 128)
print('svans', a.shape[1::-1], 'fäste (vänstra änden, mitten):', [int(xs.min() + 40), int(np.median(ys[xs < xs.min() + 60]))], 'linjer övermålade:', int(mork.sum()))
