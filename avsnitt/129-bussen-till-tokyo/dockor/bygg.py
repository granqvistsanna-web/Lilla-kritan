#!/usr/bin/env python3
"""Tokyos två dockor (129): python3 dockor/bygg.py [karp fagel rygg tva]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg; rygg -> lager/fagel-rygg.png; tva -> lager/karp-vit.png och karp-gul.png. Klippningen och bygget är havets (120), som i 124.
Ingen vit kant inne i djuret (Sanna 27/12), som 127: delarna klipps utan vit kant (cut/<djur>-<del>.png), och varje dels vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak bakom hela djuret med samma vridning.
Karpens mun och fågelns vita ring runt ögat ritas i kod (stopp/src/tokyo.rs)."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('B', H.parents[1] / '120-bussen-till-havet/dockor/bygg.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B); B.H = H; d = B.d; DL = B.DL
ARK = {'karp': 'ark-v1.jpeg', 'fagel': 'ark-v1.jpeg'}
def stor(f): im = Image.open(f).convert('RGB'); return np.asarray(im.resize((2400, round(im.height * 2400 / im.width)), Image.LANCZOS)).copy()
def ark(namn): J = stor(H / namn / 'original' / ARK[namn]); J = utan_tommar(J) if namn == 'karp' else J; Image.fromarray(J).save(H / namn / 'dockark.png'); return J
B.ark = ark
def utan_tommar(J):
    """karpens skäggtömmar såg ut som tänder i bilden: magens linje dras rakt förbi dem (punkterna är lästa i arket, 3 gånger förstorat)"""
    from PIL import ImageDraw, ImageFilter
    im = Image.fromarray(J); P = lambda q: [(230 + x / 3, 980 + y / 3) for x, y in q]; mage = [(222, 200), (255, 238), (330, 290), (395, 330), (460, 366), (560, 414), (640, 452)]
    lag = im.copy(); g = ImageDraw.Draw(lag); g.polygon(P(mage + [(690, 560), (690, 720), (120, 720), (130, 270)]), fill=im.getpixel((300, 1270))); g.polygon(P(mage + [(610, 540), (430, 470), (290, 390), (160, 290)]), fill=(255, 255, 255))
    g.polygon(P([(440, 225), (600, 225), (600, 425), (560, 405), (440, 350)]), fill=im.getpixel((470, 1080))); g.line(P(mage), fill=(163, 143, 126), width=10, joint='curve')
    m = Image.new('L', im.size); ImageDraw.Draw(m).polygon(P([(236, 214), (440, 340), (440, 220), (600, 220), (600, 430), (640, 452), (690, 600), (690, 720), (150, 720), (150, 300), (215, 300)]), fill=255); im.paste(lag.filter(ImageFilter.GaussianBlur(1)), mask=m.filter(ImageFilter.GaussianBlur(2))); return np.asarray(im).copy()
PUNKTER = {}; SIL = []; KANT0 = DL.kant
def kant(a, utan=None, gor=None): s = KANT0(a, None, gor); s[..., :3] = 255; SIL.append(s); return KANT0(a, np.ones(a.shape[:2], bool), gor)
def karta(k, mitt):
    """förlagans 920-ruta -> riggens 1024"""
    return lambda x, y: (512 + (x - mitt[0]) * k, 512 + (y - mitt[1]) * k)
def rita(namn, st):
    """dockan i en pose, som filmen ritar den: siluetterna först, sedan delarna"""
    s = DL.Docka(H / namn, namn); D = s.R['delar']; bak = Image.new('RGBA', (1024, 1024))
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
def karp():
    """ark-v1 har kroppen på samma ställe som förlagan. Stjärtfenan ligger bakom kroppen, sidofenan framför"""
    k = 1.7; q = 690 / 815; X = karta(k, (346, 256)); P = lambda x, y: X(x * q, y * q)          # måtten är lästa i en 815 px bred bild av arket och förlagan
    D = {'stjart': d(670 * q, 160 * q, (606 * q, 165 * q), P(601, 318), k), 'kropp': d(362 * q, 303 * q, (362 * q, 303 * q), P(362, 303), k), 'fena': d(158 * q, 136 * q, (121 * q, 135 * q), P(283, 364), k)}
    PUNKTER['karp'] = dict(mun=P(97, 340))
    return D, dict(lager=list(D), kant=4, sjalvkant={'stjart': ['kropp'], 'kropp': ['stjart', 'fena'], 'fena': ['kropp']}, ansikte=dict(pa='kropp', oga=[.135, .44, .032], kind=[.2, .62, .035]), poser=[{}, {'stjart': 14, 'fena': 18}, {'stjart': -14, 'fena': -18, 'bl': 0}])
def fagel():
    k = 1.7; q = 690 / 815; X = karta(k, (435 * q, 297 * q)); P = lambda x, y: X(x * q, y * q); D_ = lambda x, y, rx, ry, px, py, s=1., **e: d(x * q, y * q, (rx * q, ry * q), P(px, py), k * s, **e)
    ben = lambda x, y, **e: D_(643, 464, 675, 408, x, y, .75, bit='ben', **e)
    D = {'stjart': D_(171, 485, 106, 452, 560, 362), 'ben-bort': ben(385, 437, mork=.84), 'ben': ben(450, 440), 'kropp': D_(441, 308, 441, 308, 424, 293, 1.1), 'huvud': D_(183, 178, 215, 215, 342, 226), 'vinge': D_(661, 155, 590, 120, 377, 273, 1.08)}
    PUNKTER['fagel'] = dict(fot=P(400, 523), hoft=P(450, 440))
    return D, dict(lager=list(D), kant=4, sjalvkant={'stjart': ['kropp'], 'ben-bort': ['kropp'], 'ben': ['kropp'], 'kropp': ['huvud', 'vinge'], 'huvud': ['kropp'], 'vinge': ['kropp']}, ansikte=dict(pa='huvud', oga=[.44, .4, .05], kind=[.56, .6, .06]), poser=[{}, {'huvud': 9, 'stjart': 8, 'vinge': 8}, {'huvud': -8, 'stjart': -8, 'bl': 0}])
def enbild(fil, namn, h):
    """djur som är en enda bild (uppifrån och ner på arket): bara den vita kanten runt om, som dockorna -> lager/<namn>.png"""
    J = stor(H / fil); DL.KANT = 4; DL.kant = KANT0
    for n, (r, m, _) in zip(namn, sorted(B.etiketter(J.astype(int), len(namn))[0], key=lambda e: e[0][0].start)):
        ut = Image.fromarray(KANT0(DL.lagg(Image.fromarray(np.dstack([J[r], m * 255]).astype(np.uint8)), dict(hojd=h, fast=[0, 0], plats=[40, 40])))); ut = ut.crop(ut.getchannel('A').getbbox()); ut.save(H.parent / f'lager/{n}.png', optimize=True); print(n, ut.size)
def rygg(): enbild('fagel/original/rygg-v1.jpeg', ['fagel-rygg'], 900)
def tva(): enbild('karp/original/tva-v1.jpeg', ['karp-vit', 'karp-gul'], 420)
if __name__ == '__main__':
    for n in sys.argv[1:] or ('karp', 'fagel', 'rygg', 'tva'): globals()[n]() if n in ('rygg', 'tva') else bygg(n)
