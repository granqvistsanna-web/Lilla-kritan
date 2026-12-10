#!/usr/bin/env python3
"""Grind 6a: ett kontaktark per uppslag ur stills/<t>.jpg (tider.txt: rad och tid). python3 kontaktark.py"""
import os
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); ST = os.path.join(H, '..', 'stills')
rader = [l.split() for l in open(os.path.join(H, 'tider.txt')) if l.strip()]
UPP = {1: ('01', '12'), 2: ('13', '27'), 3: ('28', '49')}
fnt = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 30)
def fil(t):
    for c in (t, t.rstrip('0').rstrip('.'), f'{float(t):.1f}', f'{float(t):g}'):
        p = os.path.join(ST, c + '.jpg')
        if os.path.exists(p): return p
for n, (a, b) in UPP.items():
    v = [(i, t) for i, t in rader if a <= i <= b]
    W, Hh, K = 640, 360, 4
    ark = Image.new('RGB', (K * W, -(-len(v) // K) * Hh), '#222')
    for j, (i, t) in enumerate(v):
        p = fil(t)
        if not p: continue
        im = Image.open(p).convert('RGB').resize((W, Hh)); d = ImageDraw.Draw(im)
        d.rectangle([0, 0, 120, 42], fill='#000'); d.text((8, 4), f'{i}  {float(t):.1f}', font=fnt, fill='#FFF')
        ark.paste(im, ((j % K) * W, (j // K) * Hh))
    ark.save(os.path.join(H, f'kontaktark-uppslag-{n}.jpg'), quality=86); print('uppslag', n, len(v))
