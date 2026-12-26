#!/usr/bin/env python3
"""Pannbandet ur Flow-bilden av älgen i stickat pannband (ABC väska P), på samma sätt som pannlampan (../../pannlampa/skript/klipp.py).
Flow ritade om älgen utan ansikte (../algen-utan-ansikte.png) på samma plats, så bilden / 2 är riggens ruta (1024).

Bandet lyfts så att underkanten går fri från ögonbrynen (riggens y 308): LYFT riggpx i mitten, LYFT_UTE vid ändarna. Det sticker ut
lite utanför huvudet, uppe och på sidorna, och får där samma vita kant som urklippen.
Skriver cut/pannband-<n>.png i dubbel upplösning och dess ruta i riggen i cut/pannband-<n>.json.

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/pannband/skript/klipp.py [tagning]
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
ELLA = HAR.parents[1]
LYFT, LYFT_UTE = 49, 18
INNE, UTE = 90, 222
KANT = 7           # den vita kantens bredd i riggpx (som ella-body)
n = sys.argv[1] if len(sys.argv) > 1 else "1"
a = np.asarray(Image.open(HAR / f"original/algen-pannband-{n}.jpeg").convert("RGB")).astype(float)
H, W = a.shape[:2]
r, g, b = a[..., 0], a[..., 1], a[..., 2]
# bandet är gult (och den vita randen inuti): det skiljer det från både det bruna huvudet och de ljusa hornen
gul = (r > 175) & (g > 115) & (b < 125) & (r - b > 85)
gul[:480] = gul[800:] = False
gul = ndimage.binary_opening(gul, iterations=4)      # bort med hornens tunna gulbruna kontur
lab, k = ndimage.label(ndimage.binary_closing(gul, iterations=22))
band = lab == 1 + np.argmax(ndimage.sum(gul, lab, range(1, k + 1)))
# konturen runt bandet är guldbrun: ta med den, men inte huvudets mörka bruna
band = ndimage.binary_opening(ndimage.binary_fill_holes(band & (r > 165)), iterations=8)
band |= ndimage.binary_dilation(band, iterations=5) & (r > 165) & (g > 95) & (r - b > 75)
band = ndimage.gaussian_filter(band.astype(float), 4) > 0.5

kropp = np.asarray(Image.open(ELLA / "premium/cut-krita/ella-body-tom.png").convert("RGBA").resize((W, H), Image.LANCZOS)).astype(float)
kropp_farg = ndimage.gaussian_filter((ndimage.binary_fill_holes((kropp[..., 3] > 128) & (kropp[..., :3].min(2) < 235))).astype(float), 7) > 0.5      # utan kritans taggiga kant
xs = np.nonzero(band.any(0))[0]; mitt = (xs.min() + xs.max()) / 2
u = np.clip((np.abs(np.arange(W) - mitt) / 2 - INNE) / (UTE - INNE), 0, 1)
lyft = 2 * (LYFT + (LYFT_UTE - LYFT) * u * u * (3 - 2 * u))
yy, xx = np.mgrid[:H, :W].astype(float)
hamta = lambda m: ndimage.map_coordinates(m, [yy + lyft[None, :], xx], order=1, mode="nearest")
band = hamta(band.astype(float)) > 0.5
rgb = np.stack([hamta(a[..., i]) for i in range(3)], -1)
alfa = ndimage.gaussian_filter(band.astype(float), 1.0)
yk, xk = np.ogrid[-2 * KANT:2 * KANT + 1, -2 * KANT:2 * KANT + 1]
vit = ndimage.gaussian_filter(ndimage.binary_dilation(band, structure=xk * xk + yk * yk <= 4 * KANT * KANT).astype(float), 1.0) * ~ndimage.binary_dilation(kropp_farg, iterations=2)

ut = np.zeros((H, W, 4)); ut[..., :3] = 255; ut[..., 3] = 255 * vit
m = alfa[..., None]; ut[..., :3] = ut[..., :3] * (1 - m) + rgb * m; ut[..., 3] = np.maximum(ut[..., 3], 255 * alfa)
ys, xs = np.nonzero(ut[..., 3] > 2)
x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3
Image.fromarray(ut.round().astype(np.uint8)).crop((x0, y0, x1, y1)).save(HAR / f"cut/pannband-{n}.png")
ruta = [float(v) for v in (x0 / 2, y0 / 2, (x1 - x0) / 2, (y1 - y0) / 2)]
json.dump({"flow": f"original/algen-pannband-{n}.jpeg", "lyft": LYFT, "rigg_ruta": ruta}, open(HAR / f"cut/pannband-{n}.json", "w"))
print(f"pannband-{n}.png", x1 - x0, "x", y1 - y0, "ruta i riggen", ruta)
