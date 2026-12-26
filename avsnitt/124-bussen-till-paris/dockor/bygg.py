#!/usr/bin/env python3
"""Paris två dockor (124): python3 dockor/bygg.py [djur …]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är havets (120, dockor/bygg.py).
Måtten på arket är i 690-rutor (arket nedskalat till 690 brett). Platserna är i förlagans 920-rutor, så dockan byggs ihop som på förlagan."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('B', H.parents[1] / '120-bussen-till-havet/dockor/bygg.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B); B.H = H; d = B.d
ARK = {'katt': 'ark-v2.jpeg'}          # annars ark-v1.jpeg
def gradde(J):
    """det gräddvita är nästan lika ljust som den vita kanten: lite mörkare, så att klippningen hittar det"""
    a = J.astype(float); lj = a.min(2); g = B.nd.binary_opening((a.max(2) - lj > 8) & (lj > 221), iterations=2); return np.where(g[..., None], a * (221 / np.maximum(lj, 1))[..., None], a).astype(np.uint8)
def stor(f): im = Image.open(f).convert('RGB'); return np.asarray(im.resize((2400, round(im.height * 2400 / im.width)), Image.LANCZOS)).copy()
def ark(namn): J = gradde(stor(H / namn / 'original' / ARK.get(namn, 'ark-v1.jpeg'))); Image.fromarray(J).save(H / namn / 'dockark.png'); return J
B.ark = ark
PUNKTER = {}
def karta(k, mitt):
    """förlagans 920-ruta -> riggens 1024"""
    return lambda x, y: (512 + (x - mitt[0]) * k, 512 + (y - mitt[1]) * k)
def katt():
    k = 1.3; X = karta(k, (462, 345))
    fram = lambda x, y, **q: d(107, 375, (110, 325), X(x, y), 1.18 * k, bit='ben-fram', **q); bak = lambda x, y, **q: d(275, 375, (280, 340), X(x, y), 1.37 * k, bit='ben-bak', **q); ora = lambda x, y, s, **q: d(373, 143, (372, 168), X(x, y), s * k, bit='ora', **q)
    D = {'svans': d(555, 150, (530, 240), X(690, 352), 1.47 * k), 'ben-fram-bort': fram(347, 455, mork=.8), 'ben-bak-bort': bak(554, 447, mork=.8), 'kropp': d(520, 385, (520, 385), X(485, 411), 1.56 * k),
         'ben-bak': bak(627, 467), 'ben-fram': fram(409, 477), 'ora-bort': ora(222, 212, 1.2, mork=.92, vrid=-12), 'huvud': d(155, 135, (205, 165), X(321, 347), 1.46 * k), 'ora': ora(315, 230, 1.34)}
    PUNKTER['katt'] = dict(fot=X(505, 633), hoft=X(627, 467))
    return D, dict(lager=list(D), kant=4, kopplad={'ora': 'huvud', 'ora-bort': 'huvud'}, sjalvkant={'kropp': ['svans', 'ben-fram-bort', 'ben-bak-bort'], 'svans': ['kropp'], 'huvud': ['kropp', 'ben-fram', 'ben-fram-bort', 'ora-bort'], 'ora': ['huvud'], 'ora-bort': ['huvud'], 'ben-fram-bort': ['kropp'], 'ben-bak-bort': ['kropp', 'ben-bak'], 'ben-bak': ['kropp', 'svans', 'ben-bak-bort'], 'ben-fram': ['kropp', 'huvud', 'ben-fram-bort']},
        ansikte=dict(pa='huvud', oga=[.40, .44, .062], kind=[.52, .73, .08], mun=[.16, .8, .15]), poser=[{}, {'huvud': 7, 'svans': 9, 'ben-fram': -12, 'ben-bak': 12, 'ben-fram-bort': 12, 'ben-bak-bort': -12}, {'huvud': -5, 'svans': -9, 'bl': 0}])
def duva():
    k = 1.45; X = karta(k, (512, 350)); ben = lambda x, y, **q: d(490, 390, (500, 330), X(x, y), 1.2 * k, bit='ben', **q)
    D = {'ben-bort': ben(430, 466, mork=.84), 'ben': ben(483, 484), 'kropp': d(475, 160, (475, 160), X(527, 374), 1.4 * k), 'huvud': d(160, 150, (222, 198), X(438, 264), 1.33 * k), 'vinge': d(215, 390, (130, 350), X(434, 262), 1.27 * k, vrid=-20)}
    PUNKTER['duva'] = dict(fot=X(462, 640), hoft=X(483, 484))
    return D, dict(lager=list(D), kant=4, sjalvkant={'ben-bort': ['kropp', 'ben'], 'ben': ['kropp', 'ben-bort'], 'kropp': ['ben', 'ben-bort', 'huvud', 'vinge'], 'huvud': ['kropp', 'vinge'], 'vinge': ['kropp', 'huvud']},
        ansikte=dict(pa='huvud', oga=[.335, .195, .068], kind=[.36, .36, .06]), poser=[{}, {'huvud': 8, 'ben': -18, 'ben-bort': 18}, {'huvud': 52, 'bl': 0}])
def hals():
    """halsens nederkant tonas över bröstet, så att skarven inte syns när huvudet nickar"""
    f = H / 'duva/cut/duva-huvud.png'; a = np.asarray(Image.open(f)).copy(); y = karta(1.45, (512, 350))(0, 0)[1] + 1.45 * np.array([262, 306.]); t = np.clip((y[1] - np.arange(1024)) / (y[1] - y[0]), 0, 1)[:, None]
    a[..., 3] = (a[..., 3] * (t * t * (3 - 2 * t))).astype(np.uint8); Image.fromarray(a).save(f, optimize=True)
def sover():
    """den sovande katten i fikapausen är en enda bild: samma kant och ansikte som dockan -> lager/katt-sover.png"""
    from PIL import ImageDraw, ImageFilter
    J = gradde(stor(H / 'katt/original/sover-v1.jpeg')); (r, m, _), = B.etiketter(J, 1)[0]; y0, x0 = r[0].start, r[1].start; bit = Image.fromarray(np.dstack([J[r], m * 255]).astype(np.uint8)); k = 960 / bit.width
    B.DL.KANT = 6; ut = Image.fromarray(B.DL.kant(B.DL.lagg(bit, dict(hojd=bit.height * k, fast=[0, 0], plats=[32, 32])))); P = lambda x, y: (32 + (x * B.Q - x0) * k, 32 + (y * B.Q - y0) * k)
    kx, ky = P(196, 322); q = 34; f = Image.new('RGBA', ut.size, (238, 140, 149, 0)); ImageDraw.Draw(f).ellipse([kx - q, ky - .75 * q, kx + q, ky + .75 * q], fill=(238, 140, 149, 150)); ut.alpha_composite(f.filter(ImageFilter.GaussianBlur(q * .3)))
    Z = 3; lag = Image.new('RGBA', (1024 * Z,) * 2); g = ImageDraw.Draw(lag)
    for (x, y), b, h in ((P(164, 266), 30, 13), (P(121, 344), 22, 9)):          # ögat och munnen
        for v in np.linspace(-1, 1, 40): a_, b_ = (x + v * b) * Z, (y + h * (1 - v * v)) * Z; g.ellipse([a_ - 4 * Z, b_ - 4 * Z, a_ + 4 * Z, b_ + 4 * Z], fill=(43, 37, 35, 255))
    ut.alpha_composite(lag.resize(ut.size, Image.LANCZOS)); ut = ut.crop(ut.getchannel('A').getbbox()); ut.save(H.parent / 'lager/katt-sover.png', optimize=True); print('katt-sover', ut.size)
if __name__ == '__main__':
    for n in sys.argv[1:] or ('duva', 'katt', 'sover'):
        if n == 'sover': sover(); continue
        setattr(B, n, globals()[n]); B.bygg(n); n == 'duva' and hals(); (H / n / 'punkter.json').write_text(json.dumps({a: [round(v, 1) for v in p] for a, p in PUNKTER[n].items()}) + '\n')
