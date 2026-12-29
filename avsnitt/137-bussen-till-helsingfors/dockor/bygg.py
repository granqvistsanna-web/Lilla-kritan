#!/usr/bin/env python3
"""Helsingfors två dockor (137): python3 dockor/bygg.py [dopping utter rullad]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är havets (120), upplägget Stockholms (127):
varje del klipps utan vit kant, och delens vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak. Måtten är i 690-rutor (bilden nedskalad till 690 brett)."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('S', H.parents[1] / '127-bussen-till-stockholm/dockor/bygg.py'); S7 = importlib.util.module_from_spec(sp); sp.loader.exec_module(S7)
B, d, DL, karta, stor = S7.B, S7.d, S7.DL, S7.karta, S7.stor; S7.H = B.H = H; Q = B.Q; PUNKTER = S7.PUNKTER; OGON = {}; S7.HALS.clear()
MUN = {'mun': [93, 441, 62], 'mun_stil': {'farg': '#6B3A28', 'lyft': 13, 'tjock': 6, 'djup': 7}}          # utterns lilla leende under nosen, i riggens px (Sanna 28/12: "add a mouth to utter"). Ritas av ansikte() i stopp/src/lib.rs
OGON = {}          # djur -> {del: [x, y, r i riggens px]}: ungarnas ögon
sp = importlib.util.spec_from_file_location('K6', H.parents[1] / '126-bussen-till-kopenhamn/dockor/bygg.py'); K6 = importlib.util.module_from_spec(sp); sp.loader.exec_module(K6)
def ark(namn):
    """bitarna på blå botten, som svanens (126): magen är så ljus att den annars räknas till den vita kanten. Doppingens två ungar kommer ur en egen bild och läggs under delarna"""
    J = stor(H / namn / 'original/ark-v1.jpeg')
    if namn == 'dopping' and UNGAR.exists(): J = np.vstack([J, stor(UNGAR)])
    from scipy import ndimage as nd
    lab = K6.fria(J); stl = np.bincount(lab.ravel()); stl[0] = 0; A = np.full(J.shape, (70, 120, 230), np.uint8)
    for i in np.nonzero(stl > 30000)[0]: m = nd.binary_fill_holes(nd.binary_closing(lab == i, iterations=5)); A[m] = J[m]
    if namn == 'utter':          # halsbiten bort: huvudet slutar vid sin egen linje i nacken, som på förlagan
        im = Image.fromarray(A); q = 2400 / 2576; ImageDraw.Draw(im).polygon([(x * q, y * q) for x, y in ((784, 330), (792, 372), (793, 420), (785, 470), (768, 520), (742, 562), (706, 600), (664, 628), (640, 700), (800, 712), (940, 640), (940, 380), (810, 330))], fill=(70, 120, 230)); A = np.asarray(im).copy()
    A = K6.P.gradde(A); Image.fromarray(A).save(H / namn / 'dockark.png'); return A
_et = B.etiketter; B.etiketter = lambda J, n: _et(np.minimum(J, 220), n)
B.ark = ark; UNGAR = H / 'dopping/original/ungar.jpeg'
r = lambda x, y: (x * 690 / 2576, y * 690 / 2576)          # mått i 2576-bilden (så som bilderna granskas) -> 690-rutor
def mjuk_hals(namn, a, b):
    """halsens nederdel tonas över kroppen: full där den är utanför eller i kanten (a px in), borta b px in i kroppen. Bröstets framkant är halsens egen"""
    from scipy import ndimage as nd
    kr = np.asarray(Image.open(H / namn / f'cut/{namn}-kropp.png'))[..., 3] > 128; t = np.clip((b - nd.distance_transform_edt(kr)) / (b - a), 0, 1); f = H / namn / f'cut/{namn}-huvud.png'
    q = np.asarray(Image.open(f)).copy(); q[..., 3] = (q[..., 3] * (t * t * (3 - 2 * t))).astype(np.uint8); Image.fromarray(q).save(f, optimize=True)
def dopping():
    k = 1.9; X0 = karta(k, (349, 200)); X = lambda x, y: X0(*r(x, y)); D = {}; e = .45; UY = stor(H / 'dopping/original/ark-v1.jpeg').shape[0] / Q; OGON.clear()
    for n, mitt, fast, oga, plats in (('unge-2', (1910, 710), (1880, 1120), (1622, 392), (1665, 800)), ('unge-1', (800, 750), (780, 1100), (478, 498), (1275, 795))):          # sitter bakom kroppens överkant, mellan vingarna
        u = lambda x, y: (r(x, y)[0], r(x, y)[1] + UY); D[n] = d(*u(*mitt), u(*fast), X(*plats), k * e); t = X(*plats); q = k * e * 690 / 2576
        OGON[n] = [round(t[0] + (oga[0] - fast[0]) * q, 1), round(t[1] + (oga[1] - fast[1]) * q, 1), round(52 * q, 1)]
    D |= {'kropp': d(*r(1480, 995), r(1480, 995), X(1480, 995), k), 'vinge': d(*r(1995, 340), r(1700, 340), X(1115, 925), k), 'tofs': d(*r(1205, 300), r(1065, 400), X(817, 208), k), 'huvud': d(*r(450, 710), r(440, 1080), X(770, 1090), k)}
    PUNKTER['dopping'] = dict(fot=X(1300, 1185), hoft=X(1300, 1185))          # fot är vattenlinjen: allt under den klipps bort i filmen
    return D, dict(lager=list(D), kant=4, kopplad={'tofs': 'huvud'}, ren_kant=['unge-1', 'unge-2', 'tofs'], ansikte=dict(pa='huvud', oga=[.42, .13, .06], kind=[.5, .22, .06]),
        poser=[{}, {'tofs': -14, 'huvud': -3}, {'huvud': 8, 'tofs': 10, 'vinge': 4, 'unge-1': 6, 'unge-2': -5, 'bl': 0}])
def utter():
    k = 1.55; X0 = karta(k, (367, 207)); X = lambda x, y: X0(*r(x, y)); fram = lambda x, y, **q: d(*r(325, 1065), r(345, 930), X(x, y), k, bit='ben-fram', **q); bak = lambda x, y, **q: d(*r(930, 1035), r(950, 910), X(x, y), k, bit='ben-bak', **q)
    D = {'svans': d(*r(1880, 1110), r(1490, 1070), X(1640, 790), k, vrid=-19), 'ben-fram-bort': fram(755, 852, mork=.78), 'ben-bak-bort': bak(1400, 822, mork=.78), 'kropp': d(*r(1750, 455), r(1750, 455), X(1170, 733), k),
         'ben-bak': bak(1565, 863), 'ben-fram': fram(927, 897), 'huvud': d(*r(550, 405), r(800, 480), X(852, 578), k)}
    PUNKTER['utter'] = dict(fot=X(1150, 1262), hoft=X(1565, 863))
    m = json.loads((H.parent / 'lager/matt.json').read_text())['KANA']; mage = {'huvud': -m[1], 'svans': -m[2], 'ben-fram': -m[3], 'ben-fram-bort': 5 - m[3], 'ben-bak': -m[4], 'ben-bak-bort': 5 - m[4],          # KANA är grader medurs, som i Rust. PIL vrider moturs
        'flytta': {**{q: [0, m[0]] for q in ('kropp', 'huvud', 'svans')}, **{q: [0, m[5]] for q in ('ben-fram', 'ben-fram-bort')}, **{q: [0, m[6]] for q in ('ben-bak', 'ben-bak-bort')}}}
    return D, dict(lager=list(D), kant=4, ansikte=dict(pa='huvud', oga=[.325, .405, .062], kind=[.56, .67, .075]),
        poser=[{}, {'huvud': 5, 'ben-fram': 20, 'ben-bak': -20, 'ben-fram-bort': -20, 'ben-bak-bort': 20, 'svans': 6}, {**mage, 'bl': 0}])
def rita(namn, st):
    """som S7.rita, men siluetterna flyttas också med 'flytta' (uttern på magen)"""
    s = DL.Docka(H / namn, namn); D = s.R['delar']; bak = Image.new('RGBA', (1024, 1024))
    for q in s.R['lager']:
        im = Image.open(H / namn / f'cut/{namn}-kant-{q}.png')
        for v in (q, s.R['kopplad'].get(q)):
            if v and st.get(v): im = im.rotate(st[v], center=D[v]['vridpunkt'], resample=Image.BICUBIC)
        if q in st.get('flytta', {}): x, y = st['flytta'][q]; im = im.transform(im.size, Image.AFFINE, (1, 0, -x, 0, 1, -y), resample=Image.BICUBIC)
        bak.alpha_composite(im)
    hel = s.rita(st); bak.alpha_composite(hel)
    if namn == 'dopping':          # ungarnas ögon. ponytail: ritas sist och följer inte vridningen, bara provbilden (filmen har ögat på ungen)
        g = ImageDraw.Draw(bak)
        for x, y, o in OGON.values(): g.ellipse([x - o, y - 1.1 * o, x + o, y + 1.1 * o], fill=(43, 37, 35, 255)); g.ellipse([x - .64 * o, y - .69 * o, x - .02 * o, y - .07 * o], fill=(255, 255, 255, 230))
    return bak
S7.rita = rita
def bygg(n):
    setattr(S7, n, globals()[n]); S7.__dict__[n] = globals()[n]; S7.bygg(n)
    if n == 'dopping': mjuk_hals(n, 14, 60)
    f = H / n / f'{n}-rigg.json'; R = json.loads(f.read_text()); R['ungars_oga'] = OGON if n == 'dopping' else {}; R |= MUN if n == 'utter' else {}; f.write_text(json.dumps(R, ensure_ascii=False, indent=1))
    S = json.loads((H / n / 'lager-spec.json').read_text()); b = Image.new('RGB', (1024 * len(S['poser']), 1024), '#7FA7BE')
    for i, p in enumerate(S['poser']): v = rita(n, p); b.paste(v, (i * 1024, 0), v)
    b.save(H / n / 'prov.jpg', quality=92)
MUN_RULLAD = [(44 + 60 * u, 322 - 10 * u + 44 * u * (1 - u)) for u in np.linspace(0, 1, 25)]          # munnen på den hoprullade uttern, i rullad.png
def rullad():
    """uttern hoprullad (fikan): en enda bild, med samma ytterkant som dockorna -> dockor/utter/rullad.png"""
    from scipy import ndimage as nd
    J = stor(H / 'utter/original/rullad.jpeg'); lab = K6.fria(J); i = np.bincount(lab.ravel())[1:].argmax() + 1; m = nd.binary_fill_holes(nd.binary_closing(np.pad(lab == i, 9), iterations=7))[9:-9, 9:-9]
    vit = nd.binary_dilation((J.min(2) > 205) & (np.ptp(J.astype(int), axis=2) < 26), iterations=4) & nd.binary_erosion(m, iterations=6); J[vit] = (112, 66, 48)          # gluggen mellan tassarna
    ys, xs = np.nonzero(m); q = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; bit = Image.fromarray(np.dstack([J[q], m[q] * 255]).astype(np.uint8)); DL.KANT = 6
    ut = Image.fromarray(DL.kant_(DL.lagg(bit, dict(hojd=bit.height * 940 / bit.width, fast=[0, 0], plats=[40, 40])), None)); ut = ut.crop(ut.getchannel('A').getbbox()); g = Image.new('RGBA', (ut.width * 4, ut.height * 4)); ImageDraw.Draw(g).line([(4 * x, 4 * y) for x, y in MUN_RULLAD], fill=(107, 58, 40, 255), width=22, joint='curve'); ut.alpha_composite(g.resize(ut.size, Image.LANCZOS)); ut.save(H / 'utter/rullad.png', optimize=True); print('rullad', ut.size)
if __name__ == '__main__':
    for n in sys.argv[1:] or ('dopping', 'utter', 'rullad'): globals()['rullad']() if n == 'rullad' else bygg(n)
