#!/usr/bin/env python3
"""Klipper Roms lager (135) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och rom.jpg. Som 132/lager/klipp.py.
Bottnen är ljust rosa eller blå där saken själv är ljus: K.lager (120/lager/klipp.py) mäter avståndet till bottnens färg.
Filnamnen styr vind och skugga (paris::liv): träd vajar, hus och väggar står still."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def klipp(fil, tal, namn, kontur=6, hal=10 ** 9, **e): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal, **e); K.KONTUR = 9
oppna = lambda n: Image.open(H / f'{n}.png').convert('RGBA')
@ark
def bakgrund():
    """himlen, träden längst bort och torget. De yttersta 5 % jämnas ut i sidled, eftersom bilden läggs spegelvänd bredvid sig själv. Horisonten flyttas till HORISONT i matt.json (av 923)"""
    J = np.asarray(Image.open(O / '1-bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    M = json.loads((H / 'matt.json').read_text()); rad = nd.gaussian_filter1d(J.mean(1)[:, 0], 2); hopp = rad[8:] - rad[:-8]; a, b2 = round(.5 * h), round(.85 * h); hor = a + int(hopp[a:b2].argmax()) + 5; mal = round(M['HORISONT'] / 923 * h)          # där de gröna träden möter torget
    m = J[hor + 1:]; fin = m - nd.gaussian_filter(m, (12, 12, 0)); J[hor + 1:] = m.mean((0, 1)) + .3 * (nd.gaussian_filter(m, (12, 12, 0)) - m.mean((0, 1))) + fin * .7 + np.array([5., 11., 24.])          # torget: Flows ränder såg ut som sanddyner, nu nästan en enda ton
    J = Image.fromarray(J.clip(0, 255).astype('uint8')); ut = Image.new('RGB', (b, h)); ut.paste(J.resize((b, mal), Image.LANCZOS, box=(0, 0, b, hor)), (0, 0)); ut.paste(J.resize((b, h - mal), Image.LANCZOS, box=(0, hor, b, h)), (0, mal)); ut.save(H / 'rom.jpg', quality=93)
    a = np.asarray(ut).astype(float); hexf = lambda v: '#%02X%02X%02X' % tuple(int(q) for q in v); print('horisont', round(hor / h * 923), '->', M['HORISONT'], 'rom.jpg', ut.size, 'TORG_O', hexf(np.median(a[mal + 20:mal + 60], (0, 1))), 'TORG_N', hexf(np.median(a[-40:], (0, 1))))
@ark
def hus():
    """de tre husen, och det höga huset: samma väggar stora och nära, ställda vägg i vägg. Taken hamnar ovanför fönstret"""
    klipp('2-hus.jpeg', 16, ['hus-1', 'vagg-glass', 'hus-3'])
    delar = []
    for n in ('hus-3', 'hus-1', 'hus-3'):
        im = oppna(n); a = np.asarray(im.getchannel('A')) > 128; r = np.nonzero(a[round(.7 * im.height)])[0]; im = im.crop((r.min() + 8, 0, r.max() - 8, im.height - 6)); delar.append(im.resize((round(im.width * 1000 / im.height), 1000), Image.LANCZOS))          # bara väggens bredd, taket kapas i sidorna
    ut = Image.new('RGBA', (sum(d.width for d in delar), 1000)); x = 0
    for d in delar: ut.paste(d, (x, 0), d); x += d.width
    ut.save(H / 'hoga-vagg.png'); print('hoga-vagg', ut.size)
@ark
def takvagg(): klipp('3-takvagg.jpeg', 16, ['y', 'vagg-tak', 'vagg-bo'])
def rosa_bort(namn):          # bottens sista rosa hörn mellan blad och grenar får färgen bredvid
    for n in namn:
        a = np.asarray(oppna(n)).copy(); rosa = nd.binary_dilation((a[..., 0].astype(int) - a[..., 1] > 8) & (a[..., :3].min(2) > 140), iterations=3)
        _, (y, x) = nd.distance_transform_edt(rosa | (a[..., 3] < 128), return_indices=True); a[rosa, :3] = a[y, x, :3][rosa]; Image.fromarray(a).save(H / f'{n}.png', optimize=True)
@ark
def trad(): klipp('4-trad.jpeg', 18, ['trad-1', 'trad-2', 'trad-cypress', 'trad-apelsin', 'trad-kruka'], 6, 60); rosa_bort(['trad-1', 'trad-2'])
@ark
def fontan(): klipp('5-fontan.jpeg', 16, ['y', 'fontan', 'vagg-mur'], 6, 400)
@ark
def flod(): klipp('6-flod.jpeg', 18, ['vass', 'bron', 'fisk', 'gren'], 6, 60); rosa_bort(['vass', 'gren'])
@ark
def colosseum(): klipp('7-colosseum.jpeg', 16, ['colosseum'], 6, 150)          # himlen syns genom de översta valven
@ark
def fika():
    klipp('8-fika.jpeg', 18, ['glassen-fika', 'apelsinen-fika', 'taket-fika'], 5, 500)
    for n in ('glassen-fika', 'apelsinen-fika', 'taket-fika'): im = oppna(n); ut = Image.new('RGBA', (im.width + 28, im.height + 28)); ut.paste(im, (14, 14)); ut.save(H / f'{n}.png')          # luft runt om: annars får kritans kontur knölar där bilden slutar
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
