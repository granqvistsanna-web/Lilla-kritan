#!/usr/bin/env python3
"""Oslos två dockor (136): python3 dockor/bygg.py [radjur domherre]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är Tokyos (129) och havets (120), som i 132.
Ingen vit kant inne i djuret (Sanna 27/12): delarna klipps utan vit kant, och varje dels vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak.
Måtten i P() är lästa i förlagan i 830 px bredd, och i D_() i arket i 830 px bredd."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('T', H.parents[1] / '129-bussen-till-tokyo/dockor/bygg.py'); T = importlib.util.module_from_spec(sp); sp.loader.exec_module(T); T.H = T.B.H = H; d = T.d
T.ARK = {'radjur': 'ark-v1.jpeg', 'domherre': 'ark-v1.jpeg'}; q = 690 / 830
def hjalp(k, mitt):
    X = T.karta(k, (mitt[0] * q, mitt[1] * q)); P = lambda x, y: X(x * q, y * q)
    return P, lambda x, y, rx, ry, px, py, s=1., **e: d(x * q, y * q, (rx * q, ry * q), P(px, py), k * s, **e)
ARK = T.ark
def ark(namn):
    J = ARK(namn)
    if namn == 'radjur':          # benen blev orange: samma gråbruna som kroppen, lite varmare och mörkare
        J = J.copy(); k = 2400 / 830; r = np.s_[round(222 * k):, round(370 * k):]; c = J[r].astype(float); v = np.clip((c[..., 0] - c[..., 2] - 28) / 34, 0, 1)[..., None]; J[r] = np.clip(c * (1 - v) + c * np.array([.885, 1.045, 1.29]) * v, 0, 255).astype(np.uint8)
        # kroppen byts mot en med hel, rund bringa (Sanna 28/12: "neck should be behind body"): den gamla var spetsig till vänster, så halsen måste ligga utanpå
        g = tuple(int(v) for v in J[4, 4]); im = Image.fromarray(J); r = ImageDraw.Draw(im); r.rectangle([round(447 * k), 0, J.shape[1], round(223 * k)], fill=g); r.rectangle([round(447 * k), 0, round(684 * k), round(236 * k)], fill=g); N = Image.open(H / namn / 'original/kropp-v3.jpeg').convert('RGB'); n = np.asarray(N).astype(int); m = np.abs(n - n[4, 4]).sum(2) > 150; m = nd.binary_fill_holes(m); inat = nd.distance_transform_edt(m); q = np.asarray(N).copy(); vit = (n.min(2) > 222) & (inat > 20) & (np.arange(n.shape[1]) > .8 * n.shape[1]); q[vit] = (244, 236, 220); linje = (inat > 25) & (inat < 34) & (nd.binary_dilation(vit, iterations=9) | (n.min(2) > 112)); q[linje] = (110, 84, 72); N = Image.fromarray(q)          # spegeln blir gräddvit med kontur: annars klipps den bort med den vita kanten
        ys, xs = np.nonzero(m); N = N.crop((xs.min() - 14, ys.min() - 14, xs.max() + 15, ys.max() + 15)); im.paste(N.resize((round(322 * k), round(192 * k)), Image.LANCZOS), (round(470 * k), round(24 * k))); J = np.asarray(im).copy()
        Image.fromarray(J).save(H / namn / 'dockark.png')
    return J
T.ark = T.B.ark = ark
def radjur():
    """huvudet och halsen är en bit, bakom kroppen, och vrids i bogen (270, 330 på arket), så att nosen når marken. Kroppen ligger över halsens fäste"""
    P, D_ = hjalp(1.62, (420, 190)); bog = (375, 232); s = .9; h = lambda x, y: (bog[0] + s * (x - 270), bog[1] + s * (y - 330))
    fram = lambda x, y, **e: D_(415, 350, 416, 302, x, y, bit='ben-fram', **e); bak = lambda x, y, **e: D_(745, 330, 740, 282, x, y, bit='ben-bak', **e)
    D = {'ben-bak-bort': bak(516, 266, mork=.84), 'ben-fram-bort': fram(352, 292, mork=.84), 'ora-bort': D_(402, 183, 402, 232, *h(158, 58), .95), 'huvud': D_(192, 226, 270, 330, *bog, s), 'ora': D_(337, 97, 302, 140, *h(188, 84), .95), 'kropp': D_(631, 120, 631, 120, 452, 238, 1.03), 'ben-bak': bak(558, 275), 'ben-fram': fram(396, 302)}
    T.PUNKTER['radjur'] = dict(fot=P(470, 431))
    return D, dict(lager=list(D), kant=4, sjalvkant={'ora-bort': ['huvud'], 'ben-bak-bort': ['kropp'], 'ben-fram-bort': ['kropp'], 'kropp': ['huvud', 'ben-fram', 'ben-bak'], 'ben-bak': ['kropp'], 'huvud': ['kropp'], 'ben-fram': ['kropp', 'huvud'], 'ora': ['huvud']},
        kopplad={'ora': 'huvud', 'ora-bort': 'huvud'}, ansikte=dict(pa='huvud', oga=[.235, .2, .04], kind=[.32, .305, .045]), poser=[{}])
def domherre():
    P, D_ = hjalp(1.9, (440, 235)); ben = lambda x, y, **e: D_(362, 385, 386, 350, x, y, .8, bit='ben', **e)
    D = {'stjart': D_(350, 253, 290, 232, 528, 300), 'ben-bort': ben(365, 358, mork=.84), 'ben': ben(427, 365), 'kropp': D_(630, 193, 630, 193, 387.5, 235, .925), 'huvud': D_(167, 121, 200, 165, 347, 153, .875), 'vinge': D_(160, 338, 95, 310, 407, 207, .967)}
    T.PUNKTER['domherre'] = dict(fot=P(390, 424))
    return D, dict(lager=list(D), kant=4, sjalvkant={'stjart': ['kropp'], 'ben-bort': ['kropp'], 'ben': ['kropp'], 'kropp': ['huvud', 'vinge'], 'huvud': ['kropp'], 'vinge': ['kropp']}, ansikte=dict(pa='huvud', oga=[.31, .36, .05], ring='#8d95a6', kind=[.56, .74, .05]), poser=[{}])
def prov(N, poser):
    """poserna som filmen ritar dem (grader åt höger, som i Rust): siluetterna först, sedan delarna, ansiktet på huvudet"""
    R = json.loads((H / N / f'{N}-rigg.json').read_text()); S = json.loads((H / N / 'lager-spec.json').read_text()); O = 200; fot = json.loads((H / N / 'punkter.json').read_text())['fot']; w = 1424; ut = Image.new('RGB', (w * len(poser), 1200), '#6f9f8a'); g0 = ImageDraw.Draw(ut)
    vrid = lambda im, g, c, dx, dy: im.rotate(-g, center=(c[0] + O, c[1] + O), translate=(dx, dy), resample=Image.BICUBIC)
    for i, v in enumerate(poser):
        a = Image.new('RGBA', (w, w)); led = lambda k: [(k, v.get(k))] * (k in v) + [(f, v[f]) for f in [S.get('kopplad', {}).get(k)] if f in v]
        def lagg(im, k):
            for n, (g, dx, dy) in led(k): im = vrid(im, g, R['delar'][n]['vridpunkt'], dx, dy)
            a.alpha_composite(im)
        for kant in ('kant-', ''):
            for k in R['lager']: im = Image.new('RGBA', a.size); im.paste(Image.open(H / N / f'cut/{N}-{kant}{k}.png').convert('RGBA'), (O, O)); lagg(im, k)
        f = S['ansikte']; y, x = np.nonzero(np.asarray(Image.open(H / N / f"cut/{N}-{f['pa']}.png").getchannel('A')) > 100); b, h = np.ptp(x), np.ptp(y); lag = Image.new('RGBA', a.size); g = ImageDraw.Draw(lag); r = f['oga'][2] * b; ox, oy = O + x.min() + f['oga'][0] * b, O + y.min() + f['oga'][1] * h
        if f.get('ring'): g.ellipse([ox - 1.28 * r, oy - 1.38 * r, ox + 1.28 * r, oy + 1.38 * r], fill=f['ring'])
        g.ellipse([ox - r, oy - 1.1 * r, ox + r, oy + 1.1 * r], fill='#2B2523'); g.ellipse([ox - .64 * r, oy - .72 * r, ox - .02 * r, oy - .1 * r], fill='white'); lagg(lag, f['pa'])
        g0.line([i * w, 1100, i * w + w, 1100], fill='#46685a', width=3); ut.paste(a, (i * w, 1100 - O - round(fot[1])), a)
    ut.save(H / N / 'prov.jpg', quality=92); print('prov', ut.size)
POSER = {'domherre': [{}, {'huvud': (-10, 0, 0), 'stjart': (-8, 0, 0), 'vinge': (6, 0, 0)}, {'huvud': (4, 14, 34), 'stjart': (-5, 0, 0)}], 'radjur': [{}, {'ben-fram': (32, 0, 0), 'huvud': (-6, 0, 0), 'ora': (8, 0, 0)}, {'huvud': (-84, 0, 0), 'ora': (6, 0, 0), 'ora-bort': (6, 0, 0)}]}
if __name__ == '__main__':
    for n in sys.argv[1:] or POSER: setattr(T, n, globals()[n]); T.bygg(n); prov(n, POSER[n])
