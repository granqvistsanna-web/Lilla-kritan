#!/usr/bin/env python3
"""Introts ikon för Oslo (136): python3 intro/bygg.py  ->  hoppbacken.png i nalle-flow/intro/media/. Lagrets backe utan den långa foten, med blåare snö så att den syns mot himlen, en snövall under pelarna och en gran vid foten. Tunn vit kant (6 px av 640) som de andra ikonerna, som 124/intro/bygg.py."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
A = Path(__file__).resolve().parents[1]; UT = A.parents[1] / 'produktion/kritans-resa/nalle-flow/intro/media'
lager = lambda n: Image.open(A / f'lager/{n}.png').convert('RGBA'); P = 26; B = 1300; FRAN = 0.27   # backens hela bredd, och var foten kapas
def bla(im, k=(.88, .95, .99)):   # snön: de ljusa pixlarna blir blåare
    a = np.asarray(im).astype(float); s = np.clip((a[..., :3].min(-1) - 170) / 50, 0, 1)[..., None]; a[..., :3] *= 1 - s * (1 - np.array(k)); return Image.fromarray(a.astype(np.uint8))
b = bla(lager('backe')); b = b.resize((B, round(b.height * B / b.width)), Image.LANCZOS); b = b.crop((round(FRAN * B), 0, round(.95 * B), b.height)); w, h = b.width + 60, b.height + 34
f = Image.new('RGBA', (w + 2 * P, h + 2 * P)); f.paste(b, (P + 60, P))
v = Image.new('RGBA', f.size); d = ImageDraw.Draw(v); y = P + b.height
d.rounded_rectangle((P + 10, y - 26, P + w, y + 34), 30, fill='#CFE3F1'); d.rounded_rectangle((P + 10, y + 4, P + w, y + 34), 28, fill='#B4CFE3'); f.alpha_composite(v)
g = lager('gran-2'); gh = 300; g = g.resize((round(g.width * gh / g.height), gh), Image.LANCZOS); f.alpha_composite(g, (P, y + 22 - gh))
a = np.asarray(f).astype(float); al = a[..., 3] / 255
ut = nd.distance_transform_edt(al < .5); kant = nd.gaussian_filter(np.clip(9 - ut, 0, 1), .8)
rgb = a[..., :3] * al[..., None] + np.array([255, 254, 250]) * (1 - al[..., None]); im = Image.fromarray(np.dstack([rgb, np.maximum(al, kant) * 255]).clip(0, 255).astype(np.uint8))
im.save(UT / "hoppbacken.png", optimize=True); print(im.size, 'ikon_hb =', f'{im.height}. / {im.width}.')
