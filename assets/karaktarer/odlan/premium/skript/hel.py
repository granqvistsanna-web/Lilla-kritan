"""Ödlan på fyra ben (2026-12-23): den valda Flow-bilden (nr 6, rundare tår) -> cut/odlan-hel.png.
Friläggs på färgen, den mörka konturen ljusas upp mot kroppens färg och en jämn vit kant (KANT px) läggs runt.
Kör: python3 assets/karaktarer/odlan/premium/skript/hel.py"""
import numpy as np
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
M = Path(__file__).resolve().parent.parent
KANT, LJUSA = 11, 0.5   # kant: 3 px + 1 % av höjden delat med skalan 0,64; LJUSA: hur mycket konturen ljusas upp
a = np.asarray(Image.open(M / 'odlan-vald.jpeg').convert('RGB')).astype(float)
farg = (a.max(-1) - a.min(-1)) > 38
farg = nd.binary_fill_holes(nd.binary_closing(farg, iterations=2)) & ~((a.min(-1) > 215))
l, n = nd.label(farg); farg = l == 1 + np.argmax(nd.sum(farg, l, range(1, n + 1)))
farg = nd.gaussian_filter(farg.astype(float), 1.6) > 0.5
# konturen: mörkt inom 9 px från kanten eller tunna mörka linjer (benen, tårna); inte prickarna
lj = a.mean(-1); stor = nd.median_filter(a, size=(23, 23, 1)); djup = nd.distance_transform_edt(farg)
mork = np.clip((stor.mean(-1) - lj - 8) / 25, 0, 1) * farg
inre = nd.distance_transform_edt(farg, return_indices=True)[1]
bas = stor.copy(); nara = djup < 16   # nära kanten är medianen osäker: ta kroppens färg längre in
ix = nd.distance_transform_edt(~(djup >= 16), return_distances=False, return_indices=True); bas[nara] = stor[ix[0], ix[1]][nara]
kantm = np.clip((bas.mean(-1) - lj - 8) / 25, 0, 1) * (djup < 11) * farg
m = nd.gaussian_filter(np.maximum(mork, kantm), 0.8)[..., None] * LJUSA
rgb = a * (1 - m) + bas * m
ix = nd.distance_transform_edt(~nd.binary_erosion(farg, iterations=2), return_distances=False, return_indices=True); rgb = rgb[ix[0], ix[1]]
fk = nd.gaussian_filter(farg.astype(float), 0.9)[..., None]
kant = np.clip(KANT + 0.5 - nd.gaussian_filter(nd.distance_transform_edt(~farg), 1.2), 0, 1)[..., None]
ut = np.dstack([rgb * fk + 253 * (1 - fk), 255 * np.maximum(kant, fk)])
Image.fromarray(ut.clip(0, 255).astype('uint8')).save(M / 'cut/odlan-hel.png')
y, x = np.where(farg); print('figuren', x.min(), y.min(), x.max(), y.max())
