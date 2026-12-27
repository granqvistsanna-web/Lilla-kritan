#!/usr/bin/env python3
"""Klipper Tokyos lager (129) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png, tokyo.jpg och matt.json.
Klippningen är havets (120, lager/klipp.py: ingen kant, färgen i kanten tas inifrån), som i 124. Bottnen är vit, eller ljust grön, rosa eller blå där saken själv är ljus: K.lager mäter avståndet till bottnens färg."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def klipp(fil, tal, namn, kontur=6, hal=10 ** 9): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal); K.KONTUR = 9
@ark
def bakgrund():
    """himlen och trädremsan ur Flow, marken en enda platt grå gata (som 124). De yttersta 5 % jämnas ut i sidled, eftersom bilden läggs spegelvänd bredvid sig själv"""
    J = np.asarray(Image.open(O / '3-bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    y0 = round(h * .674); u = np.linspace(0, 1, h - y0)[:, None, None]; rng = np.random.default_rng(29); brus = nd.gaussian_filter(rng.standard_normal((h - y0, b)), 1.3); brus = (brus / brus.std())[..., None]
    J[y0:] = np.array([221, 220, 217.]) * (1 - u) + np.array([199, 200, 203.]) * u + brus * 1.5; J[y0 - 3:y0 + 4] = nd.gaussian_filter1d(J[y0 - 3:y0 + 4], 1.2, axis=0)
    Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'tokyo.jpg', quality=93); print('tokyo.jpg', J.shape)
@ark
def trad(): klipp('1-trad.jpeg', 24, ['korsbarstrad', 'korsbarstrad-litet'], hal=900)
@ark
def kvist(): klipp('2-kvist.jpeg', 24, ['y', 'kvist-allt'], 5, 700); delar('2-kvist.jpeg', 24, ['kron-1', 'kron-2', 'kron-3', 'matta'], .55)
def delar(fil, tal, namn, fran):
    """sakerna på arkets nedre del (från `fran` av höjden), vänster till höger"""
    J = Image.open(O / fil).convert('RGB'); J.crop((0, round(fran * J.height), *J.size)).save(O / '_del.png'); klipp('_del.png', tal, namn, 4); (O / '_del.png').unlink()
@ark
def husrad(): klipp('4-husrad.jpeg', 24, ['husrad'], 7)
@ark
def park(): klipp('5-park.jpeg', 17, ['buske', 'buskar', 'gatlykta', 'mur'], 6, 240)
@ark
def damm(): klipp('6-damm.jpeg', 17, ['bro', 'tall', 'blad', 'blad-3', 'stenar'], 6, 300)
@ark
def tag(): klipp('7-tag.jpeg', 20, ['y', 'tag-nos', 'tag-vagn'], 6)
@ark
def perrong(): klipp('8-perrong.jpeg', 20, ['y', 'perrongtak', 'perrong', 'banvall'], 6, 900)
@ark
def fonster(): klipp('9-fonster.jpeg', 20, ['fonster', 'risfat'], 6)
@ark
def gren(): klipp('10-gren.jpeg', 22, ['gren'], 5, 700)
@ark
def lyktor(): klipp('11-lyktor.jpeg', 26, ['rod-lykta', 'rod-lykta-oval'], 6)
@ark
def fika(): klipp('12-fika.jpeg', 22, ['risboll', 'tall-fika', 'bro-fika'], 5, 700)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
