#!/usr/bin/env python3
"""Kapstadens två dockor (132): python3 dockor/bygg.py [parlhona klippgravling]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är Tokyos (129) och havets (120).
Ingen vit kant inne i djuret (Sanna 27/12): delarna klipps utan vit kant (cut/<djur>-<del>.png), och varje dels vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak bakom hela djuret.
Måtten i P() är lästa i förlagan i 830 px bredd, och i D_() i arket i 830 px bredd."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('T', H.parents[1] / '129-bussen-till-tokyo/dockor/bygg.py'); T = importlib.util.module_from_spec(sp); sp.loader.exec_module(T); T.H = T.B.H = H; d = T.d
T.ARK = {'parlhona': 'ark-v2.jpeg', 'klippgravling': 'ark-v1.jpeg'}; q = 690 / 830
def hjalp(k, mitt):
    X = T.karta(k, (mitt[0] * q, mitt[1] * q)); P = lambda x, y: X(x * q, y * q)
    return P, lambda x, y, rx, ry, px, py, s=1., **e: d(x * q, y * q, (rx * q, ry * q), P(px, py), k * s, **e)
def stang(a):
    """ytan med hål och prickar ifyllda"""
    c = a[..., :3].astype(int); v = (c.min(2) > 205) & (np.ptp(c, 2) < 34); f = (a[..., 3] > 128) & ~v; lab, n = nd.label(f); f = lab == 1 + np.argmax(nd.sum(f, lab, range(1, n + 1))); return f, nd.binary_fill_holes(f)
KANT = T.kant
def kant(a, utan=None, gor=None):
    """pärlhönans vita prickar inne i ytan är teckning, inte kant: de målas över när kanten räknas och läggs tillbaka efteråt"""
    f, hel = stang(a); prick = nd.binary_opening(hel & ~f, iterations=2)
    if prick.sum() < 400: return KANT(a, utan, gor)
    prick = nd.binary_dilation(prick, iterations=5) & nd.binary_erosion(hel, iterations=3); _, (y, x) = nd.distance_transform_edt(prick, return_indices=True); b = a.copy(); b[..., :3] = np.where(prick[..., None], a[y, x, :3], a[..., :3])
    ut = KANT(b, utan, gor); m = nd.gaussian_filter(prick.astype(float), 1)[..., None] * (ut[..., 3:] > 250); ut[..., :3] = (ut[..., :3] * (1 - m) + a[..., :3] * m).astype(np.uint8); return ut
T.kant = kant; ARK = T.ark
def ark(namn):
    J = ARK(namn)
    if namn == 'parlhona':          # halsens nedre hörn fram bort, så att det inte sticker ut framför bröstet
        im = Image.fromarray(J); k = 2400 / 830; g = ImageDraw.Draw(im); g.polygon([(x * k, y * k) for x, y in [(90, 258), (121, 258), (160, 330), (90, 330)]], fill=tuple(int(v) for v in J[4, 4])); J = np.asarray(im).copy()
        r = np.s_[500:672, 250:425]; c = J[r].astype(int); y, x = np.mgrid[500:672, 250:425]; kvar = ((c[..., 0] - c[..., 1] > 75) & (c[..., 1] < 150)) | (c[..., 2] - c[..., 0] > 25)          # haklappen hänger direkt mot halsen: den vita kanten och skuggan runt den bort
        hals = (x > 345) & (y - 625 < (x - 345) * 30 / 42); J[r] = np.where(kvar[..., None], c, np.where(hals[..., None], np.array([160, 190, 224]), J[4, 4])).astype(np.uint8); Image.fromarray(J).save(H / namn / 'dockark.png')
    if namn == 'klippgravling': J = J.copy(); J[BOLL_RUTA] = J[4, 4]; Image.fromarray(J).save(H / namn / 'dockark.png')          # bollen är ingen del av dockan
    return J
T.ark = T.B.ark = ark
def parlhona():
    P, D_ = hjalp(1.72, (425, 300)); ben = lambda x, y, **e: D_(553, 500, 553, 440, x, y, 1.05, bit='ben', **e)
    D = {'ben-bort': ben(392, 440, mork=.84), 'ben': ben(448, 446), 'huvud': D_(146, 176, 172, 290, 260, 292), 'kropp': D_(532, 210, 532, 210, 458, 292, 1.034), 'vinge': D_(241, 462, 150, 420, 385, 262, .98)}
    T.PUNKTER['parlhona'] = dict(fot=P(415, 602), hoft=P(448, 446))
    return D, dict(lager=list(D), kant=4, sjalvkant={'ben-bort': ['kropp'], 'ben': ['kropp'], 'huvud': ['kropp'], 'kropp': ['huvud', 'vinge'], 'vinge': ['kropp']}, ansikte=dict(pa='huvud', oga=[.445, .33, .075], kind=[.62, .45, .075]),
        poser=[{}, {'huvud': 5, 'ben': 30, 'ben-bort': -30, 'vinge': -4}, {'huvud': -40, 'ben': -34, 'bl': 0}])
def klippgravling():
    """arket v1, i förlaga c:s ställning. Örat följer huvudet; bollen på samma ark är stenen den ligger som (boll())"""
    P, D_ = hjalp(1.65, (391, 363)); fram = lambda x, y, **e: D_(137, 471, 143, 414, x, y, .951, bit='ben-fram', **e); bak = lambda x, y, **e: D_(332, 469, 335, 409, x, y, 1.015, bit='ben-bak', **e)
    D = {'ben-fram-bort': fram(316, 410, mork=.84), 'ben-bak-bort': bak(498, 391, mork=.84), 'kropp': D_(599, 168, 599, 168, 466, 332, 1.297), 'ben-fram': fram(367, 429), 'ben-bak': bak(564, 408), 'huvud': D_(187, 178, 295, 194, 325, 277, 1.024), 'ora': D_(386, 300, 367, 317, 294, 201, 1.05)}
    T.PUNKTER['klippgravling'] = dict(fot=P(440, 577))
    return D, dict(lager=list(D), kant=4, sjalvkant={'ben-fram-bort': ['kropp'], 'ben-bak-bort': ['kropp'], 'kropp': ['huvud', 'ben-fram', 'ben-bak'], 'ben-fram': ['kropp'], 'ben-bak': ['kropp'], 'huvud': ['kropp'], 'ora': ['huvud']}, kopplad={'ora': 'huvud'}, ansikte=dict(pa='huvud', oga=[.37, .40, .062], kind=[.56, .74, .07]), poser=[{}])
BOLL_RUTA = np.s_[930:1760, 1330:2290]          # bollen på arket i 2400 px bredd
def boll():
    """den hopkurade klippgrävlingen, en enda bild med vit kant runt om, vänd så att den tittar åt samma håll som djuret -> dockor/klippgravling/boll.png"""
    J = T.stor(H / 'klippgravling/original' / T.ARK['klippgravling'])[BOLL_RUTA].copy(); m = T.B.etiketter(J.astype(int), 1)[0][0]; r, mask, _ = m; T.DL.KANT = 4
    ut = Image.fromarray(T.KANT0(T.DL.lagg(Image.fromarray(np.dstack([J[r], mask * 255]).astype(np.uint8)), dict(hojd=720, fast=[0, 0], plats=[40, 40])))); ut = ut.crop(ut.getchannel('A').getbbox()).transpose(Image.FLIP_LEFT_RIGHT); ut.save(H / 'klippgravling/boll.png', optimize=True); print('boll', ut.size)
def prov():
    """klippgrävlingen i vila, när den sträcker sig och när den ligger platt, med samma glid och vridningar som ka_lage i stopp/src/kapstaden.rs (HUK och PLATT ur lager/matt.json), och bollen bredvid"""
    N = 'klippgravling'; R = json.loads((H / N / f'{N}-rigg.json').read_text()); M = json.loads((H.parent / 'lager/matt.json').read_text()); L = M['PLATT']; fot = T.PUNKTER[N]['fot'] if N in T.PUNKTER else json.loads((H / N / 'punkter.json').read_text())['fot']; O = 200
    HK, S = M['HUK'], M['STRACK']; bort = lambda v, gf, gb: {**v, 'ben-fram-bort': (v['ben-fram'][0] + gf, *v['ben-fram'][1:]), 'ben-bak-bort': (v['ben-bak'][0] + gb, *v['ben-bak'][1:])}
    huk = bort({'kropp': (0, 0, HK[0]), 'huvud': (HK[1], 0, HK[0]), 'ben-fram': (HK[2], 0, HK[0]), 'ben-bak': (HK[3], 0, HK[4])}, 6, 6)
    strack = bort({'kropp': (0, 0, S[0]), 'huvud': (S[1], 0, S[0]), 'ben-fram': (S[2], 0, S[4]), 'ben-bak': (S[3], 0, S[5])}, 0, 0)
    platt = bort({'kropp': (0, 0, L[0]), 'huvud': (L[3], L[1], L[2]), 'ben-fram': (L[4], L[8], L[6]), 'ben-bak': (L[5], L[9], L[7])}, -5, 5)
    def rita(v):
        ark_ = Image.new('RGBA', (1024 + 2 * O, 1024 + 2 * O)); f = lambda im, g, c, dx, dy: im.rotate(-g, center=(c[0] + O, c[1] + O), translate=(dx, dy), resample=Image.BICUBIC)
        for kant_ in (True, False):
            for k in R['lager']:
                im = Image.new('RGBA', ark_.size); im.paste(Image.open(H / N / f"cut/{N}-{'kant-' if kant_ else ''}{k}.png").convert('RGBA'), (O, O))
                for q in ((k, 'huvud') if k == 'ora' else (k,)):
                    g, dx, dy = v.get(q, (0, 0, 0)); im = f(im, g, R['delar'][q]['vridpunkt'], dx, dy)
                ark_.alpha_composite(im)
        a = json.loads((H / N / 'lager-spec.json').read_text())['ansikte']; h = np.asarray(Image.open(H / N / f'cut/{N}-huvud.png').getchannel('A')); y, x = np.nonzero(h > 100); lag = Image.new('RGBA', ark_.size); g = ImageDraw.Draw(lag); r = a['oga'][2] * (x.max() - x.min()); ox = O + x.min() + a['oga'][0] * (x.max() - x.min()); oy = O + y.min() + a['oga'][1] * (y.max() - y.min())
        g.ellipse([ox - r, oy - 1.1 * r, ox + r, oy + 1.1 * r], fill='#2B2523'); g.ellipse([ox - .64 * r, oy - .72 * r, ox - .02 * r, oy - .1 * r], fill='white'); q = v.get('huvud', (0, 0, 0)); ark_.alpha_composite(f(lag, q[0], R['delar']['huvud']['vridpunkt'], q[1], q[2]))
        return ark_
    b = Image.open(H / N / 'boll.png'); k = M['BOLL_H'] / M['KLIPP_HOJD'] * R_hojd(R, N) / b.height; b = b.resize((round(b.width * k), round(b.height * k)), Image.LANCZOS); ox, oy, r = M['BOLL_OGA']; ox, oy, r = ox * b.width, oy * b.height, r * b.height; g = ImageDraw.Draw(b); g.ellipse([ox - r, oy - 1.1 * r, ox + r, oy + 1.1 * r], fill='#2B2523'); g.ellipse([ox - .64 * r, oy - .69 * r, ox - .02 * r, oy - .07 * r], fill='white')
    bilder = [b, rita(huk), rita({}), rita(strack), rita(platt)]; w, h = 1200, 860; ut = Image.new('RGB', (w * 3, h * 2), '#6f9f8a'); g = ImageDraw.Draw(ut)
    for i, b in enumerate(bilder):          # strecket är stenens yta
        x, y = i % 3 * w, i // 3 * h + 760; g.line([x, y, x + w, y], fill='#46685a', width=3); ut.paste(b, (x + 600 - b.width // 2, y - b.height) if i == 0 else (x - 110, y - O - round(fot[1])), b)
    ut.save(H / N / 'prov.jpg', quality=92); print('prov', ut.size)
def R_hojd(R, N):
    """djurets höjd i riggens px, från örats topp till foten"""
    y = [np.nonzero(np.asarray(Image.open(H / N / f'cut/{N}-{k}.png').getchannel('A')).max(1) > 100)[0] for k in R['lager']]; return max(v.max() for v in y) - min(v.min() for v in y)
globals_ = {'parlhona': parlhona, 'klippgravling': klippgravling}
if __name__ == '__main__':
    for n in sys.argv[1:] or globals_:
        setattr(T, n, globals_[n]); T.bygg(n)
        if n == 'klippgravling': boll(); prov()
