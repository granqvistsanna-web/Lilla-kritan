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
    m = J[hor + 1:]; fin = m - nd.gaussian_filter(m, (12, 12, 0)); J[hor + 1:] = m.mean((0, 1)) + .3 * (nd.gaussian_filter(m, (12, 12, 0)) - m.mean((0, 1))) + fin * .7 + np.array([-7., -13., -18.])          # torget: Flows ränder såg ut som sanddyner, nu nästan en enda ton. Varm sten som är mörkare än fontänen och skiljer sig från väggarna (Sanna 28/12)
    J = Image.fromarray(J.clip(0, 255).astype('uint8')); ut = Image.new('RGB', (b, h)); ut.paste(J.resize((b, mal), Image.LANCZOS, box=(0, 0, b, hor)), (0, 0)); ut.paste(J.resize((b, h - mal), Image.LANCZOS, box=(0, hor, b, h)), (0, mal)); ut.save(H / 'rom.jpg', quality=93)
    a = np.asarray(ut).astype(float); hexf = lambda v: '#%02X%02X%02X' % tuple(int(q) for q in v); print('horisont', round(hor / h * 923), '->', M['HORISONT'], 'rom.jpg', ut.size, 'TORG_O', hexf(np.median(a[mal + 20:mal + 60], (0, 1))), 'TORG_N', hexf(np.median(a[-40:], (0, 1))))
@ark
def stad():
    """husraden (två, som läggs efter varandra) och stadens siluett med kupolen bakom (Sanna 28/12: "look more like Rome city")"""
    klipp('9-husrad.jpeg', 16, ['husrad'], 5); klipp('9-husrad-b.jpeg', 16, ['husrad-b'], 5); klipp('10-siluett.jpeg', 14, ['siluett'], 4, 200)
    im = oppna('husrad-b'); a = np.asarray(im.getchannel('A')) > 128; r = np.nonzero(a[round(.6 * im.height)])[0]; im.crop((r.min() + 3, 0, r.max() - 3, im.height)).save(H / 'husrad-b.png')          # den läggs mellan två husrad, under deras tak
@ark
def hoga_huset():
    """det höga huset som döljer Colosseum: fyra av husradens hus, stora och nära. Sidorna kapas rakt vid väggarna"""
    im = oppna('husrad'); k = im.width / 1467; im = im.crop((round(212 * k), 0, round(913 * k), im.height - 4)); im.save(H / 'hoga-vagg.png'); print('hoga-vagg', im.size)
@ark
def takvagg():
    klipp('3-takvagg.jpeg', 16, ['y', 'vagg-tak', 'vagg-bo'])
    a = np.asarray(oppna('vagg-bo')).copy(); f = nd.gaussian_filter(a[..., :3].astype(float).sum(2), 4); h, b = f.shape; skal = f[round(.18 * h), round(.5 * b)]          # boets främre del för sig (allt nedanför den mörka skålen), så att svalan kan sitta nere i boet
    lab, _ = nd.label((abs(f - skal) < 34) & (a[..., 3] > 200) & (np.arange(h)[:, None] < .42 * h)); hal = nd.binary_fill_holes(nd.binary_opening(lab == lab[round(.18 * h), round(.5 * b)], iterations=6)); kol = hal.any(0); botten = np.where(kol, h - 1 - hal[::-1].argmax(0), 0); x = np.nonzero(kol)[0]; botten = np.interp(np.arange(b), x, nd.gaussian_filter1d(botten[x].astype(float), 3)); botten[:x[0]] = botten[x[0]]; botten[x[-1]:] = botten[x[-1]]
    a[..., 3] = a[..., 3] * np.clip(np.arange(h)[:, None] - botten[None] + 1, 0, 1); Image.fromarray(a).save(H / 'vagg-bo-fram.png', optimize=True); print('vagg-bo-fram', x[0] / b, x[-1] / b)
def rosa_bort(namn):          # bottens sista rosa hörn mellan blad och grenar får färgen bredvid
    for n in namn:
        a = np.asarray(oppna(n)).copy(); rosa = nd.binary_dilation((a[..., 0].astype(int) - a[..., 1] > 8) & (a[..., :3].min(2) > 140), iterations=3)
        _, (y, x) = nd.distance_transform_edt(rosa | (a[..., 3] < 128), return_indices=True); a[rosa, :3] = a[y, x, :3][rosa]; Image.fromarray(a).save(H / f'{n}.png', optimize=True)
@ark
def trad(): klipp('4-trad.jpeg', 18, ['trad-1', 'trad-2', 'trad-cypress', 'trad-apelsin', 'trad-kruka'], 6, 60); rosa_bort(['trad-1', 'trad-2'])
@ark
def fontan():
    klipp('5-fontan.jpeg', 16, ['y', 'fontan', 'vagg-mur'], 6, 400)
    a = np.asarray(oppna('vagg-mur')).astype(float).copy(); varm = nd.gaussian_filter(np.clip((a[..., 0] - a[..., 2] - 60) / 40, 0, 1), 1.5)[..., None]; a[..., :3] = a[..., :3] * (1 - varm) + a[..., :3] * [.93, .69, .66] * varm; m = Image.fromarray(a.clip(0, 255).astype('uint8')); d = round(.08 * m.width); ut = Image.new('RGBA', (2 * m.width - 2 * d, m.height)); ut.paste(m.crop((0, 0, m.width - d, m.height)), (0, 0)); ut.paste(m.crop((d, 0, m.width, m.height)), (m.width - d, 0)); ut.save(H / 'vagg-mur.png', optimize=True)          # muren i terrakotta, så att den skiljer sig från marken
@ark
def flod(): klipp('6-flod.jpeg', 18, ['vass', 'bron-gammal', 'fisk', 'gren'], 6, 60); (H / 'bron-gammal.png').unlink(); rosa_bort(['vass', 'gren'])
@ark
def colosseum(): klipp('7-colosseum.jpeg', 16, ['colosseum'], 6, 150)          # himlen syns genom de översta valven
@ark
def fika():
    klipp('8-fika.jpeg', 18, ['glassen-fika', 'apelsinen-fika', 'taket-fika'], 5, 500)
    for n in ('glassen-fika', 'apelsinen-fika', 'taket-fika'): im = oppna(n); ut = Image.new('RGBA', (im.width + 28, im.height + 28)); ut.paste(im, (14, 14)); ut.save(H / f'{n}.png')          # luft runt om: annars får kritans kontur knölar där bilden slutar
@ark
def kiosk(): klipp('11-kiosk.jpeg', 16, ['kiosk'], 5)
@ark
def bro(): klipp('12-bro.jpeg', 16, ['bron'], 5, 400)
@ark
def fika_nya():
    """skotern och pelaren i stället för apelsinen och taket"""
    for f, n in (('13-skoter.jpeg', 'skotern-fika'), ('14-pelare.jpeg', 'pelaren-fika')):
        klipp(f, 16, [n], 5, 300); im = oppna(n); ut = Image.new('RGBA', (im.width + 28, im.height + 28)); ut.paste(im, (14, 14)); ut.save(H / f'{n}.png')
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
