#!/usr/bin/env python3
"""Apans riggtest (avsnitt 107), 14 s: hänger still och tittar, poppar (3 s), gungar två svängar i lianen (4-10 s), nickar (11 s).
  bash verktyg/rendera-plats.sh python3 assets/rekvisita/apa-brun/riggtest.py ut.mp4      (--ark ark.jpg: 12 stillbilder)
theta(t), lage(t) och slapet är rörelsen som scenen ska använda."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
M = Path(__file__).resolve().parent; sys.path.insert(0, str(M.parents[2] / 'verktyg'))
import djur_lager
from djur_lager import mjuk, fonster

W, H, S = 1280, 720, 0.66          # S: riggens 1024 -> bild
HAND, LX, TOPP = (201, 250), 480, -260               # handen på lianen (rigg), lianens x och fäste i bild
theta = lambda t: 8 * fonster(t, 4, 10, 1.2) * np.sin((t - 4) * 2 * np.pi / 3)      # lianens vinkel, en sväng = 3 s
slap = lambda t, sen, k: k * (theta(t - sen) - theta(t))                              # delen kommer efter lianen


def lage(t):
    nick = np.sin(np.pi * min(1, max(0, (t - 11) / 1.1))) ** 2; titt = fonster(t, .5, 2.5, .6)
    blink = max(fonster(t, a, a + .22, .09) for a in (1.6, 4.2, 10.4, 12.9)); lugn = np.sin(t * 2 * np.pi / 2.8)
    return {'huvud': -5 * titt + 8 * nick + slap(t, .18, .5), 'arm': 2 * lugn + slap(t, .35, 1.4), 'ben': 1.2 * lugn + slap(t, .28, 1.1),
            'ben-bort': -1.2 * lugn + slap(t, .34, 1.1), 'svans': 3 * np.sin(t * 2 * np.pi / 2.4) + slap(t, .45, 1.6),
            'bl': 1 - blink, 'blick': -5 * titt, 'gl': max(fonster(t, 3, 10.4, .3), nick)}


def bild(t):
    im = D.rita(lage(t)).rotate(slap(t, .15, .5), center=HAND, resample=Image.BICUBIC)      # kroppen hänger efter, kring handen
    s = S * (1 + .08 * np.sin(np.pi * min(1, max(0, (t - 3) / .45)))); n = round(1024 * s); im = im.resize((n, n), Image.LANCZOS)
    lag = Image.new('RGBA', (W, H + 120)); d = ImageDraw.Draw(lag); d.rectangle([LX - 8, 0, LX + 8, H + 120], fill='#7FA653', outline='#55743A', width=3)
    lag.alpha_composite(im, (round(LX - HAND[0] * s), round(200 - HAND[1] * s)))
    f = Image.new('RGBA', (W, H), djur_lager.BOTTEN); f.alpha_composite(lag.rotate(theta(t), center=(LX, TOPP), resample=Image.BICUBIC).crop((0, 0, W, H)))
    return f.convert('RGB')


D = djur_lager.Docka(M, 'apa')
if __name__ == '__main__': djur_lager.spela(bild, 14)
