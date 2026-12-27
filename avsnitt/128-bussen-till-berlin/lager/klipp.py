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
def bakgrund():
    """Flows mark börjar lite högre än seriens horisont (.674): nederkanten klipps, så att ingen brun rand blir kvar"""
    im = Image.open(O / '1-bakgrund-v1.jpeg').convert('RGB'); y = 1008; k = 768 / im.height          # där marken börjar
    im = im.resize((round(im.width * k), 768), Image.LANCZOS).crop((0, 0, round(im.width * k), round((y * k - 8 - 3) / .674) + 16)); im.save(O / '1-bakgrund.jpeg', quality=97); P.bakgrund(); (H / 'paris.jpg').rename(H / 'berlin.jpg')
@ark
def husrad(): lager('2-husrad.jpeg', ['husrad'], 26, 7)
@ark
def trad(): lager('3-trad.jpeg', ['lind', 'lind-smal', 'hack', 'gatlykta'], 33, hal=300)
@ark
def bod():
    lager('4-bod.jpeg', ['bod', 'fat'], 20, 5, hal=600); im = Image.open(H / 'bod.png'); im = im.crop((0, 0, im.width, im.height - 17)); im.crop(im.getchannel('A').point(lambda v: 255 * (v > 40)).getbbox()).save(H / 'bod.png', optimize=True)          # Flows marklinje under boden bort
@ark
def sparvagn():
    """rutorna är nästan lika blå som botten: bygeln klipps med hål, vagnen utan"""
    lager('5-sparvagn.jpeg', ['sparvagn'], 20, 5, hal=600); oppen = Image.open(H / 'sparvagn.png').copy(); lager('5-sparvagn.jpeg', ['sparvagn'], 20, 5); hel = Image.open(H / 'sparvagn.png').copy(); assert hel.size == oppen.size
    y = round(hel.height * .27); hel.paste(oppen.crop((0, 0, hel.width, y)), (0, 0)); hel.save(H / 'sparvagn.png', optimize=True)
@ark
def park(): lager('6-park.jpeg', ['ek', 'lovhog', 'buske', 'ekblad-1', 'ekblad-2', 'ekollon'], 22, 5, hal=300)
@ark
def bjorn():
    """björnen ur variant 2, häcken ur variant 1 (rakt framifrån)"""
    lager('7-hack.jpeg', ['bort', 'hack-hog'], 20, 5); (H / 'bort.png').unlink(); h = (H / 'hack-hog.png').read_bytes(); lager('7-bjorn.jpeg', ['stenbjorn', 'hack-hog'], 20, 5); (H / 'hack-hog.png').write_bytes(h)
    im = Image.open(H / 'stenbjorn.png'); r = (np.asarray(im)[..., 3] > 128).sum(1); im.crop((0, 0, im.width, int(np.nonzero(r > .5 * im.width)[0].max()) + 1)).save(H / 'stenbjorn.png', optimize=True)          # en krittuss under sockeln bort
@ark
def port():
    """porten (öppen mellan pelarna), hästarna och vagnen ur rosa botten, och porten med hästarna på toppen i en bild"""
    lager('8-port.jpeg', ['port-tom'], 24, 5, hal=900)
    if not (O / '9-hastar.jpeg').exists(): return
    lager('9-hastar.jpeg', ['hastar'], 24, 4, hal=260)
    J = np.asarray(Image.open(H / 'hastar.png')).copy(); r, g = J[..., 0].astype(int), J[..., 1].astype(int); rosa = (np.arange(len(J))[:, None] < .92 * len(J)) & nd.binary_dilation((r > g + 6) & (r > 205), iterations=2) & (r > g - 4); J[..., 3] = np.where(rosa, 0, J[..., 3]); Image.fromarray(J).save(H / 'hastar.png', optimize=True)          # botten som syns mellan hjulens ekrar
    p, h = (Image.open(H / f'{n}.png') for n in ('port-tom', 'hastar')); w = round(p.width * HAST_B); h = h.resize((w, round(h.height * w / h.width)), Image.LANCZOS); y = h.height - 4
    ut = Image.new('RGBA', (p.width, p.height + y)); ut.alpha_composite(h, ((p.width - w) // 2, 0)); ut.alpha_composite(p, (0, y)); ut.save(H / 'port.png', optimize=True); print('port', ut.size, 'takkanten börjar', round(y / ut.height, 3))
@ark
# fikans saker (munken, lindbladet, häcken): rita.py
HAST_B = .285          # hästgruppens bredd av portens
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
