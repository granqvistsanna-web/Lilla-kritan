#!/usr/bin/env python3
"""Grisen, kon och fåret till outrot ur assets/rekvisita/gissa-siluett/ med ansiktet ur siluett.json (samma ritning som bild() i
../fframes/src/lib.rs), var och en i en 1024-ruta som gissa-outro.js vill ha. Skriver <sak>.png här och skriver ut topp och botten."""
import json
from pathlib import Path
from PIL import Image, ImageColor, ImageDraw
HAR = Path(__file__).resolve().parent; REK = HAR.parents[4] / 'assets/rekvisita'
alla = json.load(open(REK / 'gissa-siluett/siluett.json')); Q = 4
for sak in ('gris', 'ko', 'far'):
    s = alla[sak]; bild = Image.open(REK / s['hel']).convert('RGBA')
    lager = Image.new('RGBA', (bild.width * Q, bild.height * Q)); d = ImageDraw.Draw(lager)
    def rund(x, y, r, farg): d.ellipse([(x - r) * Q, (y - r) * Q, (x + r) * Q, (y + r) * Q], fill=farg)
    for x, y, r in s.get('kinder', []): rund(x, y, r, (*ImageColor.getrgb(s.get('kind_farg') or '#EFA3A8'), 191))
    for x, y, rx, ry in s.get('nasa', []): d.ellipse([(x - rx) * Q, (y - ry) * Q, (x + rx) * Q, (y + ry) * Q], fill=s.get('nas_farg', '#6B3A2E'))   # näsborrarna
    for x, y, r in s['ogon']: rund(x, y, r, '#2B2523'); rund(x + r * .3, y - r * .35, r * .32, '#fff')
    if s.get('mun'):
        x, y, b = s['mun']
        for i in range(201):   # munnens båge som täta prickar: runda ändar
            u = i / 200; rund(x - b / 2 + b * u, y + 2 * u * (1 - u) * b * .42, b * .065, '#2B1D1D')
    bild.alpha_composite(lager.resize(bild.size, Image.LANCZOS)); bild = bild.crop(bild.getchannel('A').getbbox())
    k = min(900 / bild.width, 772 / bild.height); bild = bild.resize((round(bild.width * k), round(bild.height * k)), Image.LANCZOS)
    ut = Image.new('RGBA', (1024, 1024)); y0 = (1024 - bild.height) // 2; ut.paste(bild, ((1024 - bild.width) // 2, y0))
    ut.save(HAR / f'{sak}.png'); print(f'{sak}: topp {y0}, botten {y0 + bild.height}, bredd {bild.width}')
