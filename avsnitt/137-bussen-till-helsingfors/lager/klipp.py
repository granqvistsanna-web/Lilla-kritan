#!/usr/bin/env python3
"""Klipper Helsingfors lager (137) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och helsingfors.jpg. Som 132/lager/klipp.py: K.lager (120/lager/klipp.py) mäter avståndet till bottnens färg."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def klipp(fil, tal, namn, kontur=6, hal=10 ** 9, **q): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal, **q); K.KONTUR = 9
oppna = lambda n: Image.open(H / f'{n}.png').convert('RGBA')
@ark
def bakgrund():
    """himlen och havet. De yttersta 5 % jämnas ut i sidled, eftersom bilden läggs spegelvänd bredvid sig själv, och horisonten flyttas till HORISONT i matt.json (av 923)"""
    J = np.asarray(Image.open(O / 'bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    rad = nd.gaussian_filter1d(J.mean(1), 2, axis=0); a, c = round(.45 * h), round(.85 * h); hor = a + 1 + int(np.argmax(np.abs(np.diff(rad[a:c], axis=0)).sum(1))); ny = round(json.loads((H / 'matt.json').read_text())['HORISONT'] / 923 * h); print('horisont', round(hor / h * 923))
    J = Image.fromarray(J.clip(0, 255).astype('uint8')); ut = Image.new('RGB', (b, h))
    for a0, a1, c0, c1 in ((0, hor, 0, ny), (hor, h, ny, h)): ut.paste(J.resize((b, c1 - c0), Image.LANCZOS, box=(0, a0, b, a1)), (0, c0))
    ut.save(H / 'helsingfors.jpg', quality=93); print('helsingfors.jpg', ut.size)
@ark
def husrad(): klipp('husrad.jpeg', 16, ['husrad'])
@ark
def hus(): klipp('litet-hus.jpeg', 16, ['litet-hus'])
@ark
def kyrka(): klipp('kyrka.jpeg', 14, ['kyrka'])
@ark
def trappa(): klipp('trappa.jpeg', 16, ['y', 'trappa', 'stjarnkupol'])
@ark
def isbrytare(): klipp('isbrytare.jpeg', 16, ['isbrytare'])
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
