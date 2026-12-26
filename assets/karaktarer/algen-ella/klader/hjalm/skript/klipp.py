#!/usr/bin/env python3
"""Hjälmen ur Flow-bilden av älgen i hjälm (ABC väska M). Flow ritade om älgen utan ansikte (../algen-utan-ansikte.png) på samma
plats i 1024 px, så bilden är riggens ruta. Skålen lyfts LYFT riggpx så att ögonbrynen (y 308) går fria, remmen ligger kvar och
går upp under den. Remmens högra halva är den vänstra speglad (Flow ritade en extra vit knopp vid knappen), och knappen sitter mitt under mulen.
Skriver cut/hjalm.png i dubbel upplösning (vit kant där skålen sticker upp över kroppen) och rutan i riggen i cut/hjalm.json.

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/hjalm/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
ELLA = HAR.parents[1]
LYFT, MITT, KANT, N = 14, 509, 7, 2048
a = np.asarray(Image.open(HAR / "original/algen-hjalm-1.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]
def storsta(m):
    lab, k = ndimage.label(m); return lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, k + 1)))
def fargad(namn):
    d = np.asarray(Image.open(ELLA / f"premium/cut-krita/{namn}.png").convert("RGBA").resize((N, N), Image.LANCZOS))
    return ndimage.binary_fill_holes((d[..., 3] > 128) & (d[..., :3].min(2) < 235))
mjuk = lambda m, s=1.2: ndimage.gaussian_filter(m.astype(np.float32), s)

skal = ndimage.binary_fill_holes(storsta(ndimage.binary_closing(b - r > 35, iterations=4)))
skal = mjuk(ndimage.binary_opening(skal, iterations=4), 3) > 0.5
y0 = np.nonzero(skal)[0].max()                                             # skålens nederkant ute vid öronen
rem = (r > 225) & (g > 205) & (b > 168) & ~ndimage.binary_dilation(skal, iterations=4)
rem[:560] = rem[1120:] = False; rem[:, :580] = rem[:, 1450:] = False
rem = storsta(ndimage.binary_closing(rem, iterations=5))
knapp = storsta((r > 200) & (g > 150) & (b < 110) & (np.mgrid[:N, :N][0] > 1000))
ky, kx = (round(float(v)) for v in ndimage.center_of_mass(knapp)); print("knapp", kx / 2, ky / 2, "rem y", np.nonzero(rem)[0].min() / 2, np.nonzero(rem)[0].max() / 2)

# remmen: vänstra halvan slätad och speglad, förlängd uppåt under skålen
v = rem.copy(); v[:, 2 * MITT + 1:] = False
topp = np.nonzero(v)[0].min() + 24; v[topp - 110:topp] = v[topp]
rgb = a.copy(); rgb[topp - 110:topp] = np.where(v[topp - 110:topp, :, None], a[topp:topp + 110][::-1], rgb[topp - 110:topp])
v = mjuk(v, 3) > 0.5
spegel = np.where(np.arange(N) > 2 * MITT, (4 * MITT - np.arange(N)).clip(0), np.arange(N)); v, rgb = v[:, spegel], rgb[:, spegel]
v = ndimage.binary_closing(v, iterations=6)
farg = np.median(a[ndimage.binary_erosion(rem, iterations=4)], 0); dalig = v & (rgb[..., 2] < 175); rgb[dalig] = farg      # det bruna i remmens kant
ut_rgb, ut_a = rgb, mjuk(v)
def lagg(farg_, alfa):
    global ut_rgb, ut_a
    k = alfa[..., None]; ny = alfa + ut_a * (1 - alfa)
    ut_rgb = (farg_ * k + ut_rgb * (ut_a * (1 - alfa))[..., None]) / np.maximum(ny, 1e-3)[..., None]; ut_a = ny
# knappen, något större och mitt under mulen
yy, xx = np.mgrid[:N, :N]; mitt_y = np.nonzero(v[:, 2 * MITT - 3])[0].mean(); z = 1.25
kn = ndimage.map_coordinates(mjuk(ndimage.binary_erosion(knapp, iterations=1)), [(yy - mitt_y) / z + ky, (xx - 2 * MITT) / z + kx], order=1)
lagg(np.stack([ndimage.map_coordinates(a[..., i], [(yy - mitt_y) / z + ky, (xx - 2 * MITT) / z + kx], order=1) for i in range(3)], -1), kn)
# skålen ovanpå, lyft, med vit kant utanför kroppen och hornen
oron = fargad("ella-ear-l") | fargad("ella-ear-r")
upp = lambda m: np.roll(m, -2 * LYFT, 0)
s2 = upp(skal); kropp = fargad("ella-body-tom"); horn = fargad("ella-horn-l") | fargad("ella-horn-r")
vit = mjuk(ndimage.distance_transform_edt(~s2) < 2 * KANT, 1) * ~ndimage.binary_dilation(kropp | horn | oron, iterations=2)
lagg(np.full_like(a, 255), vit * (1 - mjuk(s2))); lagg(upp(a), mjuk(s2))

ys, xs = np.nonzero(ut_a > 0.01); x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3
Image.fromarray(np.dstack([ut_rgb, 255 * ut_a]).clip(0, 255).round().astype(np.uint8)[y0:y1, x0:x1]).save(HAR / "cut/hjalm.png")
ruta = [float(q) / 2 for q in (x0, y0, x1 - x0, y1 - y0)]
json.dump({"flow": "original/algen-hjalm-1.jpeg", "lyft": LYFT, "rigg_ruta": ruta}, open(HAR / "cut/hjalm.json", "w")); print("ruta i riggen", ruta)
