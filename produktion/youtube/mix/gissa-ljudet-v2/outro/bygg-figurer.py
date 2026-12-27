#!/usr/bin/env python3
"""Grisen, kon och fåret till outrot ur assets/rekvisita/gissa-siluett/ med ansiktet ur siluett.json och ../fframes/ansikten.json (samma ritning som bild() i
../fframes/src/lib.rs), var och en i en 1024-ruta som gissa-outro.js vill ha. Skriver <sak>.png här och skriver ut topp och botten."""
import json, math
from pathlib import Path
from PIL import Image, ImageColor, ImageDraw
HAR = Path(__file__).resolve().parent; REK = HAR.parents[4] / 'assets/rekvisita'
alla = json.load(open(REK / 'gissa-siluett/siluett.json')); Q = 4
egna = json.load(open(HAR.parent / 'fframes/ansikten.json'))
for sak in ('gris', 'ko', 'far'):
    s = {**alla[sak], **egna[sak]}; bild = Image.open(REK / s['hel']).convert('RGBA')
    lager = Image.new('RGBA', (bild.width * Q, bild.height * Q)); d = ImageDraw.Draw(lager)
    def rund(x, y, r, farg): d.ellipse([(x - r) * Q, (y - r) * Q, (x + r) * Q, (y + r) * Q], fill=farg)
    for x, y, r in s.get('kinder', []): rund(x, y, r, (*ImageColor.getrgb(s.get('kind_farg') or '#EFA3A8'), 191))
    for x, y, rx, ry, *v in s.get('nasa', []):   # näsborrarna, lutade som i lib.rs
        v = math.radians(v[0] if v else 0); vinklar = [i * math.pi / 40 for i in range(80)]
        d.polygon([((x + rx * math.cos(a) * math.cos(v) - ry * math.sin(a) * math.sin(v)) * Q, (y + rx * math.cos(a) * math.sin(v) + ry * math.sin(a) * math.cos(v)) * Q) for a in vinklar], fill=s.get('nas_farg', '#6B3A2E'))
    for x, y, r in s['ogon']: rund(x, y, r, '#2B2523'); rund(x + r * .3, y - r * .35, r * .32, '#fff')
    if s.get('mun'):
        x, y, b, *v = s['mun']; v = math.radians(v[0] if v else 0)
        for i in range(201):   # munnens båge som täta prickar: runda ändar
            u = i / 200; mx, my = b * (u - .5), 2 * u * (1 - u) * b * .42
            rund(x + mx * math.cos(v) - my * math.sin(v), y + mx * math.sin(v) + my * math.cos(v), b * .065, '#2B1D1D')
    bild.alpha_composite(lager.resize(bild.size, Image.LANCZOS)); bild = bild.crop(bild.getchannel('A').getbbox())
    k = min(900 / bild.width, 772 / bild.height); bild = bild.resize((round(bild.width * k), round(bild.height * k)), Image.LANCZOS)
    ut = Image.new('RGBA', (1024, 1024)); y0 = (1024 - bild.height) // 2; ut.paste(bild, ((1024 - bild.width) // 2, y0))
    ut.save(HAR / f'{sak}.png'); print(f'{sak}: topp {y0}, botten {y0 + bild.height}, bredd {bild.width}')
