#!/usr/bin/env python3
"""Klipper Oslos lager (136) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och oslo.jpg. Som 132/lager/klipp.py.
Bottnen är mellanblå, rosa eller grön, så att den ljusa snön skiljer sig från den: K.lager (120/lager/klipp.py) mäter avståndet till bottnens färg."""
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
def bakgrund():
    """himlen, fjorden och snön ur Flow. De yttersta 5 % jämnas ut i sidled, eftersom bilden läggs spegelvänd bredvid sig själv. Vattnets överkant och snökanten flyttas till HORISONT och STRAND i matt.json (av 923)"""
    J = np.asarray(Image.open(O / '1-bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    M = json.loads((H / 'matt.json').read_text()); rad = nd.gaussian_filter1d(J.mean(1), 2, axis=0); vat = (rad[:, 2] - rad[:, 0] > 55) & (rad[:, 0] < 140) & (np.arange(h) > .45 * h); lab, n = nd.label(vat); i = 1 + int(np.argmax(nd.sum(vat, lab, range(1, n + 1)))); y = np.where(lab == i)[0]; hor, vatten = int(y[0]), int(y[-1]) + 1
    print('vattnet', round(hor / h * 923), round(vatten / h * 923)); grans = [(0, hor, 0, round(M['HORISONT'] / 923 * h)), (hor, vatten, round(M['HORISONT'] / 923 * h), round(M['STRAND'] / 923 * h)), (vatten, h, round(M['STRAND'] / 923 * h), h)]; J = Image.fromarray(J.clip(0, 255).astype('uint8')); ut = Image.new('RGB', (b, h))
    for a0, a1, c0, c1 in grans: ut.paste(J.resize((b, c1 - c0), Image.LANCZOS, box=(0, a0, b, a1)), (0, c0))
    ut.save(H / 'oslo.jpg', quality=93); a = np.asarray(ut).mean(1); f = lambda y: '#%02X%02X%02X' % tuple(round(v) for v in a[y]); print('oslo.jpg', ut.size, 'SNO_O', f(round(M['STRAND'] / 923 * h) + 14), 'SNO_N', f(h - 10))
@ark
def hus(): klipp('2-trahus.jpeg', 18, ['hus-rott', 'hus-gult', 'hus-vitt'])
@ark
def granar():
    klipp('3-granar.jpeg', 18, ['gran-stor', 'gran-2', 'gran-3', 'skog'], hal=60)
    a = np.asarray(oppna('skog')).copy(); c = a.astype(int); m = nd.binary_dilation((c[..., 0] > c[..., 1] + 12) & (c[..., 0] > 185) & (c[..., 3] > 60), iterations=3); gron = (c[..., 1] > c[..., 0] + 15) & (c[..., 0] < 90) & ~m; _, (y, x) = nd.distance_transform_edt(~gron, return_indices=True)          # de rosa gluggarna mellan granarna blir mörk skog
    m &= ~nd.binary_dilation((c[..., 2] > 215) & (c[..., 0] < c[..., 2] - 4), iterations=1); a[m, :3] = a[y, x, :3][m]; Image.fromarray(a).save(H / 'skog.png')
@ark
def gren(): klipp('4-gren.jpeg', 18, ['granris', 'gren'], hal=60)          # sorterade från vänster
@ark
def skepp():
    klipp('5-skepp.jpeg', 18, ['skrov', 'segel', 'klippa'], hal=60)
    a = np.asarray(oppna('segel')).copy(); c = a.astype(int); m = nd.binary_dilation((c[..., 1] > c[..., 0] + 6) & (np.arange(len(a))[:, None] < .2 * len(a)), iterations=2); a[m, 3] = 0; ra = np.nonzero((a[..., 3] > 100).sum(1) > .8 * a.shape[1])[0][0]; a = a[ra:]; Image.fromarray(a[:, ::-1]).save(H / 'segel.png')          # bottnen mellan rån och seglet. Spegelvänt: vinden kommer bakifrån när skeppet seglar åt höger
@ark
def drivor():
    klipp('6-drivor.jpeg', 14, ['blad', 'driva-lag', 'driva-hog', 'buske', 'staket'], hal=60)
    im = oppna('driva-hog'); im.resize((round(im.width * .72), im.height), Image.LANCZOS).save(H / 'driva-hog.png')          # smalare, så att rådjuret får plats bredvid
@ark
def backe():
    klipp('7-backe.jpeg', 14, ['backe'], hal=60)
    a = np.asarray(oppna('backe')).copy(); h, b = a.shape[:2]; y, x = np.mgrid[:h, :b]; u = np.clip(x / b / .2, 0, 1); topp = h * (1 - .14 * np.sin(np.pi / 2 * u) ** 1.3); a[..., 3] = np.where(u < 1, a[..., 3] * np.clip(y - topp + .5, 0, 1), a[..., 3]); c = a.astype(int)
    a[nd.binary_dilation((c[..., 0] > c[..., 1] + 14) & (c[..., 3] > 0) & (c[..., 0] > 170), iterations=3), 3] = 0; Image.fromarray(a).save(H / 'backe.png')          # nedre kanten går ner i snön, och de rosa gluggarna vid stöden bort
@ark
def fika():
    # sorterade från vänster. Granen och fågelbordet ur ark 2 (bredare bord), våfflan och fatet ur ark 1
    for fil in ('8-fika-2.jpeg', '8-fika.jpeg'):
        behall = {n: (H / f'{n}-fika.png').read_bytes() for n in ('fagelbordet', 'granen')} if fil == '8-fika.jpeg' else {}
        klipp(fil, 18, ['fagelbordet-fika', 'vafflan-fika', 'granen-fika', 'vaffel-hjarta', 'fat-vafflor'], 5, hal=60)
        for n, d in behall.items(): (H / f'{n}-fika.png').write_bytes(d)
    (H / 'vaffel-hjarta.png').unlink()          # används inte: hjärtat klipps ur våfflan i klipp-oslo.py
    for n in ('vafflan-fika', 'granen-fika', 'fagelbordet-fika'): im = oppna(n); ut = Image.new('RGBA', (im.width + 28, im.height + 28)); ut.paste(im, (14, 14)); ut.save(H / f'{n}.png')          # luft runt om: annars får kritans kontur knölar där bilden slutar
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
