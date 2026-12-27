#!/usr/bin/env python3
"""Introts ikon för Köpenhamn (126): python3 intro/bygg.py  ->  fargade-hus.png i nalle-flow/intro/media/. De fyra första färgade husen (gult, rött, blått, orange) med tunn vit kant som Paris torn."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
A = Path(__file__).resolve().parents[1]; UT = A.parents[1] / 'produktion/kritans-resa/nalle-flow/intro/media'
g = np.asarray(Image.open(A / 'lager/fargade.png').convert('RGBA')).copy(); b = g.shape[1]
h = round(.287 * g.shape[0]); g[:h, round(.682 * b):, 3] = 0; g[h:, round(.6505 * b):, 3] = 0          # allt till höger om det orange huset; takfoten får sticka ut
g = Image.fromarray(g); g = g.crop(g.getbbox()); P = 22; w = 1000 - 2 * P; g = g.resize((w, round(g.height * w / g.width)), Image.LANCZOS)
f = Image.new('RGBA', (1000, g.height + 2 * P)); f.paste(g, (P, P)); a = np.asarray(f).astype(float); al = a[..., 3] / 255
ut = nd.distance_transform_edt(al < .5); kant = nd.gaussian_filter(np.clip(10 - ut, 0, 1), .8)
rgb = a[..., :3] * al[..., None] + np.array([255, 254, 250]) * (1 - al[..., None]); im = Image.fromarray(np.dstack([rgb, np.maximum(al, kant) * 255]).clip(0, 255).astype(np.uint8))
im.save(UT / 'fargade-hus.png', optimize=True); print(im.size, 'ikon_hb =', f'{im.height}. / {im.width}.')
