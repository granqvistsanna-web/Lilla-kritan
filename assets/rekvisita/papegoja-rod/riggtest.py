#!/usr/bin/env python3
"""Papegojans riggtest (107), 14 s: sitter still, poppar (3 s), lägger huvudet på sned och lyssnar (4,3 s), tutar en gång (6 s) och två gånger (8,6 och 9,2 s), nickar (11 s).
  bash verktyg/rendera-plats.sh python3 assets/rekvisita/papegoja-rod/riggtest.py ut.mp4      (--ark ark.jpg: 12 stillbilder)"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
M = Path(__file__).resolve().parent; sys.path.insert(0, str(M.parents[2] / 'verktyg'))
import djur_lager
from djur_lager import mjuk, fonster, puls, blink
D = djur_lager.Docka(M, 'papegoja')
GREN = Image.new('RGBA', (1024, 1024)); ImageDraw.Draw(GREN).rectangle([-9, 602 - 26, 1033, 602 + 26], fill='#8A6140', outline='#5E3F2A', width=5)


TUT = ((6, .55), (8.6, .45), (9.2, .45))


def lage(t):
    lugn = np.sin(t * 2 * np.pi / 2.8); lyss = fonster(t, 4.3, 5.9, .5) + fonster(t, 7, 8.5, .5); tut = max(puls(t, a, l) for a, l in TUT); nick = puls(t, 11, 1.1)
    return {'huvud': 1.2 * lugn + 11 * lyss - 6 * tut + 9 * nick, 'nabb-under': 25 * tut, 'vinge': .8 * lugn + 5 * tut, 'svans': 2.5 * np.sin(t * 2 * np.pi / 2.4) - 4 * tut,
            'bl': blink(t, 1.5, 4.0, 10.2, 12.9), 'blick': -4 * lyss}


def bild(t):
    s = .68 * (1 + .08 * puls(t, 3, .45)); n = round(1024 * s); f = Image.new('RGBA', (1280, 720), djur_lager.BOTTEN)
    d = ImageDraw.Draw(f); y = 415; g = 26 * .68; d.rectangle([-9, y - g, 1289, y + g], fill='#8A6140', outline='#5E3F2A', width=3)      # grenen utanför riggens ruta
    im = D.rita(lage(t), GREN).resize((n, n), Image.LANCZOS); lag = Image.new('RGBA', (1280, 720)); lag.paste(im, (round(640 - 512 * s), round(y - 602 * s))); f.alpha_composite(lag)
    return f.convert('RGB')


if __name__ == '__main__': djur_lager.spela(bild, 14)
