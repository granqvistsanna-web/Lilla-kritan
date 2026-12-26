#!/usr/bin/env python3
"""Luftballongen med bred korg (ABC väska L) ur Flow-bilden: hålen mellan linorna öppnas (med vit kant runt om), och korgens framkant blir ett eget lager
i samma ruta, så att älgen kan sitta i korgen. cut/luftballong-korg.png är hela, luftballong-korg-fram.png bara framkanten och flätningen.

  uv run --with pillow --with numpy --with scipy assets/rekvisita/luftballong-korg/skript/klipp.py
"""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
HAR = Path(__file__).resolve().parents[1]; KANT = 9
a = np.asarray(Image.open(HAR / "original/luftballong-korg-1.jpeg").convert("RGB")).astype(float); H, W = a.shape[:2]; yy, xx = np.mgrid[:H, :W]
vit = (a.min(2) > 205) & (np.ptp(a, axis=2) < 22); lab, n = ndimage.label(ndimage.binary_closing(vit, iterations=2)); st = ndimage.sum(vit, lab, range(1, n + 1))
utan = np.zeros_like(vit)
for i, s in enumerate(st, 1):
    if s > 900: utan |= lab == i                                   # bakgrunden och de tre hålen
farg = ndimage.binary_opening(~utan, iterations=1); lab, n = ndimage.label(farg); farg = lab == 1 + int(np.argmax(ndimage.sum(farg, lab, range(1, n + 1))))
def ut(m, namn, ruta, kant):
    k = ndimage.gaussian_filter(m.astype(float), .8); r = np.clip(kant + .5 - ndimage.distance_transform_edt(~m), 0, 1) if kant else k; i = ndimage.distance_transform_edt(~m, return_distances=False, return_indices=True); b = a[i[0], i[1]]
    rgb = b * k[..., None] + 255 * (1 - k[..., None]) if kant else b; al = np.maximum(k, r); x0, y0, x1, y1 = ruta
    Image.fromarray(np.dstack([rgb, 255 * al]).round().clip(0, 255).astype("uint8")).crop((x0, y0, x1, y1)).save(HAR / "cut" / namn)
ys, xs = np.nonzero(farg); ruta = (xs.min() - KANT - 2, ys.min() - KANT - 2, xs.max() + KANT + 3, ys.max() + KANT + 3); ut(farg, "luftballong-korg.png", ruta, KANT)
# framkanten: allt i korgen under den mörka insidans nederkant
mork = ndimage.binary_opening((a.mean(2) < 122) & (yy > 0.68 * H) & (yy < 0.80 * H) & farg, iterations=3); print("insidan", np.nonzero(mork)[0].min() - ruta[1], np.nonzero(mork)[0].max() - ruta[1], np.nonzero(mork)[1].min() - ruta[0], np.nonzero(mork)[1].max() - ruta[0])
lab, n = ndimage.label(mork); mork = lab == 1 + int(np.argmax(ndimage.sum(mork, lab, range(1, n + 1)))); my, mx = np.nonzero(mork); cx, w = (mx.min() + mx.max()) / 2, np.ptp(mx) / 2; topp, bot = my.min(), my.max()
u = np.clip(np.abs(xx - cx) / w, 0, 1); linje = np.where(np.abs(xx - cx) <= w, topp + (bot - topp) * np.sqrt(1 - u * u) * .5 + (bot - topp) * .5, (topp + bot) / 2)
fram = farg & (yy > linje + 1); ut(fram, "luftballong-korg-fram.png", ruta, 0); print("ruta", ruta, "insidans mitt", cx - ruta[0], "bredd", 2 * w, "topp/botten", topp - ruta[1], bot - ruta[1])
