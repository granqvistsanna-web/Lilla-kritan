#!/usr/bin/env python3
"""Allt som är nytt i 137 på ett ark: python3 kontaktark.py -> kontaktark.jpg"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
A = Path(__file__).resolve().parent; L = A / 'lager'; W = Image.new('RGB', (2400, 2250), '#dfe6e8'); g = ImageDraw.Draw(W); f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 24)
def rad(y, h, saker, botten='#8fbfcf'):
    x = 20; b = (2400 - 20 * (len(saker) + 1)) // len(saker)
    for namn, fil in saker:
        g.rounded_rectangle([x, y, x + b, y + h], 18, fill=botten); im = Image.open(fil).convert('RGBA'); k = min((b - 24) / im.width, (h - 54) / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        W.paste(im, (x + (b - im.width) // 2, y + 10 + (h - 54 - im.height) // 2), im); g.text((x + 14, y + h - 36), namn, font=f, fill='#23333a'); x += b + 20
P = lambda n, fil: (n, L / f'{fil}.png')
rad(20, 480, [('Doppingen: vila, tofsen upp, ungen sträcker sig', A / 'dockor/dopping/prov.jpg'), ('Uttern: vila, går, kana på magen', A / 'dockor/utter/prov.jpg')])
rad(520, 400, [('Bakgrunden', L / 'helsingfors.jpg'), P('Isbrytaren (introts ikon, stopp 4)', 'isbrytare'), P('Domkyrkan', 'kyrka'), P('Trappan', 'trappa')])
rad(940, 380, [P('Husraden', 'husrad'), P('Huset med pirogerna', 'litet-hus'), P('Utterns klippa', 'klippa'), P('Kullen', 'kulle'), P('Låg klippa', 'klipplag'), P('Stenar', 'stenar'), P('Remsan', 'remsa')])
rad(1340, 420, [P('Björk', 'bjork'), P('Björk 2', 'bjork-2'), P('Björkpar', 'bjork-par'), P('Vass', 'vass'), P('Vass 2', 'vass-2'), P('Tuva', 'tuva'), P('Bryggan', 'brygga'), P('Öarna', 'oarna')])
rad(1780, 440, [P('Pirogen (fikan)', 'pirogen-fika'), P('Björken (fikan)', 'bjorken-fika'), P('Bryggan (fikan)', 'bryggan-fika'), ('Uttern vilar', A / 'dockor/utter/rullad.png')])
W.save(A / 'kontaktark.jpg', quality=88)
