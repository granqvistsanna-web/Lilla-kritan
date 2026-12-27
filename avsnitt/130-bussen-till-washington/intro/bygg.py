#!/usr/bin/env python3
"""Introts ikon för Washington (130): python3 intro/bygg.py  ->  vita-huset.png i nalle-flow/intro/media/. Vita huset med tunn vit kant, som Köpenhamns hus (126)."""
from pathlib import Path
import sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
A = Path(__file__).resolve().parents[1]; UT = A.parents[1] / 'produktion/kritans-resa/nalle-flow/intro/media' if '--media' in sys.argv else A / 'intro'          # utan --media: ikonen stannar här tills byggena är släppta
g = Image.open(A / 'lager/vitahuset.png').convert('RGBA'); g = g.crop(g.getchannel('A').getbbox()); P = 22; w = 900 - 2 * P; g = g.resize((w, round(g.height * w / g.width)), Image.LANCZOS)
f = Image.new('RGBA', (900, g.height + 2 * P)); f.paste(g, (P, P)); a = np.asarray(f).astype(float); al = a[..., 3] / 255
ut = nd.distance_transform_edt(al < .5); kant = nd.gaussian_filter(np.clip(10 - ut, 0, 1), .8)
rgb = a[..., :3] * al[..., None] + np.array([255, 254, 250]) * (1 - al[..., None]); im = Image.fromarray(np.dstack([rgb, np.maximum(al, kant) * 255]).clip(0, 255).astype(np.uint8))
# luft ovanför: introt gör alla ikoner lika höga, och utan luften blev huset 640 px brett av 800, hängde utanför jordklotet och skymde bussen (27/12)
luft = Image.new('RGBA', (im.width, 600)); luft.paste(im, (0, 600 - im.height)); im = luft
im.save(UT / 'vita-huset.png', optimize=True); print(im.size, 'ikon_hb =', f'{im.height}. / {im.width}.')
