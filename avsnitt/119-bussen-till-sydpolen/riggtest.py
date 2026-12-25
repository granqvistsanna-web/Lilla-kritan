#!/usr/bin/env python3
"""Rörelseprov för Sydpolens dockor. bash verktyg/rendera-plats.sh python3 avsnitt/119-bussen-till-sydpolen/riggtest.py <djur> ut.mp4   (eller <djur> --ark ark.jpg [t …])
Rörelserna (t -> läge) är de som scenen ska använda."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
sys.path.insert(0, str(Path(__file__).parent)); namn = sys.argv.pop(1)
import rigg; from rigg import L
from djur_lager import mjuk, fonster, puls, blink
W, H = 1280, 720; D = rigg.docka(namn); sin = lambda t, p, f=0: np.sin(2 * np.pi * (t / p + f))


def satt(f, im, s, x, y, ank, vinkel=0, hojd=1., klipp=None):
    if vinkel: im = im.rotate(vinkel, center=ank, resample=Image.BICUBIC)
    im = im.resize((round(im.width * s), round(im.height * s * hojd)), Image.LANCZOS); lag = Image.new('RGBA', (W, H)); lag.paste(im, (round(x - ank[0] * s), round(y - ank[1] * s * hojd)))
    if klipp: lag.paste((0, 0, 0, 0), (0, klipp, W, H))
    f.alpha_composite(lag)


def skugga(f, x, y, b, st=.16):
    lag = Image.new('RGBA', (W, H)); ImageDraw.Draw(lag).ellipse([x - b, y - 9, x + b, y + 9], fill=(60, 80, 110, round(255 * st))); f.alpha_composite(lag)


def albatross(f, t):          # vingarna fälls ut uppåt och bakåt 1,6-3,0 s, hålls, fälls in 5-6,2 s, nick 7 s
    ut = mjuk((t - 1.6) / 1.4) * (1 - mjuk((t - 5) / 1.2)); oppen = ut > .02
    st = {'huvud': -5 * ut + 9 * puls(t, 6.9, .9), 'bl': blink(t, .9, 4, 6.5), 'vinge': 3 * puls(t, 1.2, .5)}
    if oppen: st |= {'dolj': ['vinge'], 'visa': ['vinge-ut', 'vinge-ut-bort'], 'langd': {'vinge-ut': .5 + .5 * ut, 'vinge-ut-bort': .45 + .55 * ut},
                     'vinge-ut': -14 + 50 * ut + 1.5 * ut * sin(t, 2), 'vinge-ut-bort': -14 + 66 * ut + 1.5 * ut * sin(t, 2, -.08)}
    skugga(f, 510, 636, 108); satt(f, D.rita(st), .56, 500, 640, (540, 1385), hojd=1 + .008 * sin(t, 2.8))


VATTEN = 560
def spackhuggare(f, t):       # rakt upp ur vattnet 0,5-2 s, tittar, blinkar, nickar 5,2 s, sjunker 6,3-7,8 s
    upp = mjuk((t - .5) / 1.5) * (1 - mjuk((t - 6.3) / 1.5)); st = {'huvud': -6 * fonster(t, 2.2, 4.8, .6) + 9 * puls(t, 5.2, .9), 'bl': blink(t, 2.6, 4.6), 'fena-1': 4 * sin(t, 2.4), 'fena-2': 4 * sin(t, 2.4, .1), 'ryggfena': 0}
    d = ImageDraw.Draw(f, 'RGBA'); d.rectangle([0, VATTEN - 60, W, H], fill=(96, 168, 200, 255))
    satt(f, D.rita(st), .72, 640, VATTEN + 60 + 560 * (1 - upp) + 5 * sin(t, 2.4), (540, 1000), klipp=VATTEN)
    if .02 < upp:
        for k in range(2): b = 150 + 45 * k + 8 * sin(t, 2, k / 2); d.arc([640 - b, VATTEN - 14 - 5 * k, 640 + b, VATTEN + 14 + 9 * k], 0, 180, fill=(235, 246, 250, 190 - 70 * k), width=5)


def pingvin(f, t):            # skuttar upp ur vattnet över iskanten 0,8-1,7 s, vaggar till, tittar ner 3-4,6 s, viftar, nickar
    u = np.clip((t - .8) / .9, 0, 1); luft = 0 < u < 1; x = 980 - 330 * u; y = 600 + 150 * (1 - u) - 4 * 230 * u * (1 - u)
    e = max(0, t - 1.7); vagg = 7 * np.exp(-2.2 * e) * np.sin(2 * np.pi * e / .8) * (e > 0); ihop = 1 - .06 * puls(t, 1.68, .3)
    vift = fonster(t, 5, 6.4, .3) * (.5 - .5 * np.cos(2 * np.pi * (t - 5) / .7)); flax = 1 if luft else 0
    st = {'huvud': 15 * fonster(t, 3, 4.6, .5) + 10 * puls(t, 6.9, .8) - .6 * vagg, 'vinge': 34 * vift + 30 * np.sin(np.pi * u) * flax, 'vinge-bort': -26 * vift - 24 * np.sin(np.pi * u) * flax,
          'svans': 5 * sin(t, .8) * fonster(t, 1.8, 2.8, .3), 'bl': blink(t, 2.4, 4.8, 7.6)}
    d = ImageDraw.Draw(f); d.rectangle([840, 640, W, H], fill='#60A8C8')
    im = D.rita(st); klar = t < .8
    if not klar: satt(f, im, .5, x, y, (540, 940), 10 * (1 - u) * flax + vagg, ihop * (1 + .009 * sin(t, 2.6)), klipp=None if u > .3 else 660)
    if u < .55: d.rectangle([0, 604, 840, H], fill='#EEF5F8')


def sjoelefant(f, t):         # hasar fram 0-1,6 s, lyfter huvudet och brölar 2,6-4 s, nosen dinglar efter, nickar 6 s, blundar sömnigt
    has = 90 * (1 - mjuk(t / .8)) + 70 * (1 - mjuk((t - .8) / .8)); drag = puls(t, 0, .8) + puls(t, .8, .8); brol = fonster(t, 2.6, 4, .3); lyft = fonster(t, 2.3, 4.3, .45)
    nos = 5 * drag + 7 * brol * sin(t, .34) + 12 * np.exp(-1.6 * max(0, t - 4)) * sin(t - 4, .75) * (t > 4) + 9 * puls(t, 6.1, .8)
    st = {'huvud': -7 * lyft + 6 * puls(t, 6, 1) - 3 * drag, 'gap': brol, 'nos': nos, 'fena': -8 * drag, 'fena-bort': 8 * drag, 'bakfena': 5 * sin(t, 2.4),
          'bl': min(blink(t, 1.9, 5.2), 1 - fonster(t, 7.3, 8.4, .3))}
    x = 620 + has; skugga(f, x, 640, 235); satt(f, D.rita(st), .74, x, 650, (512, 940), hojd=1 + .009 * sin(t, 3) - .02 * drag)


def bild(t):
    f = Image.new('RGBA', (W, H), (190, 220, 234, 255))
    if namn != 'spackhuggare': ImageDraw.Draw(f).rectangle([0, 560 if namn != 'pingvin' else 604, W if namn != 'pingvin' else 840, H], fill=(238, 245, 248, 255))
    globals()[namn](f, t); return f.convert('RGB')


if __name__ == '__main__': L.spela(bild, 8.5)
