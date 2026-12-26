#!/usr/bin/env python3
"""Kalashatten ur Flow-bilden av älgen i hatten (ABC väska T), som halmhatten i B (packa-b/fframes/bygg-hatt.py).
Flow ritade om älgen utan ansikte (../algen-utan-ansikte.png) på samma plats, så bilden / 2 är riggens ruta (1024).
Hatten är det som skiljer bilden från älgen utan hatt, uppe mellan hornen.

Skriver i cut/, i dubbel upplösning, med rutan i riggen i kalashatt-<n>.json:
  kalashatt-<n>.png      hatten på huvudet: vit kant bara där den sticker ut utanför älgen, mjuk skugga på hjässan
  kalashatt-hel-<n>.png  hatten lös, vit kant runt om och ingen skugga: när den skuttar, och på T-märket

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/kalashatt/skript/klipp.py [tagning] [lyft]
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
ELLA = HAR.parents[1]
n = sys.argv[1] if len(sys.argv) > 1 else "1"
LYFT = float(sys.argv[2]) if len(sys.argv) > 2 else 0.      # riggpx uppåt, om nederkanten går för långt ner i pannan
KANT = 7                                                    # den vita kantens bredd i riggpx (som ella-body)

im = Image.open(HAR / f"original/algen-kalashatt-{n}.jpeg").convert("RGB").resize((2048, 2048), Image.LANCZOS)
a = np.asarray(im).astype(float)
utan = np.asarray(Image.open(HAR.parent / "algen-utan-ansikte.png").convert("RGB").resize((2048, 2048), Image.LANCZOS)).astype(float)
# hatten: färgad, olik älgen utan hatt, i mitten av bildens övre halva
farg = a.max(2) - a.min(2) > 30
m = ndimage.binary_opening((np.abs(a - utan).max(2) > 45) & farg, iterations=2)
m[1100:] = False; m[:, :700] = False; m[:, 1350:] = False
m = ndimage.binary_closing(m, iterations=10)
lab, k = ndimage.label(m)
m = ndimage.binary_fill_holes(lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, k + 1))))

kropp = np.zeros((2048, 2048), bool)
b = np.asarray(Image.open(ELLA / "premium/cut-krita/ella-body-tom.png").convert("RGBA").crop((0, 0, 1024, 1024)).resize((2048, 2048), Image.LANCZOS)).astype(float)
kropp = ndimage.binary_fill_holes((b[..., 3] > 128) & (b[..., :3].min(2) < 235))
flytta = lambda x: ndimage.shift(x, (-2 * LYFT, 0), order=1, mode="nearest")
m = flytta(m.astype(float)) > 0.5
rgb = np.stack([flytta(a[..., i]) for i in range(3)], -1)
alfa = ndimage.gaussian_filter(m.astype(float), 1.2)
ring = ndimage.distance_transform_edt(~m) <= 2 * KANT

def spara(namn, kant, skugga):
    ut = np.zeros((2048, 2048, 4)); ut[..., :3] = (74, 36, 16); ut[..., 3] = 255 * skugga
    for f, al in ((np.full_like(rgb, 255.), kant), (rgb, alfa)):
        k = al[..., None]; ut[..., :3] = ut[..., :3] * (1 - k) + f * k; ut[..., 3] = np.maximum(ut[..., 3], 255 * al)
    ys, xs = np.nonzero(ut[..., 3] > 2); r = (xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3)
    Image.fromarray(ut.round().astype(np.uint8)).crop(r).save(HAR / f"cut/{namn}-{n}.png")
    return [float(v) for v in (r[0] / 2, r[1] / 2, (r[2] - r[0]) / 2, (r[3] - r[1]) / 2)]

mjuk = ndimage.gaussian_filter(ring.astype(float), 1.0)
skugga = ndimage.gaussian_filter(ndimage.shift(m.astype(float), (22, 0), order=1), 8) * ndimage.binary_erosion(kropp, iterations=8) * 0.45
ut = {"flow": f"original/algen-kalashatt-{n}.jpeg", "lyft": LYFT,
      "rigg_ruta": spara("kalashatt", mjuk * ~ndimage.binary_dilation(kropp, iterations=2), skugga), "rigg_ruta_hel": spara("kalashatt-hel", mjuk, 0 * skugga)}
ys, xs = np.nonzero(m); ut["fot"] = [float((xs.min() + xs.max()) / 4), float(ys.max() / 2)]      # nederkantens mitt: hatten lutar kring den
json.dump(ut, open(HAR / f"cut/kalashatt-{n}.json", "w"), indent=1); print(ut)
