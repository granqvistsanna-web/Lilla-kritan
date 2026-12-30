#!/usr/bin/env python3
"""Polens två dockor (141): python3 dockor/bygg.py [stork visent]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är Tokyos (129) och havets (120), som i 134.
Ingen vit kant inne i djuret (Sanna 27/12): delarna klipps utan vit kant, och varje dels vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak.
Måtten är lästa i arket och i förlagan b, båda i 950 px bredd."""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('T', H.parents[1] / '129-bussen-till-tokyo/dockor/bygg.py'); T = importlib.util.module_from_spec(sp); sp.loader.exec_module(T); T.H = T.B.H = H; d = T.d
T.ARK = {'stork': 'ark-v1.jpeg', 'visent': 'ark-v2.jpeg'}; q = 690 / 950
def hjalp(k, mitt):
    P = lambda x, y: (512 + (x - mitt[0]) * k, 512 + (y - mitt[1]) * k)
    return P, lambda x, y, rx, ry, px, py, s=1., **e: d(x * q, y * q, (rx * q, ry * q), P(px, py), k * s / q, **e)
ARK = T.ark
def ark(namn):
    """visentens horn och öra är egna klistermärken på arket: den vita kanten mellan dem och huvudet får huvudets bruna färg, så att allt blir en bit"""
    J = ARK(namn)
    if namn != 'visent': return J
    k = J.shape[1] / 950; m = Image.new('L', J.shape[1::-1]); g = ImageDraw.Draw(m)
    for p in ([(211, 57), (222, 57), (217, 85), (200, 97), (225, 118), (238, 112), (233, 119), (215, 131), (195, 131), (180, 110), (180, 88), (200, 75)], [(204, 133), (210, 133), (225, 148), (239, 152), (239, 160), (225, 159), (203, 151)]): g.polygon([(x * k, y * k) for x, y in p], fill=255)
    v = J.astype(int); vit = nd.binary_dilation((v.min(2) > 170) & (v.max(2) - v.min(2) < 24) & (v.min(2) > 214), iterations=3) & (np.asarray(m) > 0); brun = (v[..., 0] > v[..., 2] + 28) & (v[..., 0] > v[..., 1] + 14) & ~vit
    _, (y, x) = nd.distance_transform_edt(~brun, return_indices=True); f = nd.gaussian_filter(J[y, x].astype(float), (3, 3, 0)); J = J.copy(); J[vit] = f[vit]; Image.fromarray(J).save(H / namn / 'dockark.png'); return J
T.ark = T.B.ark = ark
def stork():
    """benen är mycket längre än i förlagan (manus: "långa, röda ben"). Näbbens underdel ligger gömd bakom näbben och vrids när storken klapprar"""
    P, D_ = hjalp(1.4, (500, 370)); ben = lambda x, y, **e: D_(872, 270, 884, 70, x, y, .78, bit='ben', **e)
    D = {'ben-bort': ben(528, 360, mork=.84), 'ben': ben(582, 370), 'nabb': D_(265, 425, 372, 374, 374, 131, .78), 'huvud': D_(205, 190, 290, 300, 440, 302), 'kropp': D_(620, 150, 585, 150, 560, 300), 'vinge': D_(617, 405, 500, 370, 503, 265)}
    T.PUNKTER['stork'] = dict(fot=P(570, 703), nabb=P(205, 220), hoft=P(570, 380))
    return D, dict(lager=list(D), kant=4, sjalvkant={'ben-bort': ['kropp'], 'ben': ['kropp'], 'nabb': ['huvud'], 'huvud': ['kropp', 'nabb'], 'kropp': ['huvud', 'vinge'], 'vinge': ['kropp']}, kopplad={'nabb': 'huvud'}, ansikte=dict(pa='huvud', oga=[.70, .165, .036], kind=[.80, .27, .045]),
        poser=[{}, {'nabb': 13, 'vinge': 5}, {'vinge': -6, 'ben': 10, 'ben-bort': -10}])
def visent():
    P, D_ = hjalp(1.5, (505, 278)); fram = lambda x, y, **e: D_(124, 412, 124, 350, x, y, bit='ben-fram', **e); bak = lambda x, y, **e: D_(290, 382, 290, 310, x, y, bit='ben-bak', **e)
    D = {'svans': D_(872, 403, 855, 332, 782, 178), 'ben-bak-bort': bak(630, 301, mork=.8), 'ben-fram-bort': fram(392, 337, mork=.8), 'ben-bak': bak(695, 311), 'ben-fram': fram(452, 347), 'kropp': D_(621, 210, 621, 210, 558, 230), 'huvud': D_(161, 166, 225, 150, 360, 227)}
    T.PUNKTER['visent'] = dict(fot=P(560, 500), mule=P(205, 300))
    return D, dict(lager=list(D), kant=4, sjalvkant={'svans': ['kropp'], **{k: ['kropp'] for k in ('ben-bak-bort', 'ben-fram-bort', 'ben-bak', 'ben-fram')}, 'kropp': ['huvud'], 'huvud': ['kropp']}, ansikte=dict(pa='huvud', oga=[.47, .43, .045], kind=[.62, .60, .055]),
        poser=[{}, {'huvud': 9, 'svans': 9, 'ben-fram': 9, 'ben-bak': -9, 'ben-fram-bort': -9, 'ben-bak-bort': 9}, {'huvud': -9, 'svans': -9, 'bl': 0}])
if __name__ == '__main__':
    for n in sys.argv[1:] or ('stork', 'visent'): setattr(T, n, globals()[n]); T.bygg(n)
