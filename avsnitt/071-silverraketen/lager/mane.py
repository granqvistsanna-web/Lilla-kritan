"""Månen och de tre stjärnorna ur Sannas ark (mane-stjarnor-ark.jpg) som urklipp med vit kant 1 % av höjden (vita-kanter;
kant.js lägger 3 px i scenen). Kritkornet och blänken behålls. Månens ansikte ritas i kod (scener/varld.js, mane()).
  python3 avsnitt/071-silverraketen/lager/mane.py   ->  assets/bakgrunder/stjarnhimlen-saker/mane.png, stjarna-1…3.png"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
ROT = Path(__file__).resolve().parents[3]; UT = ROT / 'assets/bakgrunder/stjarnhimlen-saker'
rgb = np.asarray(Image.open(UT / 'original/mane-stjarnor-ark.jpg').convert('RGB')).astype(float)
H, W, _ = rgb.shape
vit = (rgb.min(2) > 228) & ((rgb.max(2) - rgb.min(2)) < 22)
farg = ndimage.binary_opening(~vit, iterations=1)
lab, n = ndimage.label(farg); s = ndimage.sum(farg, lab, range(1, n + 1))
delar = [1 + i for i in np.argsort(-s)[:4]]
delar.sort(key=lambda i: (np.nonzero(lab == i)[0].mean() > H / 2, np.nonzero(lab == i)[1].mean()))
for namn, i in zip(['mane', 'stjarna-1', 'stjarna-2', 'stjarna-3'], delar):
    fyll = ndimage.binary_fill_holes(ndimage.binary_closing(lab == i, iterations=6))
    ys, xs = np.nonzero(fyll); N = max(1, round(0.01 * (ys.max() - ys.min())))
    d = ndimage.distance_transform_edt(~fyll)
    alfa = np.clip(N + 0.5 - d, 0, 1); inne = np.clip(1.5 - d, 0, 1) * fyll + (d > 0) * 0
    ut = rgb * fyll[..., None] + 255 * (~fyll)[..., None]
    b = Image.fromarray(np.dstack([ut.clip(0, 255), alfa * 255]).astype(np.uint8))
    bb = b.getbbox()
    if namn == 'mane':   # kvadratisk ruta kring skivan, så att den kan läggas med mitt och radie
        cx, cy, r = (bb[0] + bb[2]) / 2, (bb[1] + bb[3]) / 2, max(bb[2] - bb[0], bb[3] - bb[1]) / 2
        bb = (round(cx - r), round(cy - r), round(cx + r), round(cy + r))
    b.crop(bb).save(UT / f'{namn}.png', optimize=True); print(namn, bb, 'kant', N)
