#!/usr/bin/env python3
"""Tunn vit kant (N px) runt färgen, med hålen kvar som hål (handtaget, mellan bänkens plankor).
verktyg/tunn_kant.py fyller sådana hål med färg, därför den här.

  uv run --with pillow --with numpy --with scipy assets/rekvisita/resvaska/skript/kant.py N fil.png [fil2.png ...]
"""
import sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

n = int(sys.argv[1])
for fil in sys.argv[2:]:
    a = np.asarray(Image.open(fil).convert("RGBA")).copy()
    rgb = a[..., :3].astype(int)
    farg = (a[..., 3] > 128) & ~((rgb.min(2) > 228) & (rgb.max(2) - rgb.min(2) < 16))
    farg = ndimage.binary_opening(farg, iterations=2)
    lab, k = ndimage.label(farg)
    s = ndimage.sum(farg, lab, range(1, k + 1))
    farg = np.isin(lab, 1 + np.nonzero(s > 0.002 * s.max())[0])          # bort med smulor
    hal = ndimage.binary_fill_holes(farg) & ~farg
    lab, k = ndimage.label(hal)
    s = ndimage.sum(hal, lab, range(1, k + 1))
    farg |= np.isin(lab, 1 + np.nonzero(s < 4000)[0])                    # små vita glimtar är färg, inte hål
    y, x = np.ogrid[-n:n + 1, -n:n + 1]
    m = ndimage.binary_dilation(farg, structure=x * x + y * y <= n * n)
    a[m & ~farg, :3] = 255
    alfa = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))
    a[..., 3] = np.asarray(alfa)
    ys, xs = np.nonzero(m)
    Image.fromarray(a).crop((xs.min() - 4, ys.min() - 4, xs.max() + 5, ys.max() + 5)).save(fil)
    print(fil, a.shape[:2])
