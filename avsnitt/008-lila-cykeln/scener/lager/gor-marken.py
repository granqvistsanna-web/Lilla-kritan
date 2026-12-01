#!/usr/bin/env python3
"""Discots klistermärken: sakerna beskurna till sin egen ruta, fjärilen hopsatt ur cut-slat. Kör: python3 gor-marken.py"""
import os
from PIL import Image
H = os.path.dirname(os.path.abspath(__file__)); A = H + '/../../../../assets/'
for n in ('tulpan-lila', 'boll-lila', 'hjalm-lila'):
    q = {'tulpan-lila': H + '/tulpan-slat.png', 'boll-lila': H + '/boll-slat.png'}.get(n, f'{A}rekvisita/{n}/cut/{n}.png'); im = Image.open(q).convert('RGBA'); im.crop(im.getbbox()).save(f'{H}/marke-{n}.png')
# fjärilen ur cut-slat (släta kanter, ljusare huvud) med jätteglatt ansikte ritat på samma mått som riggen
from PIL import ImageDraw
P = A + 'karaktarer/fjarilen-fia/premium/cut-slat/fia-'; im = Image.new('RGBA', (1024, 1024))
for n in ('wing-l', 'wing-r', 'body-ljus'): im.alpha_composite(Image.open(P + n + '.png').convert('RGBA'))
S = 4; f = Image.new('RGBA', (1024 * S, 1024 * S)); d = ImageDraw.Draw(f); B = lambda x, y, rx, ry: [(x - rx) * S, (y - ry) * S, (x + rx) * S, (y + ry) * S]
for x, y in ((436, 453), (587, 452)): d.ellipse(B(x, y, 24, 15), fill='#ec8f96')
for x, y in ((457, 411), (566, 410)): d.ellipse(B(x, y, 16, 22), fill='#2a1d1a'); d.ellipse(B(x - 5, y - 9, 5.5, 5.5), fill='#fff')
d.arc(B(514, 440, 25, 22), 20, 160, fill='#2a1d1a', width=5 * S)
im.alpha_composite(f.resize((1024, 1024), Image.LANCZOS)); im = im.crop(im.getbbox()); im.save(f'{H}/marke-fjaril.png'); print(im.size)
