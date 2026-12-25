#!/usr/bin/env python3
"""Rörelseprov för havets dockor: python3 riggtest.py riggtest.mp4   eller   --ark riggtest-ark.jpg. 0–7 krabban, 7–13 sköldpaddan, 13–19 bläckfisken, 19–25 delfinen."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
H = Path(__file__).resolve().parent; sys.path.insert(0, str(H.parents[1] / 'verktyg')); import djur_lager as DL
from djur_lager import mjuk, fonster, puls, blink
W, HH, MARK = 1280, 720, 610; D = {n: DL.Docka(H / 'dockor' / n, n) for n in ('krabba', 'skoldpadda', 'blackfisk', 'delfin')}
sin = lambda t, T, f=0: float(np.sin(2 * np.pi * (t / T + f)))
def satt(f, n, st, s, x, y, v=0):
    """dockan med riggens mitt på (x, y)"""
    DL.SKUGGA = [7, 3, 6, 0 if n == 'delfin' else .35]; im = D[n].rita(st); im = im.rotate(v, resample=Image.BICUBIC) if v else im; q = round(1024 * s); im = im.resize((q, q), Image.LANCZOS)
    lag = Image.new('RGBA', f.size); lag.paste(im, (round(x - q / 2), round(y - q / 2))); f.alpha_composite(lag)
def skugga(f, x, b, a=70):
    l = Image.new('RGBA', f.size, (120, 95, 55, 0)); ImageDraw.Draw(l).ellipse((x - b, MARK - 12, x + b, MARK + 12), (120, 95, 55, a)); f.alpha_composite(l.filter(ImageFilter.GaussianBlur(7)))
def krabba(f, t):
    st = {'bl': blink(t, .5, 4.6)}; nyp = max(puls(t, a, .42) for a in (1.3, 1.85, 2.4)); lyft = fonster(t, 1.0, 3.1, .35)          # lyfter klorna, nyper tre gånger
    st |= {'arm-v': -7 * lyft + 1.5 * sin(t, 2.6), 'arm-h': 7 * lyft - 1.5 * sin(t, 2.6), 'finger-v': 24 * nyp, 'finger-h': -24 * nyp}
    x = 560 + 190 * mjuk((t - 3.3) / 1.6) - 190 * mjuk((t - 5.1) / 1.6); ga = fonster(t, 3.3, 4.9, .25) + fonster(t, 5.1, 6.7, .25)
    for i in range(1, 5): u = sin(t, .55, .5 * (i % 2)); st[f'ben-v{i}'] = 9 * ga * u; st[f'ben-h{i}'] = 9 * ga * sin(t, .55, .5 * (i % 2) + .25)
    skugga(f, x, 150); satt(f, 'krabba', st, .5, x, 470 - 5 * ga * abs(sin(t, .55)), 1.2 * ga * sin(t, 1.1))
def skoldpadda(f, t):
    u = sin(t, 2.4); e = sin(t, 2.4, -.12); strack = fonster(t, 2.6, 4.4, .6)
    st = {'fena': -4 + 24 * u, 'fena-bort': -2 + 20 * e, 'bakfena': 9 * sin(t, 2.4, -.25), 'bakfena-bort': 8 * sin(t, 2.4, -.35), 'svans': 5 * sin(t, 1.2), 'huvud': 2 * sin(t, 2.4, .3), 'flytta': {'huvud': [-26 * strack, -8 * strack]}, 'bl': blink(t, 1.2, 4.9), 'gl': strack}
    satt(f, 'skoldpadda', st, .52, 860 - 75 * t, 330 - 9 * sin(t, 2.4, .2), 2 * sin(t, 2.4, .1))
def blackfisk(f, t):
    v = fonster(t, 1.6, 4.4, .45); st = {'bl': blink(t, .7, 5.0), 'gl': v}
    for i in range(1, 5): a = (5, 5, 4, 3)[i - 1]; st[f'arm-v{i}'] = a * sin(t, 3, -.13 * i); st[f'arm-h{i}'] = -a * sin(t, 3, -.13 * i + .08)
    st['arm-h1'] = st['arm-h1'] * (1 - v) + v * (-13 - 11 * sin(t - 1.6, .95)); satt(f, 'blackfisk', st, .52, 640, 370 - 10 * sin(t, 3), 1.2 * sin(t, 3, .2))
def delfin(f, t):
    u = sin(t, 1.5); x = 1560 - 310 * t; k = (t - 3) / 3; satt(f, 'delfin', {'stjart': -1 + 9 * u, 'fena': 9 * sin(t, 1.5, -.2), 'fena-bort': 8 * sin(t, 1.5, -.3), 'bl': blink(t, 2.4)}, .62, x, 340 - 70 * (1 - k * k) + 8 * sin(t, 1.5, .25), 9 * k + 1.6 * sin(t, 1.5, .1))
def bild(t):
    f = Image.new('RGBA', (W, HH), (146, 222, 226, 255)); ImageDraw.Draw(f).rectangle((0, 560, W, HH), fill=(246, 226, 178, 255))
    for a, b, g in ((0, 7, krabba), (7, 13, skoldpadda), (13, 19, blackfisk), (19, 25, delfin)):
        if a <= t < b: g(f, t - a)
    return f.convert('RGB')
if __name__ == '__main__': DL.spela(bild, 25)
