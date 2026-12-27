#!/usr/bin/env python3
"""Klipper Washingtons lager (130) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png, washington.jpg och matt.json. Djuren görs av dockor/bygg.py.
Klippningen är havets (120, lager/klipp.py: ingen kant, färgen i kanten tas inifrån), som i 124 och 129. K.lager mäter avståndet till bottnens färg."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def klipp(fil, tal, namn, kontur=6, hal=10 ** 9): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal); K.KONTUR = 9
def matt(**nya): f = H / 'matt.json'; f.write_text(json.dumps(json.loads(f.read_text()) | nya) + '\n')
@ark
def bakgrund():
    """himlen beskärs upptill och gräset sträcks lite nedåt, så att gräset börjar vid 556 av 923 (den långa dammen och tornets fot ligger på det). Gräsets skiftningar i sidled dämpas, och de yttersta 5 % jämnas ut: bilden läggs spegelvänd bredvid sig själv"""
    J = Image.open(O / 'bakgrund-v2.jpeg').convert('RGB'); a = np.asarray(J).astype(int); kol = a[:, 200:-200].mean(1); y0 = next(y for y in range(900, 1200) if kol[y, 0] > 130 and kol[y + 6, 0] > 130 and kol[y - 14, 0] < 90)
    topp = 150; hh = round((y0 - topp) / (556 / 923)); b = round(hh * 16 / 9); x0 = (J.width - b) // 2; gras = J.crop((x0, y0, x0 + b, J.height - 8)).resize((b, hh - (y0 - topp)), Image.LANCZOS)
    J = np.vstack([np.asarray(J.crop((x0, topp, x0 + b, y0))), np.asarray(gras)]).astype(float); y0 -= topp; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    g = J[y0 + 8:]; slat = nd.gaussian_filter(g, (6, 40, 0)); g += .75 * (nd.gaussian_filter1d(slat.mean(1, keepdims=True), 14, axis=0) - slat)
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'washington.jpg', quality=93); matt(HORISONT=round(y0 / hh * 923)); print('washington.jpg', J.shape, y0 / hh * 923)
def avgrona(namn, gor=lambda a: a[..., 1] > a[..., 0] - 14):
    """den gröna bottnen som ligger kvar inne i det rosa: stora hål blir genomskinliga, prickar får färgen bredvid"""
    a = np.asarray(Image.open(H / f'{namn}.png').convert('RGBA')).copy(); g = nd.binary_dilation(gor(a.astype(int)) & (a[..., 3] > 0), iterations=2); m, n = nd.label(g)
    if not n: return
    stor = (nd.sum(g, m, range(n + 1)) > 260)[m] & g; i = nd.distance_transform_edt(g | (a[..., 3] < 128), return_indices=True)[1]; a[g, :3] = a[i[0][g], i[1][g], :3]
    a[..., 3] = np.where(stor, 0, a[..., 3]); a[..., 3] = np.where(nd.binary_dilation(stor, iterations=2), nd.gaussian_filter(a[..., 3].astype(float), 1), a[..., 3]); Image.fromarray(a).save(H / f'{namn}.png')
def avvita(*namn):
    """samma sak för vit botten, på saker som själva inte har något vitt"""
    for n in namn: avgrona(n, lambda a: a[..., :3].min(2) > 188)
def delar(fil, tal, namn, fran):
    """sakerna på arkets nedre del (från `fran` av höjden), vänster till höger"""
    J = Image.open(O / fil).convert('RGB'); J.crop((0, round(fran * J.height), *J.size)).save(O / '_del.png'); klipp('_del.png', tal, namn, 4); (O / '_del.png').unlink()
@ark
def husrad():
    """det vänstra räcket hängde utanför husväggen: det slutar i en stolpe på trappan i stället"""
    klipp('husrad-v1.jpeg', 24, ['husrad'], 7, 300); a = np.asarray(Image.open(H / 'husrad.png')).copy(); a[600:985, :37, 3] = 0; im = Image.fromarray(a); g = ImageDraw.Draw(im); g.line([(47, 852), (47, 925)], fill=(104, 96, 91, 255), width=10); im.save(H / 'husrad.png', optimize=True)
ROSA = lambda a: (a[..., 0] > a[..., 1] + 22) & (a[..., 2] > a[..., 1] - 14) & (a[..., 0] > 190)
def krona(n, ner): avgrona(n, lambda a: (a[..., 0] > a[..., 1] - 6) & (np.arange(len(a))[:, None] < ner * len(a)))          # bottnens rosa korn i kronans kant (ovanför stammen)
@ark
def lonnar(): klipp('lonnar-v1.jpeg', 24, ['lonntrad', 'lonntrad-litet', 'gatlykta', 'fonster'], 5, 900); [avgrona(n, ROSA) for n in ('lonntrad', 'lonntrad-litet', 'gatlykta', 'fonster')]; krona('lonntrad', .67); krona('lonntrad-litet', .63)
@ark
def park(): N = ['haltrad', 'skogtrad', 'sten', 'stenar', 'not']; klipp('park-v1.jpeg', 24, N, 5, 900); [avgrona(n, ROSA) for n in N]; krona('haltrad', .45); krona('skogtrad', .55)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
