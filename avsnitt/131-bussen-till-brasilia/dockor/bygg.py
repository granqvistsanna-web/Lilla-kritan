#!/usr/bin/env python3
"""Brasilias två dockor och fågeln (131): python3 dockor/bygg.py [tukan kapybara fagel]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg; fagel -> fagel.png, punkter.json. Klippningen och bygget är havets (120), som i 124 och 129.
Ingen vit kant inne i djuret (Sanna 27/12): delarna klipps utan vit kant (cut/<djur>-<del>.png), och varje dels vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak bakom hela djuret med samma vridning.
Måtten: d(mitten på arket, vridpunkten på arket, vridpunkten i riggen, skalan) i 690-rutor på arket; P() är förlagan i en 937,5 px bred bild."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('B', H.parents[1] / '120-bussen-till-havet/dockor/bygg.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B); B.H = H; d = B.d; DL = B.DL
ARK = {'tukan': 'ark-v2.jpeg', 'kapybara': 'ark-v2.jpeg'}
def stor(f): im = Image.open(f).convert('RGB'); return np.asarray(im.resize((2400, round(im.height * 2400 / im.width)), Image.LANCZOS)).copy()
def hals(J):
    """kapybarans kropp är urgröpt under huvudet i arket: halsen fylls, så att inget glipar när huvudet vrids. Huvudet ligger i vägen och flyttas först till en tom yta på arket"""
    from PIL import ImageDraw
    im = Image.fromarray(J); q = 2400 / 937.5; r = [round(v * q) for v in (48, 36, 366, 268)]; huv = im.crop(r); im.paste(im.getpixel((8, 8)), r); im.paste(huv, (round((48 + 562) * q), round(8 * q))); ImageDraw.Draw(im).polygon([(x * q, y * q) for x, y in ((303, 284), (312, 232), (346, 182), (398, 158), (450, 156), (481, 172), (500, 215), (480, 300), (400, 350), (320, 330))], fill=im.getpixel((round(520 * q), round(380 * q)))); g = ImageDraw.Draw(im); g.polygon([(x * q, y * q) for x, y in ((455, 140), (520, 140), (520, 226), (511, 212), (497, 196), (470, 176))], fill=im.getpixel((8, 8))); return np.asarray(im).copy()          # nackens spets rundas av
def ark(namn):
    J = stor(H / namn / 'original' / ARK[namn])
    if namn == 'tukan': g = J.astype(int); m = (g[..., 0] - g[..., 2] > 11) & (g[..., 1] - g[..., 2] > 6) & (g[..., 0] > 215); J[m] = (g[m] * [.985, .98, .965]).astype('uint8')          # haklappens gräddvita räknades delvis som vit kant
    if namn == 'kapybara': J = hals(J)
    Image.fromarray(J).save(H / namn / 'dockark.png'); return J
B.ark = ark
PUNKTER = {}; SIL = []; KANT0 = DL.kant
def kant(a, utan=None, gor=None): s = KANT0(a, None, gor); s[..., :3] = 255; SIL.append(s); return KANT0(a, np.ones(a.shape[:2], bool), gor)
def karta(k, mitt):
    """förlagans 920-ruta -> riggens 1024"""
    return lambda x, y: (512 + (x - mitt[0]) * k, 512 + (y - mitt[1]) * k)
def rita(namn, st):
    """dockan i en pose, som filmen ritar den: siluetterna först, sedan delarna"""
    s = DL.Docka(H / namn, namn); D = s.R['delar']; bak = Image.new('RGBA', (1024, 1024))
    for k in s.R['lager']:
        im = Image.open(H / namn / f'cut/{namn}-kant-{k}.png'); im = im.rotate(st[k], center=D[k]['vridpunkt'], resample=Image.BICUBIC) if st.get(k) else im; f = s.R['kopplad'].get(k); im = im.rotate(st[f], center=D[f]['vridpunkt'], resample=Image.BICUBIC) if f and st.get(f) else im; bak.alpha_composite(im)
    bak.alpha_composite(s.rita(st)); return bak
def bygg(namn):
    SIL.clear(); DL.kant = kant; setattr(B, namn, globals()[namn]); B.bygg(namn); DL.kant = KANT0; S = json.loads((H / namn / 'lager-spec.json').read_text())
    for k, s in zip(S['delar'], SIL): Image.fromarray(s).save(H / namn / f'cut/{namn}-kant-{k}.png', optimize=True)
    if namn == 'kapybara':          # fåglarnas fötter: precis på pälsens överkant (6 px in i linjen), avläst ur bilden
        for p, del_ in (('rygg', 'kropp'), ('bak', 'kropp'), ('hjassa', 'huvud')): x = round(PUNKTER[namn][p][0]); a = np.asarray(Image.open(H / namn / f'cut/{namn}-{del_}.png'))[..., 3]; PUNKTER[namn][p] = (x, int(np.nonzero(a[:, x] > 128)[0][0]) + 6)
    (H / namn / 'punkter.json').write_text(json.dumps({a: [round(v, 1) for v in p] for a, p in PUNKTER[namn].items()}) + '\n')
    b = Image.new('RGB', (1024 * len(S['poser']), 1024), '#6f9f8a')
    for i, p in enumerate(S['poser']): v = rita(namn, p); b.paste(v, (i * 1024, 0), v)
    b.save(H / namn / 'prov.jpg', quality=92)
def tukan():
    """ark-v2: näbben i två halvor. Benen och stjärten ligger bakom kroppen, vingen överst som i förlagan"""
    k = 1.25; P = karta(k, (468, 362)); D_ = lambda m, rot, till, s, **e: d(*m, rot, P(*till), s * k, **e)
    ben = lambda dx, dy, **e: D_((601, 405), (613, 375), (520 + dx, 506 + dy), 1.41, bit='ben', **e)
    D = {'stjart': D_((428, 436), (365, 418), (645, 478), 1.5, vrid=-12), 'ben-bort': ben(-66, -20, mork=.84), 'ben': ben(0, 0), 'kropp': D_((176, 292), (176, 440), (318 + 134 * 1.31, 531), 1.31),
         'huvud': D_((324, 118), (345, 178), (570 - 58 * 1.4, 82 + 136 * 1.4), 1.4), 'nabb-under': D_((543, 200), (640, 186), (408 - 8 * 1.443, 184 + 4 * 1.443), 1.443), 'nabb-over': D_((543, 95), (640, 95), (408 - 8 * 1.443, 93 + 52 * 1.443), 1.443), 'vinge': D_((431, 301), (375, 265), (485, 305), 1.365, vrid=-12)}
    PUNKTER['tukan'] = dict(fot=P(500, 637), tipp=P(116, 236), rot=P(392, 192))
    alla = lambda x: [q for q in D if q != x]
    return D, dict(lager=list(D), kant=4, sjalvkant={x: alla(x) for x in D}, kopplad={'nabb-under': 'huvud', 'nabb-over': 'huvud'}, ansikte=dict(pa='huvud', oga=[.47, .38, .062], kind=[.55, .62, .07]),
        poser=[{}, {'huvud': -52, 'nabb-over': -9, 'nabb-under': 6, 'stjart': -7}, {'huvud': 26, 'stjart': 8, 'vinge': 8, 'bl': 0}])
def kapybara():
    """ark-v2, sittande som förlagan. Frambenet och låret står stilla på marken, framför kroppen; de bortre är samma bitar, mörkare"""
    k = 1.5; q = 690 / 937.5; P = karta(k, (467, 350)); D_ = lambda m, rot, till, s, **e: d(m[0] * q, m[1] * q, (rot[0] * q, rot[1] * q), P(*till), s * k / q, **e)
    fram = lambda dx, dy, **e: D_((203, 522), (215, 440), (439 + dx, 415 + dy), 1.12, bit='ben-fram', **e); lar = lambda dx, dy, **e: D_((795, 548), (825, 530), (640 + dx, 517 + dy), 1.1, bit='lar', **e); ora = lambda dx, dy, **e: D_((432, 92), (425, 112), (436 + dx, 118 + dy), 1.02, bit='ora', **e)
    D = {'ora-bort': ora(-46, -25, mork=.82), 'ben-fram-bort': fram(-70, -22, mork=.8), 'lar-bort': lar(-34, -20, mork=.8), 'kropp': D_((525, 420), (590, 600), (584, 612), 1.05), 'ben-fram': fram(0, 0), 'lar': lar(0, 0), 'huvud': D_((208 + 562, 153 - 28), (290 + 562, 190 - 28), (180 + 225 * 1.02, 80 + 135 * 1.02), 1.02), 'ora': ora(0, 0)}
    PUNKTER['kapybara'] = dict(fot=P(480, 648), rygg=P(560, 262), bak=P(655, 330), hjassa=P(330, 84))
    alla = lambda x: [q for q in D if q != x]
    return D, dict(lager=list(D), kant=4, sjalvkant={x: alla(x) for x in D}, kopplad={'ora': 'huvud', 'ora-bort': 'huvud'}, ansikte=dict(pa='huvud', oga=[.4, .36, .045], kind=[.5, .62, .06], mun=[.13, .72, .13]),
        poser=[{}, {'huvud': 16, 'ora': -12}, {'huvud': -9, 'ora': 6, 'bl': 0}])
def fagel():
    """den lilla fågeln, variant 1: en enda bild med vit kant bara runt om. Ögat ritas i kod: (x, y, radie) och fötterna i andelar av bilden"""
    J = stor(H / 'fagel/original/fagel-v1.jpeg'); DL.KANT = 7; DL.kant = KANT0; (r, m, _), = B.etiketter(J.astype(int), 1)[0]; h = 760
    ut = Image.fromarray(KANT0(DL.lagg(Image.fromarray(np.dstack([J[r], m * 255]).astype(np.uint8)), dict(hojd=h, fast=[0, 0], plats=[40, 40])))); ut = ut.crop(ut.getchannel('A').getbbox()); ut.save(H / 'fagel/fagel.png', optimize=True)
    (H / 'fagel/punkter.json').write_text(json.dumps(dict(FAGEL_OGA=[.247, .2, .04], FAGEL_FOT=[.405, .965])) + '\n'); print('fagel', ut.size)
if __name__ == '__main__':
    for n in sys.argv[1:] or ('tukan', 'kapybara', 'fagel'): fagel() if n == 'fagel' else bygg(n)
