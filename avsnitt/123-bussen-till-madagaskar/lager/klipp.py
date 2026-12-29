#!/usr/bin/env python3
"""Klipper Madagaskars lager (123) ur Flows vita botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och madagaskar.jpg.
Klippningen är havets (120, lager/klipp.py: ingen kant, färgen i kanten tas inifrån). original/: 1-bakgrund, 2-baobab, 3-saker, 4-gren, 5-lagun, 6-fikagren, och från 29/12 7–13 (se nedan)."""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
def ruta(fil, ut, x0=0., y0=0., x1=1., y1=1.):
    """en del av ett ark som eget ark, så att raderna kan sorteras var för sig"""
    im = Image.open(O / fil).convert('RGB'); w, h = im.size; im.crop((round(x0 * w), round(y0 * h), round(x1 * w), round(y1 * h))).save(O / ut, quality=96)
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
@ark
def baobab(): K.lager('2-baobab.jpeg', 34, ['baobab-1', 'baobab-2'], hal=60)
@ark
def saker():
    ruta('3-saker.jpeg', '3a.jpeg', y1=.55); K.KONTUR = 3; K.lager('3a.jpeg', 30, ['gras-1', 'gras-2', 'vass'], hal=150); K.KONTUR = 9          # de smala stjälkarna tål inte den breda krympningen
    ruta('3-saker.jpeg', '3b.jpeg', y0=.55); K.lager('3b.jpeg', 34, ['tuva', 'sten', 'buske'])
@ark
def gren(): K.lager('10-trad.jpeg', 34, ['gren'], hal=4000)          # 29/12: lågt träd med en tjock, rak gren (Sanna: "place kameloint better on gren"). Förr 4-gren.jpeg: en smal gren vars stam stod under fönstret
@ark
def lagun(): ruta('5-lagun.jpeg', '5a.jpeg', y1=.5); K.lager('5a.jpeg', 34, ['lagun']); ruta('5-fjarran.jpeg', '5b.jpeg', y0=.5, y1=.888); K.KONTUR = 4; K.lager('5b.jpeg', 30, ['fjarran-1', 'fjarran-2'], hal=40, ihop=110); K.KONTUR = 9          # strecket under träden klipps bort
@ark
def fikagren(): K.lager('6-fikagren.jpeg', 34, ['fikagren'])
# ---- 29/12: nya fikasaker (Sanna: stenen tråkig, träd har vi haft), nytt träd åt kameleonten och rikare landskap. original/: 7-vanilj, 8-bat, 9-kakao, 10-trad, 11-bakgrund, 12-vaxter, 13-fjarran ----
@ark
def vanilj(): K.lager('7-vanilj.jpeg', 34, ['vanilj-fika'], hal=4000)
@ark
def bat(): K.lager('14-bat.jpeg', 34, ['bat-fika'], hal=4000)   # 14: utan utriggare, så att kritans teckning blir tydlig (Sanna 29/12: "improve drawing of boat, more clear"). 8-bat var den med utriggare
@ark
def kakao(): K.lager('9-kakao.jpeg', 34, ['kakao-fika', 'choklad'], hal=4000)
@ark
def vaxter(): K.KONTUR = 3; K.lager('12-vaxter.jpeg', 30, ['palm', 'blommor', 'flaska', 'blombuske'], hal=150); K.KONTUR = 9          # palmens smala skaft tål inte den breda krympningen. Flaskväxten används inte: den ser ut som en vas
@ark
def fjarran(): K.KONTUR = 4; K.lager('13-fjarran.jpeg', 30, ['fjarran-1', 'fjarran-2'], hal=150, ihop=60); K.KONTUR = 9          # allén av baobabträd långt bort: två grupper, i färg (förr bleka siluetter ur 5-fjarran)
@ark
def bakgrund():
    """bilden läggs spegelvänd bredvid sig själv: de yttersta 5 % jämnas ut i sidled, så att kullar och himmel möter sin spegelbild utan veck"""
    J = np.asarray(Image.open(O / '11-bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; b = J.shape[1]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'madagaskar.jpg', quality=93); print('madagaskar.jpg', J.shape)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
