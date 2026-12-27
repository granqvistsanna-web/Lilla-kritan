#!/usr/bin/env python3
"""Allt som är nytt i 128 på ett ark: python3 kontaktark.py -> kontaktark.jpg"""
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
A = Path(__file__).resolve().parent; L = A / 'lager'; W = Image.new('RGB', (2400, 2000), '#dfe6e8'); g = ImageDraw.Draw(W); f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 24)
def rad(y, h, saker, botten='#b9cbd6'):
    x = 20; b = (2400 - 20 * (len(saker) + 1)) // len(saker)
    for namn, fil in saker:
        g.rounded_rectangle([x, y, x + b, y + h], 18, fill=botten); im = Image.open(fil).convert('RGBA'); k = min((b - 24) / im.width, (h - 54) / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS)
        W.paste(im, (x + (b - im.width) // 2, y + 10 + (h - 54 - im.height) // 2), im); g.text((x + 14, y + h - 36), namn, font=f, fill='#33424a'); x += b + 20
rad(20, 470, [('Sparven: vila, uppburrad, blundar', A / 'dockor/sparv/prov.jpg'), ('Vildsvinet: vila, går, blundar', A / 'dockor/vildsvin/prov.jpg')])
rad(510, 380, [('Bakgrunden', L / 'berlin.jpg'), ('Husraden', L / 'husrad.png'), ('Spårvagnen', L / 'sparvagn.png')])
rad(910, 440, [('Lind', L / 'lind.png'), ('Smal lind', L / 'lind-smal.png'), ('Häck', L / 'hack.png'), ('Gatlykta', L / 'gatlykta.png'), ('Boden', L / 'bod.png'), ('Munken på fatet', L / 'fat.png'), ('Ek', L / 'ek.png'), ('Buske', L / 'buske.png')])
rad(1370, 340, [('Stenbjörnen', L / 'stenbjorn.png'), ('Klippt häck', L / 'hack-hog.png'), ('Porten', L / 'port.png'), ('Hästarna', L / 'hastar.png'), ('Lövhög', L / 'lovhog.png'), ('Ekblad 1', L / 'ekblad-1.png'), ('Ekblad 2', L / 'ekblad-2.png'), ('Ekollon', L / 'ekollon.png')])
rad(1730, 250, [('Fika: munken', L / 'munk-fika.png'), ('Fika: lindbladet', L / 'lindblad-fika.png'), ('Fika: häcken', L / 'hack-fika.png'), ('Blad som faller', L / 'lindblad.png')])
W.save(A / 'kontaktark.jpg', quality=88)
