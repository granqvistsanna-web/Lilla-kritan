#!/usr/bin/env python3
"""Klipper Stockholms lager (127) ur Flows bottnar: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och stockholm.jpg.
Klippningen är havets (120, lager/klipp.py: ingen kant, färgen i kanten tas inifrån), som i 124. Marken (kajen, parkkullen, hällen, rampen) målas i rita.py."""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def lager(fil, tal, namn, hal=10 ** 9, kontur=6): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal); K.KONTUR = 9
@ark
def bakgrund():
    """himlen och vattnet. Läggs spegelvänd bredvid sig själv: de yttersta 5 % jämnas ut i sidled, som i 124"""
    J = np.asarray(Image.open(O / '01-bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'stockholm.jpg', quality=93)
    r = nd.gaussian_filter1d(J.mean(1), 2, axis=0); d = np.abs(np.diff(r, axis=0)).sum(1); y = int(d[h // 4:3 * h // 4].argmax()) + h // 4; print('stockholm.jpg', J.shape, 'horisont', y, '=', round(y / h * 923), 'av 923')
@ark
def husrad(): lager('02-husrad.jpeg', 24, ['husrad'])
@ark
def trad(): lager('03-trad.jpeg', 17, ['bjork', 'bjork-lutar', 'tall', 'gatlykta'], hal=240)
@ark
def klippor():
    lager('04-klippor.jpeg', 22, ['a', 'b', 'c', 'd', 'e'])
@ark
def kiosk(): lager('05-kiosk.jpeg', 17, ['kiosk', 'bulle-fat'])
@ark
def globen(): lager('06-globen.jpeg', 17, ['globen', 'ockrahus'])
@ark
def farja(): lager('07-farja.jpeg', 24, ['farja'], hal=900)
@ark
def oar(): lager('08-oar.jpeg', 17, ['o-stor', 'o-tallar', 'o-liten'])
@ark
def stadshuset(): lager('09-stadshuset.jpeg', 24, ['stadshuset'], hal=1200, kontur=5)
@ark
def fika(): lager('10-fika.jpeg', 17, ['bulle', 'smultron', 'hydda'], hal=900, kontur=5)
@ark
def gren(): lager('11-gren.jpeg', 17, ['gren', 'lov'], kontur=5)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
