#!/usr/bin/env python3
"""Allt som är nytt i 126 på ett ark: python3 kontaktark.py -> kontaktark.jpg"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
A = Path(__file__).resolve().parent; L = A / 'lager'; W = Image.new('RGB', (2400, 1980), '#dfe6e8'); g = ImageDraw.Draw(W); f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 24)
def rad(y, h, saker, botten='#b9cbd6'):
    x = 20; b = (2400 - 20 * (len(saker) + 1)) // len(saker)
    for namn, fil in saker:
        g.rounded_rectangle([x, y, x + b, y + h], 18, fill=botten); im = Image.open(fil).convert('RGBA'); k = min((b - 24) / im.width, (h - 54) / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        W.paste(im, (x + (b - im.width) // 2, y + 10 + (h - 54 - im.height) // 2), im); g.text((x + 14, y + h - 36), namn, font=f, fill='#33424a'); x += b + 20
rad(20, 420, [('Måsen: vila, går, blundar', A / 'dockor/mas/prov.jpg'), ('Svanen: vila, böjer halsen, blundar', A / 'dockor/svan/prov.jpg')])
rad(460, 330, [('Svanen vilar', L / 'svan-vilar.png'), ('Unge 1', L / 'unge-1.png'), ('Unge 2', L / 'unge-2.png'), ('Bakgrunden', L / 'kopenhamn.jpg'), ('Tegelhusen', L / 'tegelhus.png'), ('Bageriet', L / 'bageri.png')])
rad(810, 380, [('Cykeln', L / 'ladcykel.png'), ('Cykelstället (kod)', L / 'cykelstall.png'), ('Muren (kod)', L / 'tegelvagg.png'), ('Häcken', L / 'hack.png'), ('Gatlyktan', L / 'gatlykta.png'), ('Vassen', L / 'vass-hog.png'), ('Boet', L / 'bo.png'), ('Prästkragar', L / 'tuva-blom.png')])
rad(1210, 380, [('Brohalvan', L / 'broklaff.png'), ('Brotornet', L / 'brotorn.png'), ('Bommen', L / 'bom.png'), ('Segelbåten', L / 'segelbat.png'), ('Träbåten', L / 'traebat.png'), ('De färgade husen', L / 'fargade.png')])
rad(1610, 350, [('Wienerbrödet', L / 'wienerbrod.png'), ('Prästkragen', L / 'prastkrage.png'), ('Fatet', L / 'fat.png'), ('Masken (kod)', L / 'mask.png'), ('Pollaren (kod)', L / 'pollare.png'), ('Smulan (kod)', L / 'smula.png')])
W.save(A / 'kontaktark.jpg', quality=88)
