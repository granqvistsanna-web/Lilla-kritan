#!/usr/bin/env python3
"""Stillbilder av de fyra stoppen i 107 med dockorna och lagren, för utsnitt och storlekar: python3 prov.py  ->  prov.jpg"""
import sys
from pathlib import Path
from PIL import Image, ImageDraw
M = Path(__file__).resolve().parent; R = M.parents[2]; sys.path.insert(0, str(R / 'verktyg'))
import djur_lager
SKALA = {'trad-gren': 3, 'trad-stort': 2, 'blad-platt': 2, 'planta': 2}          # samma som i klipp.py
W, H = 1920, 1080
BOTTEN = Image.open(M / 'djungeln.jpeg').convert('RGBA').resize((W, H), Image.LANCZOS)


def satt(f, im, x, y, s, spegla=False):
    """lagrets mitt nertill på (x, y)"""
    if isinstance(im, str): s /= SKALA.get(im, 1); im = Image.open(M / f'{im}.png')
    if spegla: im = im.transpose(Image.FLIP_LEFT_RIGHT)
    im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS); lag = Image.new('RGBA', f.size); lag.paste(im, (round(x - im.width / 2), round(y - im.height))); f.alpha_composite(lag)


def djur(f, mapp, namn, fast, plats, s, st={}):
    """riggens punkt fast hamnar på plats i bild"""
    im = djur_lager.Docka(R / 'assets/rekvisita' / mapp, namn).rita(st); n = round(1024 * s); lag = Image.new('RGBA', f.size)
    lag.paste(im.resize((n, n), Image.LANCZOS), (round(plats[0] - fast[0] * s), round(plats[1] - fast[1] * s))); f.alpha_composite(lag)


def grodan():
    f = BOTTEN.copy(); fl = Image.open(M / 'flod.png'); satt(f, fl.resize((round(fl.width * 1.95), fl.height), Image.LANCZOS), 960, 985, 1.15)          # ändarna utanför bild, annars ser den ut som en damm
    satt(f, 'planta', 1610, 1000, 1.3); satt(f, 'blad-platt', 880, 1060, 1.75); djur(f, 'groda-tradgroda', 'groda', (430, 900), (880, 712), .72, {'gl': 1}); return f


def apan():
    f = BOTTEN.copy(); satt(f, 'trad-stort', 1540, 985, 1.42); satt(f, 'planta', 330, 1010, 1.15); d = ImageDraw.Draw(f); d.rectangle([688, -9, 712, H], fill='#7FA653', outline='#55743A', width=4)
    djur(f, 'apa-brun', 'apa', (203, 184), (700, 220), .86, {'gl': 1}); return f


def sengangaren():
    f = BOTTEN.copy(); satt(f, 'planta', 260, 1030, 1.15); satt(f, 'trad-gren', 1150, 1122, 2.6); djur(f, 'sengangare', 'sengangare', (512, 292), (800, GREN), .9, {'arm-bort': 34, 'gl': 1}); return f


def papegojan():
    f = BOTTEN.copy(); satt(f, 'planta', 1650, 1030, 1.15); a = [k for k in djur_lager.Docka(R / 'assets/rekvisita/papegoja-rod', 'papegoja').R['delar'] if k != 'svans']
    k = dict(fast=(512, 602), plats=(1010, GREN + 150), s=.9); djur(f, 'papegoja-rod', 'papegoja', **k, st={'dolj': a}); satt(f, 'trad-gren', 770, 1272, 2.6, True); djur(f, 'papegoja-rod', 'papegoja', **k, st={'dolj': ['svans'], 'nabb-under': 18, 'huvud': -5}); return f


GREN = 400          # grenens mitt i bild, trad-gren i skala 2,6
if __name__ == '__main__':
    ark = Image.new('RGB', (W, H))
    for i, g in enumerate((grodan, apan, sengangaren, papegojan)): ark.paste(g().convert('RGB').resize((W // 2, H // 2), Image.LANCZOS), (i % 2 * W // 2, i // 2 * H // 2))
    ark.save(M / 'prov.jpg', quality=92)
