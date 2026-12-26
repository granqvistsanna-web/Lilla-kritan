#!/usr/bin/env python3
"""Allt som är nytt i 124 på ett ark: python3 kontaktark.py -> kontaktark.jpg"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
A = Path(__file__).resolve().parent; L = A / 'lager'; W = Image.new('RGB', (2400, 1980), '#dfe6e8'); g = ImageDraw.Draw(W); f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 24)
def rad(y, h, saker, botten='#b9cbd6'):
    x = 20; b = (2400 - 20 * (len(saker) + 1)) // len(saker)
    for namn, fil in saker:
        g.rounded_rectangle([x, y, x + b, y + h], 18, fill=botten); im = Image.open(fil).convert('RGBA'); k = min((b - 24) / im.width, (h - 54) / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        W.paste(im, (x + (b - im.width) // 2, y + 10 + (h - 54 - im.height) // 2), im); g.text((x + 14, y + h - 36), namn, font=f, fill='#33424a'); x += b + 20
rad(20, 470, [('Duvan: vila, går, blundar', A / 'dockor/duva/prov.jpg'), ('Katten: vila, går, blundar', A / 'dockor/katt/prov.jpg')])
rad(510, 380, [('Bakgrunden', L / 'paris.jpg'), ('Husraden', L / 'husrad.png'), ('Fönstret', L / 'fonster.png'), ('Blomlådan', L / 'blomlada.png')])
rad(910, 480, [('Kafébordet', L / 'kafebord.png'), ('Stol 1', L / 'stol-1.png'), ('Stol 2', L / 'stol-2.png'), ('Kastanjeträd', L / 'kastanjetrad.png'), ('Parkträd', L / 'parktrad.png'), ('Häck', L / 'hack.png'), ('Gatlykta', L / 'gatlykta.png'), ('Tornet', L / 'torn.png')])
rad(1410, 270, [('Karusellens tak', L / 'karusell-tak.png'), ('Mittpelare', L / 'karusell-pelare.png'), ('Golv', L / 'karusell-golv.png')] + [(f'Trähäst {i}', L / f'hast-{i}.png') for i in (1, 2, 3)])
rad(1700, 260, [('Croissanten', L / 'croissant.png'), ('Kastanjen', L / 'kastanj.png'), ('Skalet', L / 'kastanj-oppen.png'), ('Nöten', L / 'kastanj-not.png'), ('Sovande katten', L / 'katt-sover.png'), ('Muren (kod)', L / 'mur.png'), ('Molnet (kod)', L / 'moln.png'), ('Väggen (kod)', L / 'vagg.png')])
W.save(A / 'kontaktark.jpg', quality=88)
