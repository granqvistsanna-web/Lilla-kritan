#!/usr/bin/env python3
"""Halmhatten ur Flow-bilden av älgen i hatten (Sanna 2026-12-25: "generate elk with hat to make it fit better").
Flow ritade om riggens älg utan ansikte (ella-faceless.png) på samma plats, så bilden / 2 är riggens ruta.
Skriver media/hatt.png i dubbel upplösning: hatten, dess skugga på pannan och en vit kant där hatten sticker ut
utanför älgen (som urklippens kant, inte där hatten ligger på älgen), och hattens ruta i data/matt.json.

  uv run --with pillow --with numpy --with scipy produktion/youtube/alfabet/packa-b/fframes/bygg-hatt.py
"""
import colorsys, json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parent
ROT = HAR.parents[4]
KLADER = ROT / "assets/karaktarer/algen-ella/klader/stratthatt"
LYFT = 26          # riggpx uppåt: Flow ritade hatten på en älg utan ansikte, och brättet hamnade över ögonbrynen
KANT = 7           # den vita kantens bredd i riggpx (som ella-body.png)

a = np.asarray(Image.open(KLADER / "original/algen-stratthatt-2.jpeg").convert("RGB")).astype(float) / 255
hsv = np.apply_along_axis(lambda p: colorsys.rgb_to_hsv(*p), 2, a[::1, ::1])
h, s, v = hsv[..., 0] * 360, hsv[..., 1], hsv[..., 2]
halm = (h > 30) & (h < 56) & (s > 0.42) & (v > 0.5)          # hornen är blekare (s 0,18), magen rödare (h 33, s 0,36)
band = (h > 150) & (h < 195) & (s > 0.3)
hatt = ndimage.binary_closing(halm | band, iterations=4)
lab, n = ndimage.label(hatt)
hatt = lab == 1 + int(np.argmax(ndimage.sum(hatt, lab, range(1, n + 1))))
hatt = ndimage.binary_fill_holes(hatt)

# älgen i vila, i dubbel upplösning: det färgade (utan vit kant) och hela
def del_(namn):
    im = Image.open(HAR / "media" / f"ella-{namn}.png").convert("RGBA").crop((0, 0, 1024, 1024)).resize((2048, 2048), Image.LANCZOS)
    return np.asarray(im).astype(float) / 255
delar = [del_(n) for n in ["body", "horn-l", "horn-r", "ear-l", "ear-r"]]
fargad = np.zeros((2048, 2048), bool)
for d in delar: fargad |= (d[..., 3] > 0.5) & (d[..., :3].min(-1) < 0.92)
kropp = (delar[0][..., 3] > 0.5) & (delar[0][..., :3].min(-1) < 0.92)
kropp_hel = delar[0][..., 3] > 0.5

dy = -2 * LYFT
flytta = lambda m: ndimage.shift(m.astype(float), (dy, 0), order=1)
hatt_f = flytta(hatt) > 0.5
rgb = np.stack([ndimage.shift(a[..., i], (dy, 0), order=1, mode="nearest") for i in range(3)], -1)
# brättets baksida går bakom huvudet. Flow ritade den mot sin egen älg, så efter lyftet blir det hack vid öronen:
# fyll hacken och glipan in mot kroppen med brättets undersida (närmaste halmfärg, lite mörkare), men aldrig på kroppen
rund = np.hypot(*np.mgrid[-24:25, -24:25]) <= 24
fyll = ndimage.binary_closing(hatt_f | kropp_hel, rund) & ndimage.binary_dilation(hatt_f, iterations=40) & ~hatt_f & ~kropp_hel
_, (iy, ix) = ndimage.distance_transform_edt(~ndimage.binary_erosion(hatt_f, iterations=6), return_indices=True)
rgb[fyll] = rgb[iy[fyll], ix[fyll]] * 0.84
mjuk = np.stack([ndimage.gaussian_filter(rgb[..., i], 7) for i in range(3)], -1); rgb[fyll] = mjuk[fyll]      # utan ränder
hatt_f |= fyll
alfa_f = ndimage.gaussian_filter(hatt_f.astype(float), 1.2)
# vit kant: en ring runt hatten, bara där den inte ligger på älgens färgade delar
ring = ndimage.gaussian_filter(ndimage.binary_dilation(hatt_f, iterations=2 * KANT).astype(float), 1.0) * ~ndimage.binary_dilation(fargad, iterations=2)
# skuggan på pannan: hatten flyttad ner, mjuk, bara på kroppen
skugga = ndimage.gaussian_filter(ndimage.shift(hatt_f.astype(float), (40, 0), order=1), 10) * ndimage.binary_erosion(kropp, iterations=10) * 0.5

ut = np.zeros((2048, 2048, 4))
ut[..., :3] = np.array([74, 36, 16]) / 255; ut[..., 3] = skugga
k = ring[..., None]; ut[..., :3] = ut[..., :3] * (1 - k) + k; ut[..., 3] = np.maximum(ut[..., 3], ring)
k = alfa_f[..., None]; ut[..., :3] = ut[..., :3] * (1 - k) + rgb * k; ut[..., 3] = np.maximum(ut[..., 3], alfa_f)
ys, xs = np.nonzero(ut[..., 3] > 0.01)
x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3
bild = Image.fromarray((ut[y0:y1, x0:x1] * 255).round().astype(np.uint8))
bild.save(HAR / "media/hatt.png")
bild.save(KLADER / "cut/stratthatt-2.png")
ruta = [x0 / 2, y0 / 2, (x1 - x0) / 2, (y1 - y0) / 2]
json.dump({"flow": "original/algen-stratthatt-2.jpeg", "lyft": LYFT, "rigg_ruta": ruta}, open(KLADER / "cut/stratthatt-2.json", "w"))
matt = json.load(open(HAR / "data/matt.json")); matt["hatt"] = ruta; json.dump(matt, open(HAR / "data/matt.json", "w"), indent=1)
print("hatt.png", bild.size, "ruta i riggen", ruta)
