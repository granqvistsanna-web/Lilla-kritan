#!/usr/bin/env python3
"""Klipper Brasilias lager (131) ur Flows släta botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och brasilia.jpg.
Klippningen är havets (120, lager/klipp.py: ingen kant, färgen i kanten tas inifrån), som i 124 och 128."""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
VAL = {'bakgrund': 2}          # arkets valda variant, om det inte är v1
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def fil(n): return f'{n}-v{VAL.get(n, 1)}.jpeg'
def lager(n, namn, tal=20, kontur=6, hal=10 ** 9, **q): K.KONTUR = kontur; K.lager(fil(n), tal, namn, hal=hal, **q); K.KONTUR = 9
@ark
def bakgrund():
    """himlen, trädranden och den röda jorden. Jorden börjar på seriens horisont (.674). Bilden läggs spegelvänd bredvid sig själv, så de yttersta 5 % jämnas ut i sidled"""
    J = np.asarray(Image.open(O / fil('bakgrund')).convert('RGB')).astype(float); h, b = J.shape[:2]; rod = (J[..., 0] > J[..., 2] + 45).mean(1); y = int(np.nonzero(rod > .8)[0].min()); print('jorden börjar', round(y / h, 3))
    topp = max(0, -int(-(y - .674 * h) // .326)); nere = min(h, round(topp + (y - topp) / .674)); assert nere <= h, (nere, h); k = 1154 / (nere - topp)
    im = Image.fromarray(J.astype('uint8')).crop((0, topp, b, nere)); w = round((nere - topp) * 1640 / 923); im = im.crop(((b - w) // 2, 0, (b - w) // 2 + w, nere - topp)) if w <= b else im; J = np.asarray(im.resize((2050, 1154), Image.LANCZOS)).astype(float)
    b = J.shape[1]; x = np.arange(b); kk = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0)); w = np.clip(1 - np.minimum(x, b - 1 - x) / kk, 0, 1)[None, :, None] ** 1.5
    J = J * (1 - w) + (nd.gaussian_filter1d(J, kk * .5, axis=1, mode='reflect') + korn * .8) * w; Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'brasilia.jpg', quality=94); print('brasilia.jpg', J.shape)
@ark
def husrad(): lager('husrad', ['husrad'], 26, 7)
@ark
def trad(): lager('trad', ['mangotrad', 'gultrad', 'savtrad', 'buske'], 30, hal=300)
@ark
def tukantrad(): lager('tukantrad', ['tukantrad', 'lovruska', 'gren', 'mur'], 26, hal=300)
@ark
def fonster(): lager('fonster', ['fonster', 'korg'], 24, 6)
@ark
def katedral(): lager('katedral', ['katedral'], 22, 4, hal=700)
@ark
def bro(): lager('bro', ['y', 'bage', 'dack', 'moln-1', 'moln-2', 'moln-3'], 22, 4, hal=700)
@ark
def strand(): lager('strand', ['palm', 'gras-lag', 'palm-lag', 'vass', 'gras-hog', 'vasstra'], 28, 5, hal=300)
@ark
def fika(): lager('fika', ['ostbrod-fika', 'mango-fika', 'sjo-fika'], 22, 5)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
