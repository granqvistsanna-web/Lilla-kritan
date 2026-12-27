#!/usr/bin/env python3
"""Allt som är nytt i 131 på ett ark: python3 kontaktark.py -> kontaktark.jpg"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
A = Path(__file__).resolve().parent; L = A / 'lager'; W = Image.new('RGB', (2400, 2010), '#dfe6e8'); g = ImageDraw.Draw(W); f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 24)
def rad(y, h, saker, botten='#b9cbd6'):
    x = 20; b = (2400 - 20 * (len(saker) + 1)) // len(saker)
    for namn, fil in saker:
        g.rounded_rectangle([x, y, x + b, y + h], 18, fill=botten); im = Image.open(fil).convert('RGBA'); k = min((b - 24) / im.width, (h - 54) / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        W.paste(im, (x + (b - im.width) // 2, y + 10 + (h - 54 - im.height) // 2), im); g.text((x + 14, y + h - 36), namn, font=f, fill='#33424a'); x += b + 20
rad(20, 480, [('Tukanen: vila, gapar, blundar', A / 'dockor/tukan/prov.jpg'), ('Kapybaran: vila, nosen ner, blundar', A / 'dockor/kapybara/prov.jpg')])
rad(520, 400, [('Bakgrunden', L / 'brasilia.jpg'), ('Katedralen', L / 'katedral.png'), ('Bågen', L / 'bage.png'), ('Brobanan', L / 'dack.png'), ('Husraden', L / 'husrad.png')])
rad(940, 420, [('Mangoträd', L / 'mangotrad.png'), ('Gult träd', L / 'gultrad.png'), ('Lågt träd', L / 'savtrad.png'), ('Buske', L / 'buske.png'), ('Tukanens träd', L / 'tukantrad.png'), ('Lövruska', L / 'lovruska.png'), ('Gren', L / 'gren.png'), ('Mur', L / 'mur.png')])
rad(1380, 340, [('Palm', L / 'palm.png'), ('Låg palm', L / 'palm-lag.png'), ('Högt gräs', L / 'gras-hog.png'), ('Lågt gräs', L / 'gras-lag.png'), ('Vass', L / 'vass.png'), ('Vasstrå', L / 'vasstra.png'), ('Fönstret', L / 'fonster.png'), ('Korgen', L / 'korg.png')])
rad(1740, 250, [('Fågeln', A / 'dockor/fagel/fagel.png'), ('Fika: ostbrödet', L / 'ostbrod-fika.png'), ('Fika: mangon', L / 'mango-fika.png'), ('Fika: sjön', L / 'sjo-fika.png'), ('Moln', L / 'moln-1.png'), ('Moln', L / 'moln-2.png'), ('Moln', L / 'moln-3.png')])
W.save(A / 'kontaktark.jpg', quality=88)
