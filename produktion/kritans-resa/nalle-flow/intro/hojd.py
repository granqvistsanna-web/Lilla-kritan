#!/usr/bin/env python3
"""Ländernas höjd ur media/varldskarta.jpg: data/hojd.bin, 1536 × 768 byte (0 = hav, 255 = land). Kör om om kartan byts."""
import numpy as np
from PIL import Image
from scipy import ndimage
a = np.asarray(Image.open("media/varldskarta.jpg").convert("RGB")).astype(int)
land = (a[..., 2] - a[..., 0]) < 45                      # havet är blått; landet grönt med gräddvit kant
land = ndimage.binary_opening(land, iterations=3)
lab, n = ndimage.label(land)                             # vågstrecken är små
yta = ndimage.sum(land, lab, range(1, n + 1))
land = ndimage.binary_fill_holes(np.isin(lab, 1 + np.nonzero(yta > 6000)[0]))
land = ndimage.binary_erosion(land, iterations=7)        # sluttningen ligger i den gräddvita kanten, inte i havet
h = Image.fromarray((land * 255).astype(np.uint8)).resize((1536, 768), Image.BOX)
h = ndimage.gaussian_filter(np.asarray(h).astype(float), 1.3, mode=("nearest", "wrap"))
h.clip(0, 255).astype(np.uint8).tofile("data/hojd.bin")
