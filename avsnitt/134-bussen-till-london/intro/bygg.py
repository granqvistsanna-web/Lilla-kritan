#!/usr/bin/env python3
"""Introts ikon för London (134): python3 intro/bygg.py  ->  klocktornet.png i nalle-flow/intro/media/. Lagrets klocktorn med urtavlan på plats med tunn vit kant (6 px av 640) som de andra ikonerna, som 124/intro/bygg.py."""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
A = Path(__file__).resolve().parents[1]; UT = A.parents[1] / 'produktion/kritans-resa/nalle-flow/intro/media'
g = Image.open(A / 'lager/torn.png').convert('RGBA'); T = Image.open(A / 'lager/urtavla.png').convert('RGBA'); dx, y, r = json.loads((A / 'lager/matt.json').read_text())['TAVLA']; d = round(2 * r * g.height); T = T.resize((d, d), Image.LANCZOS)
g.alpha_composite(T, (round(g.width / 2 + dx * g.height - d / 2), round(y * g.height - d / 2))); P = 22; h = 770 - 2 * P; g = g.resize((round(g.width * h / g.height), h), Image.LANCZOS)
f = Image.new('RGBA', (g.width + 2 * P, 770)); f.paste(g, (P, P)); a = np.asarray(f).astype(float); al = a[..., 3] / 255
ut = nd.distance_transform_edt(al < .5); kant = nd.gaussian_filter(np.clip(9 - ut, 0, 1), .8)
rgb = a[..., :3] * al[..., None] + np.array([255, 254, 250]) * (1 - al[..., None]); im = Image.fromarray(np.dstack([rgb, np.maximum(al, kant) * 255]).clip(0, 255).astype(np.uint8))
im.save(UT / "klocktornet.png", optimize=True); print(im.size, 'ikon_hb =', f'{im.height}. / {im.width}.')
