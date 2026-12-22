#!/usr/bin/env python3
"""Hjältebilden till miniatyren (1280×720, utan text): ugglan nära, och kons kritsiluett på ett pappersark att gissa på.
Bilderna ur assets/rekvisita/gissa-siluett/, ansiktet ur siluett.json (som ../outro/bygg-figurer.py).
  python3 hjalte.py            # skriver miniatyr-utan-text.png"""
import json
from pathlib import Path
from PIL import Image, ImageColor, ImageDraw, ImageFilter
HAR = Path(__file__).resolve().parent; REK = HAR.parents[4] / 'assets/rekvisita'
ALLA = json.load(open(REK / 'gissa-siluett/siluett.json')); Q = 3

def figur(sak):
    s = ALLA[sak]; bild = Image.open(REK / s['hel']).convert('RGBA')
    lager = Image.new('RGBA', (bild.width * Q, bild.height * Q)); d = ImageDraw.Draw(lager)
    def rund(x, y, r, farg): d.ellipse([(x - r) * Q, (y - r) * Q, (x + r) * Q, (y + r) * Q], fill=farg)
    for x, y, r in s.get('kinder', []): rund(x, y, r, (*ImageColor.getrgb(s.get('kind_farg') or '#EFA3A8'), 191))
    for x, y, r in s.get('ogon', []): rund(x, y, r, '#2B2523'); rund(x + r * .3, y - r * .35, r * .32, '#fff')
    if s.get('mun'):
        x, y, b = s['mun']
        for i in range(201):
            u = i / 200; rund(x - b / 2 + b * u, y + 2 * u * (1 - u) * b * .42, b * .065, '#2B1D1D')
    bild.alpha_composite(lager.resize(bild.size, Image.LANCZOS)); return bild.crop(bild.getchannel('A').getbbox())

def siluett(sak):
    b = Image.open(REK / ALLA[sak]['siluett']).convert('RGBA'); return b.crop(b.getchannel('A').getbbox())

def kritkorn(farg, ljus, styrka=9):
    """en jämn färg med svagt papperskorn"""
    b = Image.new('RGB', (1280, 720), farg)
    b.paste(Image.new('RGB', b.size, ljus), mask=Image.effect_noise(b.size, styrka).point(lambda v: max(0, v - 128) * 3)); return b.convert('RGBA')

def lagg(ut, b, h, x, y, vrid=0):
    """b med höjden h, mitten x och nederkanten y, med en mjuk skugga"""
    k = h / b.height
    if vrid: b = b.rotate(vrid, Image.BICUBIC, expand=True)   # vrids stort, sedan ner: slät kant
    b = b.resize((round(b.width * k), round(b.height * k)), Image.LANCZOS)
    p = (round(x - b.width / 2), y - b.height)
    a = Image.new('L', ut.size); a.paste(b.getchannel('A'), (p[0] + 5, p[1] + 9))
    ut.paste((60, 45, 35), mask=a.filter(ImageFilter.GaussianBlur(9)).point(lambda v: v * 75 // 255))
    lag = Image.new('RGBA', ut.size); lag.paste(b, p); ut.alpha_composite(lag)

if __name__ == '__main__':
    ut = kritkorn('#8FD0EE', '#B4E0F4')
    ang = Image.new('L', ut.size); ImageDraw.Draw(ang).ellipse((-300, 560, 1700, 1500), fill=255)
    ut.paste(kritkorn('#7DBB5C', '#97CC78'), mask=ang)
    lagg(ut, figur('uggla'), 610, 935, 700)
    ark = Image.new('RGBA', (840, 660)); ImageDraw.Draw(ark).rounded_rectangle((0, 0, 839, 659), 26, fill='#FFFFFF')
    inre = kritkorn('#FBF7EE', '#F3EBD9').crop((0, 0, 812, 632)); m = Image.new('L', inre.size); ImageDraw.Draw(m).rounded_rectangle((0, 0, 811, 631), 16, fill=255); ark.paste(inre, (14, 14), m)
    ko = siluett('ko'); ko = ko.resize((720, round(ko.height * 720 / ko.width)), Image.LANCZOS); ark.alpha_composite(ko, (60, (660 - ko.height) // 2))
    lagg(ut, ark, 245, 652, 704, 5)
    ut.convert('RGB').save(HAR / 'miniatyr-utan-text.png')
