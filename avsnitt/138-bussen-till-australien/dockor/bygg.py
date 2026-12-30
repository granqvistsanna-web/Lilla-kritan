#!/usr/bin/env python3
"""Australiens tre dockor (138): python3 dockor/bygg.py [koala nabbdjur kanguru]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är Polens (141), Tokyos (129) och havets (120).
Ingen vit kant inne i djuret (Sanna 27/12): delarna klipps utan vit kant, och varje dels vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak.
Måtten är lästa i arket och i förlagan b, båda i 950 px bredd. Koalans arm-bort och ben-bort ritas BAKOM stammen (med sin kant), resten framför, så att den kramar trädet."""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('P', H.parents[1] / '141-bussen-till-polen/dockor/bygg.py'); P = importlib.util.module_from_spec(sp); sp.loader.exec_module(P); T = P.T; T.H = T.B.H = H; hjalp = P.hjalp
def ark(namn):
    """arken blandas: koala v2 med benet ur v1 (lösa tassen bort), näbbdjur v2 med svansen ur v1, känguru v2. Rutorna är i 810 px bredd"""
    las = lambda v: np.asarray(Image.open(H / namn / f'original/ark-v{v}.jpeg').convert('RGB')).copy(); a, b = las(2), las(1); k = a.shape[1] / 810
    for x0, y0, x1, y1, ny in dict(koala=[(505, 395, 810, 605, 0), (540, 315, 810, 400, 0), (325, 440, 505, 605, 0), (560, 315, 810, 400, 1), (505, 400, 810, 605, 1)], nabbdjur=[(470, 385, 810, 605, 0), (460, 400, 810, 605, 1)], kanguru=[])[namn]:
        s = np.s_[round(y0 * k):round(y1 * k), round(x0 * k):round(x1 * k)]; a[s] = b[s] if ny else a[4, 4]
    if namn == 'kanguru':          # rutor i 950 px bredd: glipan mellan öronen blir ren vit, och kroppens tryckta lår (benet har ett eget) får pälsens färg
        q = a.shape[1] / 950; ruta = lambda x0, y0, x1, y1: np.s_[round(y0 * q):round(y1 * q), round(x0 * q):round(x1 * q)]
        for r in (ruta(440, 60, 462, 150), ruta(836, 400, 850, 470)): v = a[r]; v[v.min(2) > 185] = 255
        r = ruta(212, 316, 312, 400); v = a[r].astype(float); pals = np.median(a[ruta(240, 285, 290, 312)].reshape(-1, 3), 0); m = nd.gaussian_filter(nd.binary_opening(v[..., 0] > v[..., 2] + 40, iterations=2).astype(float), 1.5); m *= np.clip(np.minimum(*np.ogrid[:m.shape[0], m.shape[1]:0:-1]) / 30, 0, 1); a[r] = v + (pals + np.random.default_rng(138).normal(0, 2, m.shape)[..., None] - v) * m[..., None]
    Image.fromarray(a).save(H / namn / 'dockark.png'); return a
ETIKETTER = T.B.etiketter
def etiketter(J, antal):
    """stängningen i havets etiketter fyller den smala glipan mellan öronen: helt vita punkter hör aldrig till biten"""
    E, nasta = ETIKETTER(J, antal); return [(r, m & (J[r].min(2) < 250), s) for r, m, s in E], nasta
T.B.etiketter = etiketter
def rita(namn, st):
    """som Tokyos, men den vita siluetten följer också delen den är kopplad till (koalans bortre öra). Filmen ska göra likadant"""
    s = T.DL.Docka(H / namn, namn); D = s.R['delar']; bak = Image.new('RGBA', (1024, 1024))
    for k in s.R['lager']:
        im = Image.open(H / namn / f'cut/{namn}-kant-{k}.png')
        for f in (k, s.R['kopplad'].get(k)):
            if f and st.get(f): im = im.rotate(st[f], center=D[f]['vridpunkt'], resample=Image.BICUBIC)
        bak.alpha_composite(im)
    bak.alpha_composite(s.rita(st)); return bak
