#!/usr/bin/env python3
"""Introts ikon för Kapstaden (132): python3 intro/bygg.py  ->  taffelberget.png i nalle-flow/intro/media/. Lagrets berg med tunn vit kant (6 px av 640) som de andra ikonerna, som 124/intro/bygg.py."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
A = Path(__file__).resolve().parents[1]; UT = A.parents[1] / 'produktion/kritans-resa/nalle-flow/intro/media'
g = Image.open(A / 'lager/berg.png').convert('RGBA'); P = 22; b = 1190 - 2 * P; g = g.resize((b, round(g.height * b / g.width / .85)), Image.LANCZOS)   # 15 % smalare än i filmen: annars blir ikonen för bred för klotet
f = Image.new('RGBA', (1190, g.height + 2 * P)); f.paste(g, (P, P)); a = np.asarray(f).astype(float); al = a[..., 3] / 255
ut = nd.distance_transform_edt(al < .5); kant = nd.gaussian_filter(np.clip(9 - ut, 0, 1), .8)
rgb = a[..., :3] * al[..., None] + np.array([255, 254, 250]) * (1 - al[..., None]); im = Image.fromarray(np.dstack([rgb, np.maximum(al, kant) * 255]).clip(0, 255).astype(np.uint8))
# luft ovanför: introt gör alla ikoner lika höga, och utan luften hängde berget utanför jordklotet och skymde bussen (som Vita huset i 130)
luft = Image.new('RGBA', (im.width, 770)); luft.paste(im, (0, 770 - im.height)); im = luft
im.save(UT / "taffelberget.png", optimize=True); print(im.size, 'ikon_hb =', f'{im.height}. / {im.width}.')
