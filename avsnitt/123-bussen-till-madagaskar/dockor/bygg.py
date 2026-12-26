#!/usr/bin/env python3
"""Madagaskars fyra dockor (123): python3 dockor/bygg.py [djur …]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är havets (120, dockor/bygg.py).
Måtten på arket är i 690-rutor (arket nedskalat till 690 brett). Platserna är i förlagans 920-rutor, så dockan byggs ihop som på förlagan. Kameleonten får också sina tre färger (farger.py)."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
H = Path(__file__).resolve().parent; sys.path.insert(0, str(H)); import farger
sp = importlib.util.spec_from_file_location('B', H.parents[1] / '120-bussen-till-havet/dockor/bygg.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B); B.H = H; d = B.d
ARK = {'kameleont': 'ark-v2.jpeg', 'lemur': 'ark-v2.jpeg'}          # annars ark-v1.jpeg
def gradde(J):
    a = J.astype(float); lj = a.min(2); g = B.nd.binary_opening((a.max(2) - lj > 8) & (lj > 221), iterations=2); return np.where(g[..., None], a * (221 / np.maximum(lj, 1))[..., None], a).astype(np.uint8)
def flack(J, x, y, r=33):
    yy, xx = np.mgrid[:J.shape[0], :J.shape[1]] / B.Q; v = np.clip(r - np.hypot(xx - x, yy - y), 0, 1)[..., None] * np.clip((190 - J.max(2)) / 50, 0, 1)[..., None]; return (J + v * (255 - J) * .36).astype(np.uint8)
def mage():
    """lemurens ljusa mage, bred nog att synas när den solar: allt grått under en mjuk båge på kroppen blir gräddvitt, kornet är kvar"""
    f = H / 'lemur/cut/lemur-kropp.png'; a = np.asarray(Image.open(f).convert('RGBA')).astype(float); yy, xx = np.mgrid[:1024, :1024]
    v = np.clip((yy - np.interp(xx[0], [290, 360, 430, 520, 620, 720, 840], [480, 525, 556, 576, 602, 668, 755]) + 4 * np.sin(xx / 17) + 2.5 * np.sin(xx / 6.1)) / 16, 0, 1)
    g = a[..., :3]; lj = g.min(2); v = (v * np.clip((lj - 120) / 40, 0, 1) * (g.max(2) - lj < 26) * np.clip((222 - lj) / 14, 0, 1))[..., None]
    a[..., :3] = g * (1 - v) + np.minimum(g * np.array([236, 232, 220]) / np.array([196, 188, 178]), [235, 231, 219]) * v; Image.fromarray(a.astype(np.uint8)).save(f)
def ark(namn):
    im = Image.open(H / namn / 'original' / ARK.get(namn, 'ark-v1.jpeg')).convert('RGB'); im = im.resize((2400, round(im.height * 2400 / im.width)), Image.LANCZOS); J = np.asarray(im).copy()
    if namn == 'kameleont':          # den smala vinkeln mellan svansen och spiralen fylls med konturen (annars prickar från den vita kanten)
        r = np.s_[round(382 * B.Q):round(398 * B.Q), round(521 * B.Q):round(545 * B.Q)]; J[r] = np.where(B.nd.binary_dilation(J[r].min(2) > 190, iterations=3)[..., None], [90, 130, 62], J[r])
    if namn == 'lemur':          # det gräddvita är nästan lika ljust som den vita kanten: lite mörkare, så att klippningen hittar det
        J = gradde(J)
        # fläcken runt ögat ljusare, så att det slutna ögat syns när lemuren solar
        J = flack(J, 122.5, 172)
    Image.fromarray(J).save(H / namn / 'dockark.png'); return J
B.ark = ark
PUNKTER = {}
def karta(k, mitt):
    """förlagans 920-ruta -> riggens 1024"""
    return lambda x, y: (512 + (x - mitt[0]) * k, 512 + (y - mitt[1]) * k)
def kameleont():
    k = 1.2; X = karta(k, (464, 347)); s = 1.34 * k
    ben = lambda x, y, **q: d(153, 398, (160, 350), X(x, y), s, **q); bak = lambda x, y, **q: d(308, 395, (322, 340), X(x, y), s, **q)
    D = {'svans': d(530, 400, (440, 380), X(625, 372), s, vrid=-14), 'ben-fram-bort': ben(325, 362, mork=.8, bit='ben-fram'), 'ben-bak-bort': bak(560, 341, mork=.8, bit='ben-bak'),
         'kropp': d(460, 170, (460, 170), X(500, 304), s), 'huvud': d(155, 170, (225, 185), X(302, 308), s), 'ben-bak': bak(635, 374), 'ben-fram': ben(405, 394)}
    PUNKTER['kameleont'] = dict(fot=X(505, 552))
    return D, dict(lager=list(D), kant=3.9, sjalvkant={'svans': ['kropp'], 'kropp': ['svans', 'ben-fram-bort', 'ben-bak-bort'], 'huvud': ['kropp', 'ben-fram-bort'], 'ben-fram-bort': ['kropp', 'huvud'], 'ben-bak-bort': ['kropp', 'ben-bak'], 'ben-bak': ['kropp', 'svans', 'ben-bak-bort'], 'ben-fram': ['kropp', 'huvud', 'ben-fram-bort']},
        ansikte=dict(pa='huvud', oga=[.47, .49, .065], kind=[.42, .77, .075], mun=[.16, .74, .17]), poser=[{}, {'huvud': 6, 'svans': 8, 'ben-fram': -12, 'ben-bak': 12, 'ben-fram-bort': 12, 'ben-bak-bort': -12}, {'huvud': -5, 'svans': -8, 'bl': 0}])
def lemur():
    k = 1.42; X = karta(k, (468, 345))
    ben = lambda x, y, **q: d(160, 402, (160, 352), X(x, y), 1.33 * k, **q); bak = lambda x, y, **q: d(465, 390, (470, 345), X(x, y), 1.345 * k, **q); ora = lambda x, y, s, **q: d(258, 80, (245, 100), X(x, y), s * k, **q)
    D = {'svans': d(590, 285, (550, 392), X(677, 363), 1.3 * k), 'ben-fram-bort': ben(342, 446, mork=.8, bit='ben-fram'), 'ben-bak-bort': bak(555, 434, mork=.8, bit='ben-bak'),
         'kropp': d(380, 205, (380, 205), X(506, 406), 1.6 * k), 'ben-bak': bak(627, 458), 'ben-fram': ben(397, 470), 'ora-bort': ora(236, 268, 1.05, mork=.92, vrid=22, bit='ora'), 'huvud': d(135, 170, (190, 200), X(331, 378), 1.36 * k), 'ora': ora(326, 301, 1.31)}
    PUNKTER['lemur'] = dict(fot=X(490, 634), hoft=X(627, 458), svans=X(720, 200))
    return D, dict(lager=list(D), kant=4, kopplad={'ora': 'huvud', 'ora-bort': 'huvud'}, sjalvkant={'kropp': ['svans', 'ben-fram-bort', 'ben-bak-bort'], 'svans': ['kropp'], 'huvud': ['kropp', 'ben-fram', 'ben-fram-bort', 'ora-bort'], 'ora': ['huvud'], 'ora-bort': ['huvud'], 'ben-fram-bort': ['kropp'], 'ben-bak-bort': ['kropp', 'ben-bak'], 'ben-bak': ['kropp', 'svans', 'ben-bak-bort'], 'ben-fram': ['kropp', 'huvud', 'ben-fram-bort']},
        ansikte=dict(pa='huvud', oga=[.445, .51, .068], kind=[.56, .82, .08], mun=[.19, .8, .15], mun_farg='#2B2422'), poser=[{}, {'huvud': 7, 'svans': 9, 'ben-fram': -12, 'ben-bak': 12, 'ben-fram-bort': 12, 'ben-bak-bort': -12}, {'huvud': -5, 'svans': -9, 'bl': 0}])
def flamingo():
    k = 1.45; X = karta(k, (462, 348)); ben = lambda x, y, **q: d(524, 370, (522, 268), X(x, y), 1.13 * k, **q)
    H_ = d(145, 260, (180, 362), X(388, 336), 1.17 * k)          # halsen bakom kroppen: fästet syns inte när den vänds upp och ner
    D = {'hals': H_, 'ben-bort': ben(420, 388, mork=.86, bit='ben'), 'ben': ben(509, 406), 'kropp': d(480, 125, (470, 125), X(508, 313), 1.2 * k), 'vinge': d(338, 290, (290, 275), X(460, 291), 1.165 * k)}
    PUNKTER['flamingo'] = dict(fot=X(455, 597), hoft=X(509, 406))          # fot = vattenytan: fötterna är under den
    return D, dict(lager=list(D), kant=3.8, sjalvkant={'ben-bort': ['kropp'], 'ben': ['kropp'], 'kropp': ['ben', 'ben-bort', 'hals'], 'vinge': ['kropp'], 'hals': ['kropp']},
        ansikte=dict(pa='hals', oga=[.58, .17, .062], kind=[.76, .27, .08]), poser=[{}, {'hals': 8, 'vinge': 14, 'ben': -15, 'ben-bort': 15}, {'hals': 103, 'bl': 0}])
def gecko():
    k = 1.2; X = karta(k, (461, 360)); s = 1.33 * k
    ben = lambda x, y, **q: d(142, 370, (145, 330), X(x, y), 1.36 * k, **q); bak = lambda x, y, **q: d(294, 368, (295, 330), X(x, y), 1.38 * k, **q)
    D = {'svans': d(520, 375, (440, 370), X(597, 355), s), 'ben-fram-bort': ben(283, 370, mork=.8, bit='ben-fram'), 'ben-bak-bort': bak(523, 356, mork=.8, bit='ben-bak'),
         'kropp': d(470, 172, (426, 115), X(397, 277), s), 'huvud': d(145, 165, (215, 180), X(286, 298), 1.335 * k), 'ben-bak': bak(615, 393), 'ben-fram': ben(378, 403)}
    PUNKTER['gecko'] = dict(fot=X(490, 516))
    return D, dict(lager=list(D), kant=5.1, sjalvkant={'svans': ['kropp'], 'kropp': ['svans', 'ben-fram-bort', 'ben-bak-bort'], 'huvud': ['kropp', 'ben-fram-bort'], 'ben-fram-bort': ['kropp', 'huvud'], 'ben-bak-bort': ['kropp', 'ben-bak'], 'ben-bak': ['kropp', 'svans', 'ben-bak-bort'], 'ben-fram': ['kropp', 'huvud', 'ben-fram-bort']},
        ansikte=dict(pa='huvud', oga=[.38, .36, .07], kind=[.45, .68, .085], mun=[.17, .64, .2]), poser=[{}, {'huvud': 6, 'svans': 9, 'ben-fram': -14, 'ben-bak': 14, 'ben-fram-bort': 14, 'ben-bak-bort': -14}, {'huvud': -5, 'svans': -9, 'bl': 0}])
def sover():
    """den sovande lemuren i fikapausen är en enda bild: samma kant och ansikte som dockan -> lager/lemur-sover.png"""
    from PIL import ImageDraw, ImageFilter
    im = Image.open(H / 'lemur/original/sover-v1.jpeg').convert('RGB'); im = im.resize((2400, round(im.height * 2400 / im.width)), Image.LANCZOS); J = flack(gradde(np.asarray(im)), 179.5, 253.5)
    (r, m, _), = B.etiketter(J, 1)[0]; y0, x0 = r[0].start, r[1].start; bit = Image.fromarray(np.dstack([J[r], m * 255]).astype(np.uint8)); k = 960 / bit.width
    B.DL.KANT = 6; a = B.DL.kant(B.DL.lagg(bit, dict(hojd=bit.height * k, fast=[0, 0], plats=[32, 32]))); ut = Image.fromarray(a); P = lambda x, y: (32 + (x * B.Q - x0) * k, 32 + (y * B.Q - y0) * k)
    kx, ky = P(232, 290); q = 33; f = Image.new('RGBA', ut.size, (238, 140, 149, 0)); ImageDraw.Draw(f).ellipse([kx - q, ky - .75 * q, kx + q, ky + .75 * q], fill=(238, 140, 149, 150)); ut.alpha_composite(f.filter(ImageFilter.GaussianBlur(q * .3)))
    x, y = P(179.5, 253.5); Z = 3; lag = Image.new('RGBA', (1024 * Z,) * 2); g = ImageDraw.Draw(lag); u = np.linspace(-1, 1, 40)
    for v in u: a_, b_ = (x + v * 27) * Z, (y + 12 * (1 - v * v)) * Z; g.ellipse([a_ - 4 * Z, b_ - 4 * Z, a_ + 4 * Z, b_ + 4 * Z], fill=(43, 37, 35, 255))
    ut.alpha_composite(lag.resize(ut.size, Image.LANCZOS)); ut.crop(ut.getchannel('A').getbbox()).save(H.parent / 'lager/lemur-sover.png', optimize=True)
if __name__ == '__main__':
    for n in sys.argv[1:] or ('lemur', 'flamingo', 'gecko', 'kameleont', 'sover'):
        if n == 'sover': sover(); continue
        setattr(B, n, globals()[n]); B.bygg(n); n == 'lemur' and mage(); (H / n / 'punkter.json').write_text(json.dumps({a: [round(v, 1) for v in p] for a, p in PUNKTER[n].items()}) + '\n')
        if n == 'kameleont': farger.gor(H / n / 'cut', n, [f for f in json.loads((H / n / f'{n}-rigg.json').read_text())['lager']])
