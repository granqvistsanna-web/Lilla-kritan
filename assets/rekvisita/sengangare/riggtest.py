#!/usr/bin/env python3
"""Sengångarens riggtest (107), 14 s: hänger still, poppar (3 s), släpper grenen och vinkar en enda gång, jättesakta (4,5-10 s), nickar (11,5 s).
  bash verktyg/rendera-plats.sh python3 assets/rekvisita/sengangare/riggtest.py ut.mp4      (--ark ark.jpg: 12 stillbilder)"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
M = Path(__file__).resolve().parent; sys.path.insert(0, str(M.parents[2] / 'verktyg'))
import djur_lager
from djur_lager import mjuk, fonster, puls, blink
D = djur_lager.Docka(M, 'sengangare')
GREN = Image.new('RGBA', (1024, 1024)); ImageDraw.Draw(GREN).rectangle([-9, 292 - 26, 1033, 292 + 26], fill='#8A6140', outline='#5E3F2A', width=5)


def lage(t):
    lugn = np.sin(t * 2 * np.pi / 3.4); upp = fonster(t, 4.5, 10.3, 1.5); vink = 12 * np.sin((t - 6) * 2 * np.pi / 3) * fonster(t, 6, 9, .5); nick = puls(t, 11.5, 1.5)
    return {'arm-bort': 34 * upp + vink, 'huvud': 1.2 * lugn - 5 * upp + 7 * nick, 'body': .5 * lugn,
            'bl': blink(t, 1.5, 4.1, 8.9, 13.1), 'blick': -4 * fonster(t, .6, 2.6, .7), 'gl': max(fonster(t, 3, 10.5, .4), nick)}


def bild(t):
    s = .78 * (1 + .08 * puls(t, 3, .45)); n = round(1024 * s); f = Image.new('RGBA', (1280, 720), djur_lager.BOTTEN)
    d = ImageDraw.Draw(f); y = 150; g = 26 * .78; d.rectangle([-9, y - g, 1289, y + g], fill='#8A6140', outline='#5E3F2A', width=3)      # grenen utanför riggens ruta
    im = D.rita(lage(t), GREN).resize((n, n), Image.LANCZOS); lag = Image.new('RGBA', (1280, 720)); lag.paste(im, (round(640 - 512 * s), round(y - 292 * s))); f.alpha_composite(lag)
    return f.convert('RGB')


if __name__ == '__main__': djur_lager.spela(bild, 14)
