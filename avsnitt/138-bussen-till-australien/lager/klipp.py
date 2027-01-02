#!/usr/bin/env python3
"""Klipper Australiens lager (138) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och skog.jpg, hamn.jpg, rod.jpg. Klippningen är 134:s. Bottnen i gluggarna tas bort med botten(): 141:s rosa() äter de bleka stammarna.
Namnen i varje klipp() står i den ordning sakernas mitt ligger från vänster i arket."""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('L141', H.parents[1] / '141-bussen-till-polen/lager/klipp.py'); P = importlib.util.module_from_spec(sp); sp.loader.exec_module(P); M = P.M
P.H = M.H = M.K.H = H; P.O = M.O = M.K.O = O; klipp, sidor = M.klipp, M.sidor; ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def botten(farg, *namn):
    """bottnens rosa eller blå mellan grenar och strån: gluggar blir genomskinliga, små prickar får färgen bredvid"""
    for n in namn:
        a = np.asarray(Image.open(H / f'{n}.png').convert('RGBA')).astype(float); r, g, b = (a[..., i] for i in range(3)); inne = a[..., 3] > 0
        m = inne & ((r > g + 26) & (b > g - 12) & (r > 190) if farg == 'rosa' else (b > r + 14) & (b > 165)); lab, k = nd.label(m); st = np.r_[0, nd.sum(m, lab, range(1, k + 1))]; glugg = nd.binary_dilation(st[lab] > 60, iterations=2)
        bort = nd.binary_dilation(m, iterations=2); _, (y, x) = nd.distance_transform_edt(bort | (a[..., 3] < 200), return_indices=True); v = a[..., :3].copy(); a[bort, :3] = v[y, x][bort]; a[..., 3] *= 1 - np.clip(nd.gaussian_filter(glugg.astype(float), .9) * 1.3, 0, 1)
        Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H / f'{n}.png', optimize=True); print(n, farg, 'px', int(m.sum()))
@ark
def platta():
    for i, n in ((1, 'skog'), (2, 'hamn'), (3, 'rod'), (14, 'rosa-sjo')): sidor(f'{i}-{n}.jpeg').save(H / f'{n}.jpg', quality=93)
@ark
def trad(): klipp('4-trad.jpeg', 16, ['eukalyptus-1', 'eukalyptus-2', 'gras-remsa', 'buske', 'eukalyptus-fjarran'], 3, 120); botten('rosa', 'eukalyptus-1', 'eukalyptus-2', 'gras-remsa', 'eukalyptus-fjarran')
@ark
def stam(): klipp('5-stam.jpeg', 16, ['stam', 'gren', 'blad'], 3, 120); botten('rosa', 'gren')
@ark
def husrad(): klipp('6-husrad.jpeg', 14, ['husrad'], 5, 10 ** 9)
@ark
def kiosk(): klipp('7-kiosk.jpeg', 20, ['kiosk'], 5, 10 ** 9)
@ark
def sjo():
    """den rosa sjön (ersätter Operahuset, Sanna 30/12): vattenremsan, saltstranden och hela sjön med vit kant, till introt. Sakerna ligger under varandra, så de delas i höjdled"""
    a = np.asarray(Image.open(O / '15-sjo-lager.jpeg').convert('RGB')).astype(float); bg = np.median(np.r_[a[:30].reshape(-1, 3), a[-30:].reshape(-1, 3)], 0); lab, _ = nd.label(nd.gaussian_filter(np.linalg.norm(a - bg, axis=2), .8) > 17); st = np.bincount(lab.ravel()); st[0] = 0
    lab2, k = nd.label(nd.binary_closing(np.isin(lab, np.flatnonzero(st > 400)), iterations=3)); rutor = sorted(nd.find_objects(lab2), key=lambda s: -(s[0].stop - s[0].start) * (s[1].stop - s[1].start))[:3]
    for n, i in zip(('sjo-remsa', 'saltstrand', 'sjo-hel'), sorted(rutor, key=lambda s: s[0].start)):
        m = nd.binary_fill_holes(np.isin(lab, np.flatnonzero(st > 400))[i]); al = 255 * np.clip(nd.gaussian_filter(nd.binary_erosion(m, iterations=2).astype(float), 1), 0, 1); Image.fromarray(np.dstack([a[i], al]).astype(np.uint8)).save(H / f'{n}.png', optimize=True); print(n, m.shape[::-1])
@ark
def back(): klipp('9-back.jpeg', 18, ['vass', 'back', 'strand', 'stenar'], 3, 120); botten('rosa', 'vass')
@ark
def gras(): klipp('10-torrt-gras.jpeg', 20, ['torr-buske', 'gras-hogt', 'gras-gul-remsa', 'roda-stenar', 'gras-lagt'], 3, 120); botten('blå', 'gras-hogt', 'gras-lagt', 'gras-gul-remsa')
@ark
def kaka(): klipp('11-kokoskaka.jpeg', 34, ['kaka-fat', 'kaka-hog', 'kaka-hel'], 4, 10 ** 9)
@ark
def blomma(): klipp('12-gul-blomma.jpeg', 20, ['blomma', 'blomsterbuske'], 3, 120); botten('blå', 'blomma', 'blomsterbuske')
@ark
def hal(): klipp('13-hal.jpeg', 18, ['hal'], 4, 400)
@ark
def bumerang(): klipp('16-bumerang.jpeg', 20, ['bumerang'], 4, 10 ** 9)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