T.rita = rita
T.ark = T.B.ark = ark
def koala():
    X, D_ = hjalp(1.5, (480, 355)); arm = lambda x, y, **e: D_(498, 383, 580, 390, x, y, 1.1, bit='arm', **e); ben = lambda x, y, **e: D_(763, 483, 820, 465, x, y, .85, bit='ben', **e)
    D = {'arm-bort': arm(425, 312, mork=.82), 'ben-bort': ben(360, 478, mork=.82), 'ora-bort': D_(390, 142, 370, 220, 575, 206), 'kropp': D_(200, 390, 210, 590, 515, 652, 1.07), 'ben': ben(440, 550), 'huvud': D_(710, 187, 650, 290, 498, 310), 'arm': arm(470, 385)}
    T.PUNKTER['koala'] = dict(mun=X(375, 285), stam_v=X(222, 355), stam_h=X(312, 355))
    return D, dict(lager=list(D), kant=4, sjalvkant={k: ['kropp'] for k in D if k != 'kropp'} | {'kropp': ['huvud', 'arm', 'ben']}, kopplad={'ora-bort': 'huvud'}, ansikte=dict(pa='huvud', oga=[.234, .5, .038], kind=[.30, .66, .05]),
        poser=[{}, {'huvud': 5, 'arm': 5, 'arm-bort': -5, 'ben': -5}, {'huvud': 9, 'bl': 0}])
def nabbdjur():
    X, D_ = hjalp(1.12, (478, 375)); bort = lambda x, y: D_(413, 550, 410, 500, x, y, bit='ben-bort'); ben = lambda x, y: D_(163, 554, 183, 500, x, y, bit='ben')
    D = {'svans': D_(724, 561, 640, 553, 675, 372, vrid=-14), 'ben-fram-bort': bort(327, 420), 'ben-bak-bort': bort(583, 418), 'kropp': D_(286, 242, 290, 240, 506, 322), 'ben-bak': ben(672, 430), 'ben-fram': ben(461, 442), 'huvud': D_(734, 186, 820, 180, 328, 303, 1.08)}
    T.PUNKTER['nabbdjur'] = dict(fot=X(480, 580), nabb=X(60, 400))
    return D, dict(lager=list(D), kant=4, sjalvkant={k: ['kropp'] for k in D if k != 'kropp'} | {'kropp': ['huvud', 'ben-bak', 'ben-fram']}, tona={'ben-bak': [0, .14], 'ben-fram': [0, .14]}, ansikte=dict(pa='huvud', oga=[[.617, .24, .038], [.437, .187, .028]], kind=[.80, .52, .05]),
        poser=[{}, {'huvud': 7, 'svans': 10, 'ben-fram': 12, 'ben-bak': -12, 'ben-fram-bort': -12, 'ben-bak-bort': 12}, {'huvud': -8, 'svans': -10, 'bl': 0}])
def kanguru():
    X, D_ = hjalp(1.3, (486, 358)); ben = lambda x, y, **e: D_(643, 404, 690, 365, x, y, 1.09, bit='ben', **e)
    D = {'svans': D_(732, 144, 585, 130, 408, 545, 1.2), 'ben-bort': ben(302, 492, mork=.82), 'kropp': D_(246, 283, 300, 385, 346, 480, 1.05), 'unge': D_(840, 515, 830, 520, 171, 446, .85), 'pung': D_(116, 592, 115, 590, 205, 508), 'ben': ben(346, 512), 'arm': D_(516, 354, 525, 295, 293, 325), 'huvud': D_(437, 138, 465, 220, 272, 241, 1.1)}
    T.PUNKTER['kanguru'] = dict(fot=X(300, 684), ungoga=X(174, 416), pungkant=X(200, 471))
    return D, dict(lager=list(D), kant=4, sjalvkant={k: ['kropp'] for k in D if k != 'kropp'} | {'kropp': ['huvud', 'arm', 'ben']}, ren_kant=['huvud', 'unge'], ansikte=dict(pa='huvud', oga=[.49, .71, .053], kind=[.60, .84, .05]),
        poser=[{}, {'huvud': 6, 'svans': 9, 'ben': -14, 'ben-bort': -14, 'arm': 12}, {'huvud': -7, 'svans': -7, 'bl': 0}])
if __name__ == '__main__':
    for n in sys.argv[1:] or ('koala', 'nabbdjur', 'kanguru'): setattr(T, n, globals()[n]); T.bygg(n)
