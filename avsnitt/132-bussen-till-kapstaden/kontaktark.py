#!/usr/bin/env python3
"""Allt som är nytt i 132 på ett ark: python3 kontaktark.py -> kontaktark.jpg"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
A = Path(__file__).resolve().parent; L = A / 'lager'; W = Image.new('RGB', (2400, 2250), '#dfe6e8'); g = ImageDraw.Draw(W); f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 24)
def rad(y, h, saker, botten='#8fbfcf'):
    x = 20; b = (2400 - 20 * (len(saker) + 1)) // len(saker)
    for namn, fil in saker:
        g.rounded_rectangle([x, y, x + b, y + h], 18, fill=botten); im = Image.open(fil).convert('RGBA'); k = min((b - 24) / im.width, (h - 54) / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        W.paste(im, (x + (b - im.width) // 2, y + 10 + (h - 54 - im.height) // 2), im); g.text((x + 14, y + h - 36), namn, font=f, fill='#23333a'); x += b + 20
P = lambda n, fil: (n, L / f'{fil}.png')
rad(20, 480, [('Pärlhönan: vila, sprätter, pickar', A / 'dockor/parlhona/prov.jpg'), ('Klippgrävlingen: vila, sträcker sig, platt', A / 'dockor/klippgravling/prov.jpg')])
rad(520, 400, [('Bakgrunden', L / 'kapstaden.jpg'), P('Berget', 'berg'), P('Molnbanken', 'molnbank'), P('Molnduken', 'molnduk-1'), P('Molnduk 2', 'molnduk-2')])
rad(940, 380, [P('Hus 1', 'laga-1'), P('Huset med skorporna', 'laga-skorpor'), P('Hus 3', 'laga-3'), P('Husen med platta tak', 'platta-hus'), P('Höga huset (PIL)', 'hoga-hus')])
rad(1340, 420, [P('Fyren', 'fyr'), P('Båten', 'bat'), P('Dynen', 'dyn'), P('Låga dynen', 'dyn-lag'), P('Busken', 'buske'), P('Lilla busken', 'buske-liten'), P('Gräs 1', 'gras-1'), P('Gräs 2', 'gras-2')])
rad(1780, 440, [P('Stenhögen', 'stenhog'), P('Platta stenen', 'sittsten'), P('Rund sten', 'rund-sten'), P('Småstenar', 'smastenar'), ('Hopkurad', A / 'dockor/klippgravling/boll.png'), P('Skorpan', 'skorpan-fika'), P('Blomman', 'blomman-fika'), P('Varma stenen', 'stenen-fika')])
W.save(A / 'kontaktark.jpg', quality=88)
