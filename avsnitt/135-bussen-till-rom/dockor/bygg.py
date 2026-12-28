#!/usr/bin/env python3
"""Roms två dockor (135): python3 dockor/bygg.py [svala hager]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Som 129:s bygg.py, med klippningen ur havets (120).
Ingen vit kant inne i djuret (Sanna 27/12): delarna klipps utan vit kant (cut/<djur>-<del>.png), och varje dels vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak med samma vridning.
Måtten är lästa i bilder visade 2213 px breda (arket och förlagan). Delar som byts mot varandra: svalans hopfällda och utfällda vingar, hägerns böjda och raka hals (`dold` i stopp/src/rom.rs)."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('B', H.parents[1] / '120-bussen-till-havet/dockor/bygg.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B); B.H = H; DL = B.DL
ARK = {'svala': 'ark-v1.jpeg', 'hager': 'ark-v1.jpeg'}; Q = 690 / 2213
def ark(namn):
    im = Image.open(H / namn / 'original' / ARK[namn]).convert('RGB'); J = np.asarray(im.resize((2400, round(im.height * 2400 / im.width)), Image.LANCZOS)).copy(); v = 2400 / 2213; ruta = lambda x0, x1, y0, y1: np.s_[round(y0 * v):round(y1 * v), round(x0 * v):round(x1 * v)]
    if namn == 'hager': J[ruta(1080, 1420, 40, 205)] = J[4, 4]; J[ruta(1080, 1277, 40, 275)] = J[4, 4]          # S-halsens övre krok stack ut under näbben: kapad där huvudet täcker
    Image.fromarray(J).save(H / namn / 'dockark.png'); return J
B.ark = ark
def etiketter(J, antal):
    """de största bitarna, från större till mindre. Allt utanför den tecknade linjen bort: rosa botten, skuggan och den vita kanten (120:s mask tappade svalans gräddvita mage)"""
    J = J.astype(int); r, g, b = J[..., 0], J[..., 1], J[..., 2]; rosa = (r - g > 22) & (np.abs(g - b) < 26) & (r > 150); lab, _ = nd.label(rosa | (J.min(2) > 234)); ute = np.isin(lab, np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) & (lab > 0)
    lab, n = nd.label(nd.binary_opening(nd.binary_erosion(~ute, iterations=2), iterations=4)); stl = nd.sum(lab > 0, lab, range(1, n + 1)); ut = []
    for i in 1 + np.argsort(-stl)[:antal]:
        q = tuple(slice(max(v.start - 8, 0), v.stop + 8) for v in nd.find_objects(lab == i)[0]); ut.append((q, nd.binary_fill_holes(nd.binary_closing(np.pad(lab[q] == i, 6), iterations=4))[6:-6, 6:-6], stl[i - 1]))
    return ut, sorted(stl)[-antal - 1] if n > antal else 0
B.etiketter = etiketter
PUNKTER = {}; SIL = []; DOLD = {}; KANT0 = DL.kant
def kant(a, utan=None, gor=None): s = KANT0(a, None, DL.kant_ren); s[..., :3] = 255; SIL.append(s); return KANT0(a, np.ones(a.shape[:2], bool), DL.kant_ren)          # kant_ren rör inte teckningen: masken har redan tagit bort den vita kanten
def karta(k, fran, till): return lambda x, y: (till[0] + (x - fran[0]) * k, till[1] + (y - fran[1]) * k)          # förlagans px -> riggens 1024
def bit(k): return lambda x, y, rx, ry, till, s=1., **e: B.d(x * Q, y * Q, (rx * Q, ry * Q), till, k * s / Q, **e)          # bitens mitt och vridpunkt i arket, platsen i riggen, bitens skala mot förlagan
def rita(namn, st):
    """dockan i en pose, som filmen ritar den: siluetterna först, sedan delarna. st['ut'] = den andra formen (utfälld, sträckt)"""
    st = dict(st); ut = st.pop('ut', 0); bort = DOLD[namn][ut]; s = DL.Docka(H / namn, namn); D = s.R['delar']; bak = Image.new('RGBA', (1024, 1024)); s.R['lager'] = [k for k in s.R['lager'] if k not in bort]
    for k in s.R['lager']:
        im = Image.open(H / namn / f'cut/{namn}-kant-{k}.png'); im = im.rotate(st[k], center=D[k]['vridpunkt'], resample=Image.BICUBIC) if st.get(k) else im; bak.alpha_composite(im)
    bak.alpha_composite(s.rita(st)); return bak
def bygg(namn):
    SIL.clear(); DL.kant = kant; setattr(B, namn, globals()[namn]); B.bygg(namn); DL.kant = KANT0; S = json.loads((H / namn / 'lager-spec.json').read_text())
    for k, s in zip(S['delar'], SIL): Image.fromarray(s).save(H / namn / f'cut/{namn}-kant-{k}.png', optimize=True)
    (H / namn / 'punkter.json').write_text(json.dumps({a: [round(v, 1) for v in p] for a, p in PUNKTER[namn].items()}) + '\n')
    b = Image.new('RGB', (1024 * len(S['poser']), 1024), '#6f9f8a')
    for i, p in enumerate(S['poser']): v = rita(namn, p); b.paste(v, (i * 1024, 0), v)
    b.save(H / namn / 'prov.jpg', quality=92)
def svala():
    k = .468; P = karta(k, (1200, 720), (512, 600)); D_ = bit(k)          # låg i rutan, så att den lyfta vingen får plats ovanför
    ben = lambda x, y, **e: D_(1835, 1180, 1838, 1070, P(x, y), 1.2, bit='ben', **e)
    ut = lambda x, y, s, **e: D_(1200, 1170, 1010, 1410, P(x, y), s, bit='vinge-ut', **e)
    D = {'vinge-ut-bort': ut(900, 760, 1.36, vrid=16, mork=.8), 'stjart': D_(1810, 400, 1580, 365, P(1470, 1040), 1.36, vrid=-17), 'ben-bort': ben(1010, 1180, mork=.86), 'ben': ben(1150, 1190), 'kropp': D_(1070, 445, 1070, 445, P(1057, 830), 1.44),
         'huvud': D_(362, 383, 470, 470, P(800, 590), 1.38), 'vinge': D_(447, 1190, 290, 980, P(935, 740), 1.25, vrid=22), 'vinge-ut': ut(1060, 770, 1.45)}
    PUNKTER['svala'] = dict(fot=P(1035, 1415), nabb=P(355, 485)); DOLD['svala'] = (('vinge-ut', 'vinge-ut-bort'), ('vinge',))
    return D, dict(lager=list(D), kant=4, sjalvkant={a: [b for b in D if b != a] for a in D}, ansikte=dict(pa='huvud', oga=[.37, .4, .072], kind=[.52, .7, .06]), poser=[{}, {'ut': 1}, {'huvud': 9, 'stjart': 9, 'bl': 0}])
def hager():
    k = .62; P = karta(k, (1082, 845), (560, 512)); D_ = bit(k); bas = (935, 725); L = 580 * 1.05; a = np.radians(13); spets = (bas[0] - L * np.cos(a), bas[1] + L * np.sin(a))          # den raka halsen vilar som i hugget: snett ner åt vänster
    ben = lambda x, y, s, **e: D_(1950, 1210, 1940, 935, P(x, y), s, bit='ben', **e)
    D = {'ben-bort': ben(1150, 935, .98, mork=.84), 'stjart': D_(1270, 1365, 1185, 1295, P(1570, 830)), 'ben': ben(1262, 950, 1.), 'hals': D_(1330, 360, 1470, 560, P(1040, 775), 1.3, vrid=-7), 'hals-ut': D_(1925, 420, 1925, 690, P(*bas), 1.05, vrid=103), 'kropp': D_(1037, 855, 1200, 960, P(1443, 828)),
         'vinge': D_(506, 1258, 320, 1190, P(1100, 640)), 'huvud': D_(437, 277, 573, 351, P(905, 345), 1.04)}
    PUNKTER['hager'] = dict(fot=P(1240, 1530), nabb=P(412, 300), spets=P(*spets)); DOLD['hager'] = (('hals-ut',), ('hals',))
    return D, dict(lager=list(D), kant=4, sjalvkant={a: [b for b in D if b != a] for a in D}, ansikte=dict(pa='huvud', oga=[.56, .44, .036], kind=[.66, .62, .032]), poser=[{}, {'huvud': 9, 'vinge': 4, 'bl': 0}, {'ut': 1}])
if __name__ == '__main__': [bygg(n) for n in sys.argv[1:] or ('svala', 'hager')]
