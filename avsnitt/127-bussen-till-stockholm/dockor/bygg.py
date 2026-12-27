#!/usr/bin/env python3
"""Stockholms två dockor (127): python3 dockor/bygg.py [koltrast baver simmar]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är havets (120), som i 124.
INGEN VIT KANT INNE I DJURET (Sanna 27/12): varje del klipps helt utan vit kant (cut/<djur>-<del>.png), och delens vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak, bakom hela djuret, med samma vridning.
Då är linjen mellan delarna bara den tunna kritlinjen i varje pose, och en del som rör sig ut från kroppen har sin ytterkant kvar."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('B', H.parents[1] / '120-bussen-till-havet/dockor/bygg.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B); B.H = H; d = B.d; DL = B.DL
ARK = {'koltrast': 'ark-v1.jpeg', 'baver': 'ark-v1.jpeg'}
def stor(f): im = Image.open(f).convert('RGB'); return np.asarray(im.resize((2400, round(im.height * 2400 / im.width)), Image.LANCZOS)).copy()
def ark(namn):
    J = stor(H / namn / 'original' / ARK[namn])
    if namn == 'koltrast':          # övre näbben kommer med stängd undernäbb: bort under munlinjen
        x = np.arange(round(62 * B.Q), round(137 * B.Q)); y = np.interp(x / B.Q, [66.4, 80.7, 93.6, 105, 116.4, 126.4, 133.3], [373, 370.9, 370.7, 372, 372.7, 371.7, 370.3])
        for a, b in zip(x, y): J[round(b * B.Q):round(386 * B.Q), a] = 255
    Image.fromarray(J).save(H / namn / 'dockark.png'); return J
B.ark = ark
HALS = {'koltrast': (395, 445)}; PUNKTER = {}; SIL = []; KANT0 = DL.kant
def kant(a, utan=None, gor=None):
    """delen utan vit kant, och siluetten med kant i vitt för sig"""
    s = KANT0(a, None, gor); s[..., :3] = 255; SIL.append(s); return KANT0(a, np.ones(a.shape[:2], bool), gor)
DL.kant = kant
def karta(k, mitt):
    """förlagans 920-ruta -> riggens 1024"""
    return lambda x, y: (512 + (x - mitt[0]) * k, 512 + (y - mitt[1]) * k)
def rita(namn, st):
    """dockan i en pose, som filmen ritar den: siluetterna först, sedan delarna"""
    s = DL.Docka(H / namn, namn); D = s.R['delar']; bak = Image.new('RGBA', (1024, 1024))
    for k in s.R['lager']:
        im = Image.open(H / namn / f'cut/{namn}-kant-{k}.png')
        for q in (k, s.R['kopplad'].get(k)):
            if q and st.get(q): im = im.rotate(st[q], center=D[q]['vridpunkt'], resample=Image.BICUBIC)
        bak.alpha_composite(im)
    bak.alpha_composite(s.rita(st)); return bak.rotate(st['hel'], center=PUNKTER[namn]['hoft'], resample=Image.BICUBIC) if 'hel' in st else bak
def bygg(namn):
    SIL.clear(); setattr(B, namn, globals()[namn]); B.bygg(namn); S = json.loads((H / namn / 'lager-spec.json').read_text())
    for k, s in zip(S['delar'], SIL): Image.fromarray(s).save(H / namn / f'cut/{namn}-kant-{k}.png', optimize=True)
    if namn in HALS: hals(namn, *HALS[namn])
    if namn == 'koltrast': ring()
    (H / namn / 'punkter.json').write_text(json.dumps({a: [round(v, 1) for v in p] for a, p in PUNKTER[namn].items()}) + '\n')
    b = Image.new('RGB', (1024 * len(S['poser']), 1024), '#6f9f8a')
    for i, p in enumerate(S['poser']): v = rita(namn, p); b.paste(v, (i * 1024, 0), v)
    b.save(H / namn / 'prov.jpg', quality=92)
def koltrast():
    k = 1.42; e = 1.333 * k; X = karta(k, (512, 350)); ben = lambda x, y, **q: d(352, 398, (352, 345), X(x, y), e, bit='ben', **q); N = X(302, 156)
    D = {'stjart': d(590, 160, (536, 184), X(592, 374), e, vrid=11), 'ben-bort': ben(432, 468, mork=.8), 'ben': ben(486, 490), 'kropp': d(370, 160, (370, 160), X(450, 365), e),
         'huvud': d(125, 165, (112, 240), X(340, 296), e), 'nabb-ner': d(222, 375, (254, 368), N, .95 * e), 'nabb-upp': d(100, 362, (131, 368), N, e), 'vinge': d(544, 384, (470, 350), X(420, 302), e, mork=.78)}
    PUNKTER['koltrast'] = dict(fot=X(470, 603.5), hoft=X(486, 490), nabb=N)
    return D, dict(lager=list(D), kant=4, kopplad={'nabb-upp': 'huvud', 'nabb-ner': 'huvud'}, ansikte=dict(pa='huvud', oga=[.27, .29, .066], kind=[.36, .46, .07]),
        poser=[{}, {'huvud': -17, 'nabb-upp': -9, 'nabb-ner': 24, 'stjart': 8, 'vinge': 4}, {'huvud': 12, 'stjart': -10, 'ben': 16, 'ben-bort': 16, 'vinge': 8, 'bl': 0}])
def baver():
    k = 1.22; X = karta(k, (505, 425)); fram = lambda x, y, **q: d(110, 383, (112, 345), X(x, y), 1.38 * k, bit='ben-fram', **q); bak = lambda x, y, **q: d(280, 384, (280, 355), X(x, y), 1.456 * k, bit='ben-bak', **q); ora = lambda x, y, s, **q: d(441, 375, (425, 388), X(x, y), s * k, bit='ora', **q)
    D = {'svans': d(588, 167, (532, 167), X(668, 500), 1.5 * k, vrid=-14), 'ben-fram-bort': fram(338, 467, mork=.8), 'ben-bak-bort': bak(548, 452, mork=.8), 'kropp': d(365, 158, (365, 158), X(505, 412), 1.62 * k),
         'ben-bak': bak(615, 475), 'ben-fram': fram(405, 485), 'ora-bort': ora(252, 246, .95, mork=.88, vrid=38), 'huvud': d(124, 147, (185, 180), X(355, 378), 1.408 * k), 'ora': ora(336, 262, 1.05), 'tander': d(582, 380, (582, 350), X(190, 395), .64 * k, vrid=-6)}
    PUNKTER['baver'] = dict(fot=X(480, 640), hoft=X(615, 475), nara=X(235, 330), mun=X(172, 408))
    return D, dict(lager=list(D), kant=4, kopplad={'ora': 'huvud', 'ora-bort': 'huvud', 'tander': 'huvud'}, ansikte=dict(pa='huvud', oga=[.34, .38, .058], kind=[.52, .62, .075]),
        poser=[{}, {'hel': -30, 'ben-bak': 30, 'ben-bak-bort': 30, 'ben-fram': -42, 'ben-fram-bort': -50, 'huvud': 26, 'svans': 28}, {'huvud': 6, 'svans': 48, 'ben-fram': 24, 'ben-bak': -24, 'ben-fram-bort': -24, 'ben-bak-bort': 24, 'bl': 0}])
def simmar():
    """den lilla bävern i fikapausen: samma docka, avskuren vid ytan"""
    baver(); im = rita('baver', {'huvud': -4}); y = round(PUNKTER['baver']['mun'][1] + 8); im = im.crop((0, 0, 1024, y)); im = im.crop(im.getchannel('A').getbbox()); im.save(H.parent / 'lager/baver-simmar.png', optimize=True); print('baver-simmar', im.size)
def hals(namn, a, b):
    """halsens nederkant tonas över bröstet (riggens y a till b), så att skarven inte syns när huvudet rör sig. Siluetten bakom slutar lika mjukt"""
    t = np.clip((b - np.arange(1024)) / (b - a), 0, 1)[:, None]
    for f in (H / namn / f'cut/{namn}-{v}huvud.png' for v in ('', 'kant-')): q = np.asarray(Image.open(f)).copy(); q[..., 3] = (q[..., 3] * (t * t * (3 - 2 * t))).astype(np.uint8); Image.fromarray(q).save(f, optimize=True)
def ring():
    """den gula ringen runt koltrastens öga, målad i huvudet. Ögat ritas i kod ovanpå"""
    (x, y, r), = json.loads((H / 'koltrast/koltrast-rigg.json').read_text())['oga']; f = H / 'koltrast/cut/koltrast-huvud.png'; im = Image.open(f); Z = 3; m = Image.new('L', (1024 * Z,) * 2); g = ImageDraw.Draw(m)
    for q, v in ((1.42, 255), (1.02, 0)): g.ellipse([(x - q * r) * Z, (y - 1.17 * q * r) * Z, (x + q * r) * Z, (y + 1.17 * q * r) * Z], fill=v)
    im.paste((240, 178, 58, 255), (0, 0), m.resize(im.size, Image.LANCZOS)); im.save(f, optimize=True)
if __name__ == '__main__':
    for n in sys.argv[1:] or ('koltrast', 'baver', 'simmar'): simmar() if n == 'simmar' else bygg(n)
