#!/usr/bin/env python3
"""Klipper hagens lager (122) ur Flows vita botten: python3 klipp.py [ark …] -> <namn>.png och hagen.jpg här. Samma klippning som 120:s lager/klipp.py (ingen kontur).
Växterna, dammen och staketet målas sedan 26/12 av rita.py; vaxter, damm och stangsel här ger de gamla Flow-lagren och körs inte längre.
Kopiorna till stopp/media/ görs av produktion/kritans-resa/stopp/klipp-hagen.py."""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('k120', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H = H; K.O = H / 'original'
# lagerark: (fil, gräns mot bottnen, namn från vänster; 'y' först = uppifrån)
LAGER = {'trad': ('trad-1.jpeg', 34, ['trad']), 'stangsel': ('stangsel-2.jpeg', 34, ['y', 'stangsel', 'stangsel-kort'], 150, 7)}
KONTUR = {'stangsel': 3}          # tunna saker: klipp bara bort den allra yttersta kanten (annars 9 px)
def bakgrund():
    """hagen.jpg läggs spegelvänd bredvid sig själv: det som är ljusare eller mörkare vid kanterna än i radens mitt jämnas ut, i himlen och i gräset var för sig, så att skarven inte syns som ett band"""
    J = np.asarray(Image.open(H / 'original/bakgrund-1.jpeg').convert('RGB')).astype(float)[:, 16:-16]; h, b = J.shape[:2]; x = np.arange(b)
    lag = nd.gaussian_filter1d(J, b / 12, axis=1, mode='reflect'); mitt = lag.mean(1, keepdims=True)
    y = np.arange(h) / h; ren = np.clip(np.maximum((.44 - y) / .06, (y - .635) / .03), 0, 1)[:, None, None]          # inte raderna med kullar
    u = np.clip((np.minimum(x, b - 1 - x) / b - .42) / -.22, 0, 1)[None, :, None]; J = J - ren * u * (lag - mitt)
    k = round(b * .04); korn = J - nd.gaussian_filter(J, (3, 3, 0)); w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5
    J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .6, axis=1, mode='reflect') + korn * .8) * w
    Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'hagen.jpg', quality=94); print('hagen.jpg', (b, h))
def rot(n, del_=.07):
    """den raka nederkanten tonas ut, så att saken växer ur gräset i stället för att stå på det"""
    a = np.asarray(Image.open(H / f'{n}.png')).astype(float).copy(); h = a.shape[0]; vit = nd.binary_dilation(a[..., :3].min(2) > 247, iterations=1); a[vit, 3] = 0; t = np.clip((h - 1 - np.arange(h)) / (del_ * h), 0, 1); a[..., 3] *= (t * t * (3 - 2 * t))[:, None]; Image.fromarray(a.astype('uint8')).save(H / f'{n}.png', optimize=True)
# prästkragarna i gras-blom (mitt och radie, andelar av bredden): deras vita är inte arkets vita
KRAGAR = {'gras-blom': [(.309, .171, .092), (.71, .13, .092), (.207, .445, .078), (.525, .407, .082)], 'tuva-blom': [(.185, .168, .1), (.635, .08, .1), (.86, .21, .085)]}
def tat(n):
    """gräset: arkets vita mellan stråna blir mörkgrönt, och de smala springorna fylls bakom stråna, så att inget syns igenom"""
    a = np.asarray(Image.open(H / f'{n}.png').convert('RGBA')).astype(float); h, b = a.shape[:2]; y, x = np.mgrid[:h, :b]; al = a[..., 3]
    vit = (a[..., 2] > 168) & (a[..., :3].min(2) > 150)
    if n in KRAGAR:
        for cx, cy, r in KRAGAR[n]: vit &= (x - cx * b) ** 2 + (y - cy * b) ** 2 > (r * b) ** 2
        vit &= ~((a[..., 2] - a[..., 0]) > 25)          # klockorna är blå
    vit = nd.distance_transform_edt(~nd.binary_opening(vit, iterations=1)) < 4; vit &= al > 0; r = round(b * .013); m = np.pad(al > 120, r + 2); hel = nd.distance_transform_edt(nd.distance_transform_edt(~m) < r) >= r; hel = hel[r + 2:-r - 2, r + 2:-r - 2]
    brus = nd.gaussian_filter(np.random.default_rng(3).normal(0, 1, (h, b)), (9, 1.6)); gron = np.array([98, 136, 66]) + (brus / brus.std() * 5)[..., None]
    w = nd.gaussian_filter(vit.astype(float), .8)[..., None]; rgb = a[..., :3] * (1 - w) + gron * w; f = al[..., None] / 255; bak = nd.gaussian_filter(hel.astype(float), 1.2)[..., None]; ut = f + bak * (1 - f)
    rgb = (rgb * f + gron * bak * (1 - f)) / np.maximum(ut, 1e-4); Image.fromarray(np.dstack([rgb, ut * 255]).clip(0, 255).astype('uint8')).save(H / f'{n}.png', optimize=True)
