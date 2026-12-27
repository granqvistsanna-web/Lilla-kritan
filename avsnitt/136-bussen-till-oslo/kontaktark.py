#!/usr/bin/env python3
"""Allt som är nytt i 136 på ett ark: python3 kontaktark.py -> kontaktark.jpg"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
A = Path(__file__).resolve().parent; L = A / 'lager'; W = Image.new('RGB', (2400, 2250), '#dfe6e8'); g = ImageDraw.Draw(W); f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 24)
def rad(y, h, saker, botten='#6f9fb8'):
    x = 20; b = (2400 - 20 * (len(saker) + 1)) // len(saker)
    for namn, fil in saker:
        g.rounded_rectangle([x, y, x + b, y + h], 18, fill=botten); im = Image.open(fil).convert('RGBA'); k = min((b - 24) / im.width, (h - 54) / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        W.paste(im, (x + (b - im.width) // 2, y + 10 + (h - 54 - im.height) // 2), im); g.text((x + 14, y + h - 36), namn, font=f, fill='#23333a'); x += b + 20
P = lambda n, fil: (n, L / f'{fil}.png')
rad(20, 480, [('Domherren: vila, burrar upp sig, tittar ner', A / 'dockor/domherre/prov.jpg'), ('Rådjuret: vila, krafsar, äter', A / 'dockor/radjur/prov.jpg')])
rad(520, 400, [('Bakgrunden', L / 'oslo.jpg'), P('Hoppbacken', 'backe'), P('Skrovet', 'skrov'), P('Seglet', 'segel'), P('Klippan', 'klippa')])
rad(940, 380, [P('Rött hus', 'hus-rott'), P('Gult hus med våfflor', 'hus-gult'), P('Vitt hus', 'hus-vitt'), P('Stora granen', 'gran-stor'), P('Gran 2', 'gran-2'), P('Gran 3', 'gran-3'), P('Skogen', 'skog')])
rad(1340, 420, [P('Grenen', 'gren'), P('Granriset', 'granris'), P('Höga drivan', 'driva-hog'), P('Låga drivan', 'driva-lag'), P('Bladen', 'blad'), P('Busken', 'buske'), P('Staketet', 'staket')])
rad(1780, 440, [P('Våfflan', 'vafflan-fika'), P('Granen', 'granen-fika'), P('Fågelbordet', 'fagelbordet-fika'), P('Fatet till slutet', 'fat-vafflor')])
W.save(A / 'kontaktark.jpg', quality=88)
