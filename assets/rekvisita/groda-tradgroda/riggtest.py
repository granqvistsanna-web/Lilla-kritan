#!/usr/bin/env python3
"""Grodans riggtest (107), 14 s: sitter still, poppar (3 s), tar sats och hoppar i en hög båge till nästa blad (5-6,2 s), nickar (8 s).
  bash verktyg/rendera-plats.sh python3 assets/rekvisita/groda-tradgroda/riggtest.py ut.mp4      (--ark ark.jpg: 12 stillbilder)"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
M = Path(__file__).resolve().parent; sys.path.insert(0, str(M.parents[2] / 'verktyg'))
import djur_lager
from djur_lager import mjuk, fonster, puls, blink
D = djur_lager.Docka(M, 'groda')
A, L, S, MARK, FOT, P = 5.0, 1.2, .56, 610, 900, 200          # hoppets start och längd (s), skala, bladens yta i bild, fötterna i riggen, luft runt riggen när den lutar


def lage(t):
    u = min(1, max(0, (t - A) / L)); luft = np.sin(np.pi * u); lugn = np.sin(t * 2 * np.pi / 2.8); nick = puls(t, 8, 1.1)
    st = {'huvud': 1.2 * lugn - 7 * luft + 9 * nick, 'arm': -52 * luft, 'arm-bort': -44 * luft, 'ben-ut': 10 * (2 * u - 1), 'ben-ut-bort': 14 * (2 * u - 1),
          'bl': blink(t, 1.5, 4.0, 7.2, 10.5, 12.9), 'gl': max(fonster(t, 3, 7.6, .3), nick)}
    if .1 < u < .86: st |= {'dolj': ['ben', 'ben-bort'], 'visa': ['ben-ut', 'ben-ut-bort']}
    return st


def bild(t):
    u = min(1, max(0, (t - A) / L)); x = 890 - 500 * u; y = MARK - 4 * 235 * u * (1 - u)
    luta = -20 * np.cos(np.pi * u) * np.sin(np.pi * u) ** .5 if 0 < u < 1 else 0          # nosen upp i starten, ner i landningen
    tryck = .13 * puls(t, A - .45, .55) + .14 * puls(t, A + L - .06, .45); s = S * (1 + .08 * puls(t, 3, .45))
    stor = Image.new('RGBA', (1024 + 2 * P, 1024 + 2 * P)); stor.paste(D.rita(lage(t)), (P, P)); im = stor.rotate(luta, center=(470 + P, 700 + P), resample=Image.BICUBIC)
    w, h = round(stor.width * s * (1 + tryck * .5)), round(stor.width * s * (1 - tryck)); im = im.resize((w, h), Image.LANCZOS)
    f = Image.new('RGBA', (1280, 720), djur_lager.BOTTEN); d = ImageDraw.Draw(f)
    for bx, tid in ((890, A), (390, A + L)):          # bladen gungar när grodan lämnar och landar
        g = 12 * np.exp(-3 * max(0, t - tid)) * np.sin(9 * max(0, t - tid)); d.ellipse([bx - 225, MARK - 34 + g, bx + 225, MARK + 40 + g], fill='#4F9A4A', outline='#336B35', width=4)
        if abs(x - bx) < 1: y += g
    lag = Image.new('RGBA', (1280, 720)); lag.paste(im, (round(x - (400 + P) * w / stor.width), round(y - (FOT + P) * h / stor.width))); f.alpha_composite(lag)
    return f.convert('RGB')


if __name__ == '__main__': djur_lager.spela(bild, 14)
