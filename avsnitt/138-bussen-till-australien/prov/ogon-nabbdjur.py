#!/usr/bin/env python3
"""Näbbdjurets ögon (Sanna 30/12: "platypus might need 2 eyes"): ett öga och tre sätt med två. python3 prov/ogon-nabbdjur.py -> prov/ogon-nabbdjur.jpg"""
import importlib.util
from pathlib import Path
from PIL import Image, ImageDraw
sp = importlib.util.spec_from_file_location('A', Path(__file__).with_name('platser.py')); A = importlib.util.module_from_spec(sp); sp.loader.exec_module(A)
# x, y, rx, ry i förlagans 2400 px
V = {'1: one eye': [(640, 590, 38, 42)], '2: two eyes, far one smaller': [(700, 585, 38, 43), (530, 560, 27, 37)], '3: two eyes, wider apart': [(765, 610, 40, 45), (525, 565, 29, 40)], '4: two equal eyes': [(735, 585, 36, 41), (565, 570, 36, 41)]}
B = []
for t, ogon in V.items():
    p = Image.open(A.R / 'dockor/nabbdjur/original/forlaga-b.jpeg').convert('RGB').resize((4800, 3584)); d = ImageDraw.Draw(p)
    for x, y, a, b in ogon: x, y, a, b = (2 * v for v in (x, y, a, b)); d.ellipse([x - a, y - b, x + a, y + b], fill='#2B2523'); d.ellipse([x - .67 * a, y - .68 * b, x - .03 * a, y - .08 * b], fill='white')
    p = p.crop((160, 700, 4700, 3200)).resize((1000, 551), Image.LANCZOS); ImageDraw.Draw(p).text((14, 10), t, fill='#222', font_size=30); B.append(p)
U = Image.new('RGB', (2010, 1112), 'white'); [U.paste(p, (i % 2 * 1010, i // 2 * 561)) for i, p in enumerate(B)]; U.save(A.R / 'prov/ogon-nabbdjur.jpg', quality=93)
