#!/usr/bin/env python3
"""Klipper Berlins lager (128) ur Flows släta botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och berlin.jpg.
Klippningen är havets (120, lager/klipp.py: ingen kant, färgen i kanten tas inifrån) och bakgrunden Paris (124: gatstenen ritas i kod), som i 124."""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
def modul(namn, f): sp = importlib.util.spec_from_file_location(namn, H.parents[1] / f); m = importlib.util.module_from_spec(sp); sp.loader.exec_module(m); m.H, m.O = H, O; return m
K = modul('K', '120-bussen-till-havet/lager/klipp.py'); P = modul('P', '124-bussen-till-paris/lager/klipp.py')
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def lager(fil, namn, tal=17, kontur=6, hal=10 ** 9, **q): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal, **q); K.KONTUR = 9
@ark
def bakgrund(): P.bakgrund(); (H / 'paris.jpg').rename(H / 'berlin.jpg')
@ark
def husrad(): lager('2-husrad.jpeg', ['husrad'], 26, 7)
@ark
def trad(): lager('3-trad.jpeg', ['lind', 'lind-smal', 'hack', 'gatlykta'], hal=240)
@ark
def bod(): lager('4-bod.jpeg', ['bod', 'fat'], 20, 5)
@ark
def sparvagn(): lager('5-sparvagn.jpeg', ['sparvagn'], 20, 5, hal=600)
@ark
def park(): lager('6-park.jpeg', ['ek', 'buske', 'lovhog', 'ekblad-1', 'ekblad-2', 'ekollon'], hal=240)
@ark
def bjorn(): lager('7-bjorn.jpeg', ['stenbjorn', 'hack-hog'], 20, 5)
@ark
def port():
    """porten (öppen mellan pelarna), hästarna och vagnen ur rosa botten, och porten med hästarna på toppen i en bild"""
    lager('8-port.jpeg', ['port-tom'], 24, 5, hal=900); lager('9-hastar.jpeg', ['hastar'], 24, 4, hal=260)
    p, h = (Image.open(H / f'{n}.png') for n in ('port-tom', 'hastar')); w = round(p.width * HAST_B); h = h.resize((w, round(h.height * w / h.width)), Image.LANCZOS); y = h.height - 4
    ut = Image.new('RGBA', (p.width, p.height + y)); ut.alpha_composite(h, ((p.width - w) // 2, 0)); ut.alpha_composite(p, (0, y)); ut.save(H / 'port.png', optimize=True); print('port', ut.size, 'takkanten börjar', round(y / ut.height, 3))
@ark
def fika(): lager('10-fika.jpeg', ['munk', 'lindblad-rakt', 'hack-fika'], 22, 5)
HAST_B = .36          # hästgruppens bredd av portens
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
