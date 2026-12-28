#!/usr/bin/env python3
"""Allt som är nytt i 135 på ett ark: python3 kontaktark.py -> kontaktark.jpg"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
A = Path(__file__).resolve().parent; L = A / 'lager'; W = Image.new('RGB', (2400, 2250), '#dfe6e8'); g = ImageDraw.Draw(W); f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 24)
def rad(y, h, saker, botten='#8fbfcf'):
    x = 20; b = (2400 - 20 * (len(saker) + 1)) // len(saker)
    for namn, fil in saker:
        g.rounded_rectangle([x, y, x + b, y + h], 18, fill=botten); im = Image.open(fil).convert('RGBA'); k = min((b - 24) / im.width, (h - 54) / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        W.paste(im, (x + (b - im.width) // 2, y + 10 + (h - 54 - im.height) // 2), im); g.text((x + 14, y + h - 36), namn, font=f, fill='#23333a'); x += b + 20
P = lambda n, fil: (n, L / f'{fil}.png')
rad(20, 480, [('Svalan: sitter, flyger, trycker lera', A / 'dockor/svala/prov.jpg'), ('Hägern: vaken och blundar', A / 'dockor/hager/prov-ark.jpg'), ('Hägerns hugg (ögat ritas i filmen)', A / 'dockor/hager/hugg.jpg')])
rad(520, 400, [('Bakgrunden', L / 'rom.jpg'), P('Colosseum', 'colosseum'), P('Fontänen', 'fontan'), P('Bron', 'bron')])
rad(940, 380, [P('Hus 1', 'hus-1'), P('Glasshuset', 'vagg-glass'), P('Hus 3', 'hus-3'), P('Höga huset (PIL)', 'hoga-vagg'), P('Väggen med taket', 'vagg-tak')])
rad(1340, 420, [P('Boet', 'vagg-bo'), P('Träd 1', 'trad-1'), P('Träd 2', 'trad-2'), P('Cypressen', 'trad-cypress'), P('Apelsinträdet', 'trad-apelsin'), P('Krukan', 'trad-kruka'), P('Muren', 'vagg-mur')])
rad(1780, 440, [P('Vassen', 'vass'), P('Fisken', 'fisk'), P('Grenen', 'gren'), P('Glassen', 'glassen-fika'), P('Apelsinen', 'apelsinen-fika'), P('Taket med boet', 'taket-fika')])
W.save(A / 'kontaktark.jpg', quality=88)
