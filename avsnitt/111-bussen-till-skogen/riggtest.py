#!/usr/bin/env python3
"""Riggtest för skogens djur (avsnitt 111): älgen och haren i samma bild 0-15 s, ugglan 15-21 s, ekorren 21-28 s, igelkotten 28-36 s.
  bash verktyg/rendera-plats.sh python3 avsnitt/111-bussen-till-skogen/riggtest.py ut.mp4      (--ark ark.jpg [t …]: stillbilder)
Rörelserna (alg, hare, uggla, ekorre, igelkott: t -> läge) är de som scenen ska använda."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
ROT = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(ROT / 'verktyg'))
import djur_lager
from djur_lager import mjuk, fonster, puls, blink
W, H, MARK = 1280, 720, 590
RK = ROT / 'assets/rekvisita'; docka = lambda m, n: djur_lager.Docka(RK / m, n)
ALG, HARE, UGGLA, EKORRE = docka('alg-fyra', 'alg'), docka('hare-skog', 'hare'), docka('uggla-parl', 'uggla'), docka('ekorre-skog', 'ekorre')
IGEL = docka('igelkott-boll', 'igelkott')
KOTTE = Image.open(RK / 'kotte/cut/kotte-v2-premium.png').convert('RGBA').resize((52, 66), Image.LANCZOS)
sin = lambda t, p, f=0: np.sin(2 * np.pi * (t / p + f))


def satt(f, im, s, x, fot, vinkel=0, ank=(512, 980), hojd=1.):
    """riggbilden i skala s, med riggens punkt ank på (x, fot); hojd: andning och ihoptryckning kring fötterna"""
    if vinkel: im = im.rotate(vinkel, center=ank, resample=Image.BICUBIC)
    im = im.resize((round(1024 * s), round(1024 * s * hojd)), Image.LANCZOS)
    x0, y0 = round(x - ank[0] * s), round(fot - ank[1] * s * hojd); lag = Image.new('RGBA', (W, H)); lag.paste(im, (x0, y0)); f.alpha_composite(lag)


def skugga(f, x, y, b, st=.2):
    lag = Image.new('RGBA', (W, H)); ImageDraw.Draw(lag).ellipse([x - b, y - 9, x + b, y + 9], fill=(60, 80, 40, round(255 * st))); f.alpha_composite(lag)


# ---- älgen: går in från höger 0-4 s (ett steg = 1 s), skakar på huvudet 5-7,4 s, tittar ner på haren, nickar 13 s
STEG, GANG = 86, 4.          # px/s, samma som foten sveper på marken
def alg(t):
    g = 1 - mjuk((t - GANG + .5) / .5); fas = t / 2; sv = lambda f: 13 * g * sin(fas, 1, f)
    skak = 6 * fonster(t, 5, 7.4, .35) * sin(t - 5, .8); ner = 5 * fonster(t, 9.6, 12.8, .5); nick = 7 * puls(t, 13, .9)
    x = 760 + STEG * max(0, GANG - .25 - t)
    return {'ben-2': sv(0), 'ben-3': sv(0), 'ben-1': sv(.5), 'ben-4': sv(.5), 'huvud': skak + ner + nick + 1.2 * g * sin(t, 1), 'svans': 5 * sin(t, 1.6),
            'ora': 7 * puls(t, 4.4, .5) + 5 * puls(t, 9.5, .5), 'bl': blink(t, 2.2, 7.8, 11.8), 'blick': -4 * fonster(t, 9.6, 12.8, .4)}, x, 1 + .008 * sin(t, 2.8)


# ---- haren: tre mjuka hopp in från höger framför älgen 7,8-10,2 s, skakar på huvudet 10,9-12,8 s, öronen efter
H0, HL, HN = 7.8, .8, 3
def hare(t):
    u = min(HN, max(0, (t - H0) / HL)); k = int(min(u, HN - 1)); v = u - k; luft = np.clip((v - .18) / .64, 0, 1)
    y = 62 * 4 * luft * (1 - luft); x = 832 - 130 * (k + mjuk(luft)); st = np.sin(np.pi * luft) if 0 < luft < 1 else 0
    hop = lambda s: (lambda q: np.sin(np.pi * np.clip(((q - int(min(q, HN - 1))) - .18) / .64, 0, 1)))(min(HN, max(0, (t - s - H0) / HL)))
    ihop = 1 - .06 * (puls(v, 0, .2) + puls(v, .8, .2)) * (0 < u < HN); skak = lambda s: 8 * fonster(t - s, 10.9, 12.8, .3) * sin(t - s - 10.9, .7)
    return {'ben-4': 38 * st, 'ben-3': 34 * st, 'ben-2': -34 * st, 'ben-1': -30 * st, 'huvud': skak(0) + 7 * puls(t, 13.1, .9) - 5 * st,
            'ora': -14 * hop(.1) + .8 * (skak(0) - skak(.12)) + 5 * puls(t, 14.2, .4), 'ora-bort': -11 * hop(.13) + .8 * (skak(0) - skak(.16)),
            'svans': 6 * sin(t, .9) * fonster(t, 10.3, 11, .2), 'bl': blink(t, 10.5, 12.9)}, x, y, -7 * st * np.cos(np.pi * luft) if st else 0, ihop


# ---- ugglan: blinkar långsamt med båda ögonen två gånger, lägger huvudet på sned, rättar till vingen
def uggla(t):
    lang = lambda a: fonster(t, a, a + 1.1, .4)
    return {'bl': 1 - max(lang(.8), lang(3)), 'huvud': 9 * fonster(t, 4.2, 5.7, .5) - 2 * lang(.8), 'vinge': -6 * puls(t, 2.2, .7), 'svans': 3 * sin(t, 2.6)}, 1 + .01 * sin(t, 3)


# ---- ekorren: håller kotten, tittar ner, släpper den 2,4 s, "oj" (öronen upp), svansen svänger
SLAPP = 2.4
def ekorre(t):
    ner = fonster(t, 1.4, 5, .5); slapp = mjuk((t - SLAPP + .15) / .3)
    return {'huvud': 8 * ner - 4 * puls(t, SLAPP + .3, .7), 'arm': -10 + 16 * slapp, 'arm-bort': 8 - 14 * slapp, 'svans': 4 * sin(t, 2.4),
            'ora': 9 * puls(t, SLAPP + .15, .5), 'ora-bort': 7 * puls(t, SLAPP + .2, .5), 'bl': blink(t, .8, 5.4)}, 1 + .01 * sin(t, 2.6)


# ---- igelkotten: ligger och tittar, drar in huvudet och blir en boll 1,3-2,1 s, gungar lite, nosen kikar fram 3,6 s, hela ansiktet 4,6 s, öppnar sig 6,2 s
HOGER = 1005
UTE, INNE = (30, 14), (262, -30)                     # ansiktets läge när det passar mot hela bilden, och helt gömt bakom taggarna
def igelkott(t):
    # ansiktet är 0,43 inne när bilderna byts (1,24 och 6,24 s): då ligger nosen på samma ställe i båda
    inn = .43 + .57 * mjuk((t - 1.24) / .6) - .52 * mjuk((t - 3.6) / .6) - .48 * mjuk((t - 4.6) / .5) + .43 * mjuk((t - 5.96) / .28); hel = 1 - np.clip((t - 1.1) / .28, 0, 1) + np.clip((t - 6.1) / .28, 0, 1)
    st = {'flytta': {'ansikte': [UTE[0] + (INNE[0] - UTE[0]) * inn, UTE[1] + (INNE[1] - UTE[1]) * max(0, (inn - .43) / .57)]}, 'bl': blink(t, .5, 5.2, 7.1)}
    hop = 1 - .05 * puls(t, 1.75, .5) - .03 * puls(t, 6.1, .4) + .01 * sin(t, 2.8)
    return st, hel, 4 * sin(t - 2.1, .9) * fonster(t, 2.1, 3.5, .25) * (1 - .5 * mjuk((t - 2.1) / 1.4)), hop


def bredd(im, k):          # drar ihop eller ut bilden i sidled, med högerkanten kvar
    return im if k == 1 else im.transform(im.size, Image.AFFINE, (1 / k, 0, HOGER * (1 - 1 / k), 0, 1, 0), resample=Image.BICUBIC)


def igel_bild(st, hel):
    byt = float(hel >= .5); boll = bredd(IGEL.rita(st), 1 + .13 * mjuk(hel)) if byt < 1 else None          # bollen och den öppna möts i samma bredd, sedan ett rakt byte
    if byt <= 0: return boll
    h = IGEL.B['hel'].copy(); x, y = UTE; lag = Image.new('RGBA', h.size); IGEL.ansikte(lag, st); h.alpha_composite(lag.transform(lag.size, Image.AFFINE, (1, 0, -x, 0, 1, -y), resample=Image.BICUBIC)); h = bredd(h, 1 - .11 * (1 - mjuk(hel)))
    return h


def bild(t):
    f = Image.new('RGBA', (W, H), (190, 224, 236, 255)); ImageDraw.Draw(f).rectangle([0, MARK - 95, W, H], fill=(160, 188, 122, 255))
    if t < 15:
        st, x, an = alg(t); skugga(f, x, MARK, 230); satt(f, ALG.rita(st), .58, x, MARK + 4, 0, (512, 968), an)
        if t > H0 - .1:
            st, x, y, v, ih = hare(t); skugga(f, x, MARK + 52, 62 - .3 * y); satt(f, HARE.rita(st), .235, x, MARK + 58 - y, v, (500, 965), ih)
    elif t < 21:
        st, an = uggla(t - 15); ImageDraw.Draw(f).rectangle([-10, 521, W + 10, 553], fill='#8A6140', outline='#5E3F2A', width=3)
        satt(f, UGGLA.rita(st), .62, 640, 620, hojd=an)
    elif t < 28:
        q = t - 21; st, an = ekorre(q); skugga(f, 650, MARK, 190); satt(f, EKORRE.rita(st), .6, 640, MARK + 6, 0, (512, 928), an)
        fall = max(0, q - SLAPP); y = 400 + 620 * fall * fall; mark = MARK - 24; studs = 0
        if y > mark:       # två små studsar framför fötterna
            t0 = np.sqrt((mark - 400) / 620); r = fall - t0
            for h, l in ((34, .42), (12, .26)):
                if r < l: studs = 4 * h * (r / l) * (1 - r / l); break
                r -= l
            y = mark - studs
        k = KOTTE.rotate(-70 * mjuk(fall / 1.1), expand=True, resample=Image.BICUBIC); f.alpha_composite(k, (round(440 - 95 * mjuk(fall / 1.1) - k.width / 2), round(y - k.height / 2)))
    else:
        st, hel, v, an = igelkott(t - 28); skugga(f, 625, MARK, 205); satt(f, igel_bild(st, hel), .6, 640, MARK + 6, v, (690, 890), an)
    return f.convert('RGB')


T = 36
if __name__ == '__main__': djur_lager.spela(bild, T)
