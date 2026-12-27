#!/usr/bin/env python3
"""Introts ikon för Brasilia (131): python3 intro/bygg.py  ->  katedral.png i nalle-flow/intro/media/. Lagrets katedral med tunn vit kant (6 px av 640) som de andra ikonerna."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
import sys
A = Path(__file__).resolve().parents[1]; UT = Path(sys.argv[1]) if len(sys.argv) > 1 else A.parents[1] / 'produktion/kritans-resa/nalle-flow/intro/media'          # python3 intro/bygg.py <mapp>: provkörning
g = Image.open(A / 'lager/katedral.png').convert('RGBA'); P = 26; h = 900 - 2 * P; g = g.resize((round(g.width * h / g.height), h), Image.LANCZOS)
f = Image.new('RGBA', (g.width + 2 * P, 900)); f.paste(g, (P, P)); a = np.asarray(f).astype(float); al = a[..., 3] / 255
ut = nd.distance_transform_edt(al < .5); kant = nd.gaussian_filter(np.clip(9 - ut, 0, 1), .8)
rgb = a[..., :3] * al[..., None] + np.array([255, 254, 250]) * (1 - al[..., None]); im = Image.fromarray(np.dstack([rgb, np.maximum(al, kant) * 255]).clip(0, 255).astype(np.uint8))
im.save(UT / "katedral.png", optimize=True); print(im.size, 'ikon_hb =', f'{im.height}. / {im.width}.')
