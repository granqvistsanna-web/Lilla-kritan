#!/usr/bin/env python3
"""Klipper Kapstadens lager (132) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och kapstaden.jpg. Som 129/lager/klipp.py.
Bottnen är ljust rosa, blå eller grön där saken själv är ljus: K.lager (120/lager/klipp.py) mäter avståndet till bottnens färg."""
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
oppna = lambda n: Image.open(H / f'{n}.png').convert('RGBA')
@ark
def berg(): klipp('1-berg.jpeg', 20, ['berg'], 6)
@ark
def moln(): klipp('2-moln.jpeg', 20, ['molnbank', 'molnduk-2', 'molnduk-1'], 6)          # K.lager läser arket från vänster: den lilla duken kommer före den stora
@ark
def bakgrund():
    """himlen, havet och sanden ur Flow. De yttersta 5 % jämnas ut i sidled, eftersom bilden läggs spegelvänd bredvid sig själv"""
    J = np.asarray(Image.open(O / '3-bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    # horisonten och vattenlinjen flyttas till HORISONT och STRAND i matt.json (av 923): himlen sträcks och havet trycks ihop lite, var remsa för sig
    M = json.loads((H / 'matt.json').read_text()); rad = J.mean(1); hor = 1 + int(np.argmax(np.abs(np.diff(rad.sum(1)))[:round(.6 * h)])); vatten = next(y for y in range(hor + 40, h) if rad[y, 0] > 225 and rad[y:y + 60, 2].max() < rad[y, 2] + 1 and rad[y, 0] - rad[y, 2] > 18)
    print('horisont', round(hor / h * 923), 'vattenlinje', round(vatten / h * 923)); grans = [(0, hor, 0, round(M['HORISONT'] / 923 * h)), (hor, vatten, round(M['HORISONT'] / 923 * h), round(M['STRAND'] / 923 * h)), (vatten, h, round(M['STRAND'] / 923 * h), h)]; J = Image.fromarray(J.clip(0, 255).astype('uint8')); ut = Image.new('RGB', (b, h))
    for a0, a1, c0, c1 in grans: ut.paste(J.resize((b, c1 - c0), Image.LANCZOS, box=(0, a0, b, a1)), (0, c0))
    ut.save(H / 'kapstaden.jpg', quality=93); print('kapstaden.jpg', ut.size)
@ark
def laga(): klipp('4-laga-hus.jpeg', 16, ['laga-1', 'laga-skorpor', 'laga-3'], 6)
@ark
def buskar():
    klipp('5-buskar.jpeg', 20, ['buske', 'buske-liten', 'gras-1', 'gras-2'], 6, 400)
@ark
def fyr(): klipp('6-fyr.jpeg', 16, ['fyr', 'bat'], 6, 500)
@ark
def dyn(): klipp('7-dyn.jpeg', 18, ['dyn', 'dyn-lag'], 6)
@ark
def stenar(): klipp('8-stenar.jpeg', 18, ['stenhog', 'sittsten', 'rund-sten', 'smastenar'], 6)
@ark
def platta():
    """husraden, och samma hus stora och nära: de två högsta husen omväxlande, vägg i vägg"""
    klipp('9-platta-hus.jpeg', 16, ['platta-hus'], 6)
@ark
def fika(): klipp('10-fika.jpeg', 20, ['skorpan-fika', 'blomman-fika', 'blomman-knopp', 'stenen-platt', 'solen'], 5)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