def vaxter():
    ark = Image.open(H / 'original/vaxter-2.jpeg').convert('RGB'); b, h = ark.size
    for i, namn in enumerate((['gras-blom', 'gras', 'klover'], ['tuva-blom', 'tuva-lag', 'buske'])):          # två rader på samma ark
        f = H / f'original/_rad{i}.png'; ark.crop((0, i * h // 2, b, (i + 1) * h // 2)).save(f); K.KONTUR = 3; K.lager(f.name, 13, namn, 700, 9); f.unlink()
    Image.open(H / 'gras.png').save(H / 'gras-fika.png')          # fikans tuva har kvar sin nederkant
    for n in ('gras-blom', 'gras', 'gras-fika', 'tuva-blom'): tat(n)
    for n in ('gras-blom', 'gras', 'tuva-blom', 'tuva-lag', 'buske', 'klover'): rot(n)
def fika():
    """fikans damm: dammen med vassen bakom kanten till höger och näckrosen nere till vänster. Grästuvan är gras.png med hel nederkant"""
    d, v, n = (Image.open(H / f'{k}.png') for k in ('damm', 'vass', 'nackros')); y = 330; ut = Image.new('RGBA', (d.width, d.height + y)); v = v.resize((400, round(400 * v.height / v.width))); n = n.resize((330, round(330 * n.height / n.width)))
    ut.alpha_composite(v, (1080, y + 60 - v.height + 40 if y + 100 >= v.height else 0)); ut.alpha_composite(d, (0, y)); ut.alpha_composite(n, (250, y + 270)); r = ut.getchannel('A').getbbox(); ut.crop(r).save(H / 'damm-fika.png', optimize=True); print('damm-fika', ut.crop(r).size)
def damm(): K.KONTUR = 3; K.lager('damm-2.jpeg', 20, ['damm', 'nackros', 'vass'], 2500, 7); rot('vass'); fika()
def moln(): K.KONTUR = 3; K.lager('moln-2.jpeg', 26, ['moln-1', 'pinne', 'moln-2', 'moln-3'], 900, 5); p = Image.open(H / 'pinne.png'); p.transpose(Image.FLIP_LEFT_RIGHT).save(H / 'pinne.png')          # på blå botten: tre moln och hundens pinne, med kvisten framåt
if __name__ == '__main__':
    for v in sys.argv[1:] or ['trad', 'moln', 'bakgrund']:
        if v in LAGER: K.KONTUR = KONTUR.get(v, 9); K.lager(*LAGER[v])
        if v == 'stangsel':          # små vita springor mellan stolparna
            for n in ('stangsel', 'stangsel-kort'):
                a = np.asarray(Image.open(H / f'{n}.png')).copy(); vit = nd.binary_dilation(a[..., :3].min(2) > 222, iterations=2); a[vit, 3] = 0; Image.fromarray(a).save(H / f'{n}.png', optimize=True)
        if v not in LAGER: globals()[v]()
