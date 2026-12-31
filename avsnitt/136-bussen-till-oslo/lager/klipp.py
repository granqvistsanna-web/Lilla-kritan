#!/usr/bin/env python3
"""Klipper Oslos lager (136) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och oslo.jpg. Som 132/lager/klipp.py.
Bottnen är mellanblå, rosa eller grön, så att den ljusa snön skiljer sig från den: K.lager (120/lager/klipp.py) mäter avståndet till bottnens färg."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}; R_ = H.parents[2]
def ark(f): ARK[f.__name__] = f; return f
def klipp(fil, tal, namn, kontur=6, hal=10 ** 9): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal); K.KONTUR = 9
oppna = lambda n: Image.open(H / f'{n}.png').convert('RGBA')
@ark
def bakgrund():
    """himlen, fjorden och snön ur Flow. De yttersta 5 % jämnas ut i sidled, eftersom bilden läggs spegelvänd bredvid sig själv. Vattnets överkant och snökanten flyttas till HORISONT och STRAND i matt.json (av 923)"""
    J = np.asarray(Image.open(O / '1-bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    M = json.loads((H / 'matt.json').read_text()); rad = nd.gaussian_filter1d(J.mean(1), 2, axis=0); vat = (rad[:, 2] - rad[:, 0] > 55) & (rad[:, 0] < 140) & (np.arange(h) > .45 * h); lab, n = nd.label(vat); i = 1 + int(np.argmax(nd.sum(vat, lab, range(1, n + 1)))); y = np.where(lab == i)[0]; hor, vatten = int(y[0]), int(y[-1]) + 1
    print('vattnet', round(hor / h * 923), round(vatten / h * 923)); grans = [(0, hor, 0, round(M['HORISONT'] / 923 * h)), (hor, vatten, round(M['HORISONT'] / 923 * h), round(M['STRAND'] / 923 * h)), (vatten, h, round(M['STRAND'] / 923 * h), h)]; J = Image.fromarray(J.clip(0, 255).astype('uint8')); ut = Image.new('RGB', (b, h))
    for a0, a1, c0, c1 in grans: ut.paste(J.resize((b, c1 - c0), Image.LANCZOS, box=(0, a0, b, a1)), (0, c0))
    ut.save(H / 'oslo.jpg', quality=93); a = np.asarray(ut).mean(1); f = lambda y: '#%02X%02X%02X' % tuple(round(v) for v in a[y]); print('oslo.jpg', ut.size, 'SNO_O', f(round(M['STRAND'] / 923 * h) + 14), 'SNO_N', f(h - 10))
@ark
def hus(): klipp('2-trahus.jpeg', 18, ['hus-rott', 'hus-gult', 'hus-vitt'])
@ark
def granar():
    klipp('3-granar.jpeg', 18, ['gran-stor', 'gran-2', 'gran-3', 'skog'], hal=60)
    a = np.asarray(oppna('skog')).copy(); c = a.astype(int); m = nd.binary_dilation((c[..., 0] > c[..., 1] + 12) & (c[..., 0] > 185) & (c[..., 3] > 60), iterations=3); gron = (c[..., 1] > c[..., 0] + 15) & (c[..., 0] < 90) & ~m; _, (y, x) = nd.distance_transform_edt(~gron, return_indices=True)          # de rosa gluggarna mellan granarna blir mörk skog
    m &= ~nd.binary_dilation((c[..., 2] > 215) & (c[..., 0] < c[..., 2] - 4), iterations=1); a[m, :3] = a[y, x, :3][m]; Image.fromarray(a).save(H / 'skog.png')
@ark
def gren(): klipp('4-gren.jpeg', 18, ['granris', 'gren'], hal=60)          # sorterade från vänster
@ark
def skepp():
    klipp('5-skepp.jpeg', 18, ['skrov', 'segel', 'klippa'], hal=60)
    a = np.asarray(oppna('segel')).copy(); c = a.astype(int); m = nd.binary_dilation((c[..., 1] > c[..., 0] + 6) & (np.arange(len(a))[:, None] < .2 * len(a)), iterations=2); a[m, 3] = 0; ra = np.nonzero((a[..., 3] > 100).sum(1) > .8 * a.shape[1])[0][0]; a = a[ra:]; Image.fromarray(a[:, ::-1]).save(H / 'segel.png')          # bottnen mellan rån och seglet. Spegelvänt: vinden kommer bakifrån när skeppet seglar åt höger
@ark
def drivor():
    klipp('6-drivor.jpeg', 14, ['blad', 'driva-lag', 'driva-hog', 'buske', 'staket'], hal=60)
    im = oppna('driva-hog'); im.resize((round(im.width * .72), im.height), Image.LANCZOS).save(H / 'driva-hog.png')          # smalare, så att rådjuret får plats bredvid
@ark
def backe():
    """hoppbacken (Sannas 3:40): ett snöberg i ett stycke. Högerkanten, där Flow klippte berget, får en mjuk rundad sluttning av samma snö, och vänsterkanten går ner i marken"""
    B = Image.open(O / '12-backe.jpeg').convert('RGB'); J = np.asarray(B); h, b = J.shape[:2]; k = b / 1300; ram = Image.new('RGB', (b + 60, h), tuple(int(v) for v in J[5, 5])); ram.paste(B, (0, 0)); ram.save(O / '_b.png'); klipp('_b.png', 16, ['_backe'], hal=60); (O / '_b.png').unlink(); a = np.asarray(oppna('_backe')).astype(float); (H / '_backe.png').unlink()
    c = a.astype(int); rosa = nd.binary_dilation((c[..., 0] > c[..., 1] + 14) & (c[..., 3] > 0) & (c[..., 0] > 170) & (c[..., 0] - c[..., 2] > 4) & (c[..., 2] > c[..., 1] - 14), iterations=2); a[rosa, 3] = 0          # rosa gluggar vid stöden och granarna
    h, b = a.shape[:2]; ut = np.zeros((h, b + round(370 * k), 4)); ut[:, :b] = a; kant = b - round(14 * k); rygg = lambda x: int(np.nonzero(a[:, x, 3] > 128)[0][0]); r0 = rygg(kant); n = ut.shape[1]
    for x in range(kant, n):
        u = (x - kant) / (n - 1 - kant); topp = r0 + (h - r0) * (.5 - .5 * np.cos(np.pi * u)) ** .9; q = kant - 1 - int(u * 26 * k); r = rygg(q); y = np.arange(h); sy = np.clip(r + 6 + (y - topp), 0, h - 5); f = sy.astype(int); ut[:, x, :3] = a[f, q, :3]; ut[:, x, 3] = 255 * np.clip(y - topp + .5, 0, 1)
    ut[:, kant - 30:n, :3] = np.where(ut[:, kant - 30:n, 3:] > 0, nd.gaussian_filter(ut[:, kant - 30:n, :3], (3, 9, 0)), ut[:, kant - 30:n, :3])
    y, x = np.mgrid[:h, :n]; xk = round(.16 * n); u = np.clip(x / xk, 0, 1); yk = 1 - np.nonzero(ut[:, xk, 3] > 128)[0][0] / h; t = h * (1 - yk * np.sin(np.pi / 2 * u) ** 1.25 - .004); ut[..., 3] = np.where(u < 1, ut[..., 3] * np.clip(y - t + .5, 0, 1), ut[..., 3]); rosa = nd.binary_dilation((ut[..., 0] > ut[..., 1] + 4) & (ut[..., 2] > 185), iterations=2); _, (ry, rx) = nd.distance_transform_edt(rosa, return_indices=True); ut[..., :3] = ut[ry, rx, :3]          # rosa prickar i snön (rester av arkets botten)
    Image.fromarray(ut.clip(0, 255).astype(np.uint8)).save(H / 'backe.png'); print('backe', n, h)
    # åkbanan: ovansidan ur bilden, från utloppet (0) till tornet. HOPP: hoppkanten, som linjens nummer
    M = json.loads((H / 'matt.json').read_text()); A = ut[..., 3] > 128; topp = nd.median_filter(np.argmax(A, 0), 9) / h; kod = [i / n for i in np.nonzero(np.abs(np.diff(topp)) > .02)[0]]; torn = next(q for q in kod if q > .5) - .004; v = np.abs(topp[12:] - topp[:-12]); v[:int(.3 * n)] = 0; v[int(.5 * n):] = 0; hopp = (int(np.argmax(v)) + 8) / n; print('hoppkant', hopp, 'torn', torn)
    xs = np.r_[np.linspace(.035, hopp - .006, 11), np.linspace(hopp + .005, torn, 13)]; M['BACKE_LINJE'] = [[round(float(q), 4), round(float(topp[int(q * n)]), 4)] for q in xs]; M['HOPP'] = [round(float(hopp), 4), 11.]; rad = json.dumps(M, ensure_ascii=False); (H / 'matt.json').write_text(rad + '\n')
@ark
def fika():
    # sorterade från vänster. Granen och fågelbordet ur ark 2 (bredare bord), våfflan och fatet ur ark 1
    for fil in ('8-fika-2.jpeg', '8-fika.jpeg'):
        behall = {n: (H / f'{n}-fika.png').read_bytes() for n in ('fagelbordet', 'granen')} if fil == '8-fika.jpeg' else {}
        klipp(fil, 18, ['fagelbordet-fika', 'vafflan-fika', 'granen-fika', 'vaffel-hjarta', 'fat-vafflor'], 5, hal=60)
        for n, d in behall.items(): (H / f'{n}-fika.png').write_bytes(d)
    (H / 'vaffel-hjarta.png').unlink()          # används inte: hjärtat klipps ur våfflan i klipp-oslo.py
    for n in ('vafflan-fika', 'granen-fika', 'fagelbordet-fika'): im = oppna(n); ut = Image.new('RGBA', (im.width + 28, im.height + 28)); ut.paste(im, (14, 14)); ut.save(H / f'{n}.png')          # luft runt om: annars får kritans kontur knölar där bilden slutar
def ljusna(namn, k, ton=(214, 230, 242)):
    """dis över det som står längre bort: k av tonen, så att djuren och sakerna framför syns tydligt"""
    a = np.asarray(oppna(namn)).astype(float); a[..., :3] = a[..., :3] * (1 - k) + np.array(ton) * k; Image.fromarray(a.round().astype(np.uint8)).save(H / f'{namn}.png')
@ark
def husrad(): klipp('9-husrad.jpeg', 14, ['husrad']); ljusna('husrad', .16)
@ark
def stad():
    """rådhuset ur ark 1, spårvagnen, operan och lyktan ur ark 2 (sorterade från vänster)"""
    klipp('10-stad-2.jpeg', 14, ['_radhus', 'sparvagn', 'opera', 'lykta']); klipp('10-stad.jpeg', 14, ['radhuset', '_vagn', '_opera', '_lykta'])
    for n in ('_radhus', '_vagn', '_opera', '_lykta'): (H / f'{n}.png').unlink()
    ljusna('radhuset', .16); ljusna('opera', .06)
@ark
def vaffla():
    """våfflan i fikapausen (Sannas 2:31: "better drawing"): fem likadana hjärtan ur ett enda, med spetsarna mot sylten, så att varje hjärta syns både i bilden och i kritans streck.
    -> vafflan-fika.png (hel), vafflan-rest.png (utan hjärtat rakt upp), vafflan-hjarta.png, och ../../../produktion/kritans-resa/stopp/oslo-detaljer.json (hjärtanas och syltens konturer)"""
    J = Image.open(O / '8-fika-2.jpeg').convert('RGB'); k = J.width / 1400; (O / '_h.png').unlink(missing_ok=True); r = [round(v * k) for v in (800, 60, 1150, 370)]; Image.fromarray(np.asarray(J)[r[1]:r[3], r[0]:r[2]]).save(O / '_h.png'); klipp('_h.png', 24, ['_hj'], 3); (O / '_h.png').unlink(); hj = oppna('_hj'); (H / '_hj.png').unlink()
    S = 1520; m = S / 2; hh = 512; hb = round(hh * hj.width / hj.height * .86); hj = hj.resize((hb, hh), Image.LANCZOS); rng = np.random.default_rng(136); y, x = np.mgrid[:S, :S]; d = np.hypot(x - m, y - m); korn = nd.gaussian_filter(rng.normal(0, 9, (S, S)), 1.6)[..., None]; mj = lambda r: np.clip(r - d + .5, 0, 1)[..., None]
    fat = np.zeros((S, S, 4)); f = np.array([176., 214., 238.]) + np.zeros((S, S, 3))
    for rad, ton in ((742, (142, 193, 227)), (726, (188, 222, 243)), (610, (154, 201, 231)), (594, (172, 212, 237))): f = f * (1 - mj(rad)) + np.array(ton) * mj(rad)
    fat[..., :3] = f + korn; fat[..., 3:] = 255 * mj(742); fat = Image.fromarray(fat.clip(0, 255).astype(np.uint8)); STEG = 62          # spetsen så långt från mitten
    def ett(i):
        a = Image.new('RGBA', (S, S)); a.paste(hj, (round(m - hb / 2), round(m - STEG - hh))); return a.rotate(-72 * i, center=(m, m), resample=Image.BICUBIC)
    def skugga(a): q = nd.gaussian_filter(np.asarray(a.getchannel('A')).astype(float), 9); s = np.zeros((S, S, 4), np.uint8); s[..., :3] = (74, 108, 148); s[..., 3] = np.roll(q * .34, 10, 0); return Image.fromarray(s)
    hjartan = [ett(i) for i in range(5)]; vag = 1 + .035 * np.sin(5 * np.arctan2(y - m, x - m) + 1) + .02 * np.sin(9 * np.arctan2(y - m, x - m)); sylt = np.zeros((S, S, 4)); sr = lambda q: np.clip(118 * q * vag - d + .5, 0, 1)[..., None]
    c = np.array([150., 24., 44.]) * (1 - sr(.88)) + np.array([186., 38., 56.]) * sr(.88); gl = np.exp(-(((x - m + 38) / 34.) ** 2 + ((y - m + 44) / 17.) ** 2))[..., None]; sylt[..., :3] = c + (np.array([236., 128., 136.]) - c) * gl * .8 + korn * .6; sylt[..., 3:] = 255 * sr(1); sylt = Image.fromarray(sylt.clip(0, 255).astype(np.uint8))
    for namn, vilka in (('vafflan-fika', range(5)), ('vafflan-rest', range(1, 5))):
        ut = fat.copy()
        for i in vilka: ut.alpha_composite(skugga(hjartan[i])); ut.alpha_composite(hjartan[i])
        ut.alpha_composite(sylt); ut.resize((760, 760), Image.LANCZOS).save(H / f'{namn}.png')
    hjartan[0].resize((760, 760), Image.LANCZOS).save(H / 'vafflan-hjarta.png')
    # kritans streck: hjärtats kontur vriden fem gånger, och sylten, i den 760 px stora bildens px
    a = np.asarray(hjartan[0].getchannel('A')) > 128; ys, xs = np.nonzero(a); cy, cx = m - STEG - hh * .6, m; v = np.linspace(-np.pi / 2, 1.5 * np.pi, 73)[:-1]; P = []
    for g in v: q = np.arange(0, 420, .5); X_, Y_ = cx + q * np.cos(g), cy + q * np.sin(g); inne = a[Y_.round().astype(int).clip(0, S - 1), X_.round().astype(int).clip(0, S - 1)]; P.append(q[inne][-1] - 7)
    P = np.array(P); pkt = np.c_[cx + P * np.cos(v), cy + P * np.sin(v)]; F = R_ / 'produktion/kritans-resa/stopp/oslo-detaljer.json'
    def bana(q, oppen=False): q = (q if oppen else np.r_[q, q[:1]]) * .5; return 'M' + ' L'.join(f'{a:.1f} {b:.1f}' for a, b in q)
    vrid = lambda q, g: np.c_[m + (q[:, 0] - m) * np.cos(g) - (q[:, 1] - m) * np.sin(g), m + (q[:, 0] - m) * np.sin(g) + (q[:, 1] - m) * np.cos(g)]
    g = np.linspace(0, 2 * np.pi, 33)[:-1]; D = json.loads(F.read_text()); n = int(np.argmax(pkt[:, 1])); pkt = np.r_[pkt[n:], pkt[:n]]; pkt = pkt[np.hypot(pkt[:, 0] - m, pkt[:, 1] - m) > 132]          # hjärtats spets ligger under sylten: strecket börjar och slutar vid dess kant
    D['vafflan'] = [bana(vrid(pkt, np.radians(72 * i)), True) for i in range(5)] + [bana(np.c_[m + 112 * np.cos(g), m + 112 * np.sin(g)])]; F.write_text(json.dumps(D))
@ark
def skogsrand():
    """den djupa skogen (Flow): kullarna, granraden och snöfältet utan himmel, 2000 px bred, så att den kan glida in framför fjorden. Kanterna jämnas ut i sidled som himlens, eftersom bilden läggs spegelvänd bredvid sig själv"""
    J = np.asarray(Image.open(O / '11-skogsplatta.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; G = nd.gaussian_filter(J, (2, 7, 0)); steg = np.abs(np.roll(G, -9, 0) - np.roll(G, 9, 0)).max(2); steg[:int(.355 * h)] = 0; steg[int(.5 * h):] = 99
    rygg = nd.median_filter(np.argmax(steg > 11, 0), 61); rygg = nd.gaussian_filter1d(rygg.astype(float), 6); y = np.arange(h)[:, None]; m = y > rygg + 5          # kullens rygg: första steget uppifrån i varje kolumn
    ovan = np.stack([J[(rygg - 52).astype(int).clip(0), np.arange(b)]] * h); m |= (np.linalg.norm(G - ovan, axis=2) > 26) & (y > rygg - 34) & (y <= rygg + 5) & (G[..., 0] < ovan[..., 0] - 6); a = np.clip(nd.gaussian_filter(m.astype(float), 1.3) * 1.6 - .35, 0, 1)          # och granarna som sticker upp ovanför den
    y0 = int(np.nonzero(m.any(1))[0][0]); a *= np.clip((.875 * h - y) / (.05 * h), 0, 1); im = Image.fromarray(np.dstack([J, a * 255])[y0:int(.875 * h)].clip(0, 255).astype(np.uint8)); print('skogsrand: överkant', round(y0 / h * 923, 1)); im.save(H / 'skogsrand.png')
@ark
def hare():
    """haren på skidor i tre lägen, med Flows vita kant som de andra djuren"""
    K.marke(O / '13-hare.jpeg', 92, ['hare-ner', 'hare-flyger', 'hare-star'])
def luft(namn, m=14): im = oppna(namn); ut = Image.new('RGBA', (im.width + 2 * m, im.height + 2 * m)); ut.paste(im, (m, m)); ut.save(H / f'{namn}.png')
def hornet(fil, tal, kontur=5):
    """var den klippta bildens övre vänstra hörn (med luft) ligger i arket: bilden är sakens ruta, krympt som i K.lager"""
    J = np.asarray(Image.open(O / fil).convert('RGB')).astype(float); b = np.median(np.r_[J[:8].reshape(-1, 3), J[-8:].reshape(-1, 3)], 0); lab, n = nd.label(nd.binary_opening(np.linalg.norm(J - b, axis=2) >= tal, iterations=2)); q = lab == 1 + int(np.argmax(nd.sum(lab > 0, lab, range(1, n + 1)))); ys, xs = np.nonzero(nd.binary_erosion(q, iterations=kontur - 2)); return int(xs.min()) - 2 - 14, int(ys.min()) - 2 - 14
# ärmarnas sömmar i arket 14-trojan.jpeg, från axeln till under armen: där delas tröjan i kropp och ärmar
SOM_V = ((247, 190), (258, 250), (262, 280), (266, 330), (269, 400), (266, 485), (267, 515), (261, 560), (256, 600), (238, 700), (226, 800), (205, 960)); SOM_H = ((777, 190), (764, 250), (757, 285), (756, 340), (754, 400), (756, 480), (758, 520), (762, 560), (769, 600), (788, 700), (800, 800), (820, 960))
@ark
def troja():
    """tröjan i fikapausen -> trojan-fika.png (hel), trojan-kropp.png, trojan-arm-v.png och trojan-arm-h.png i samma ruta, och AXEL_V/AXEL_H i matt.json. Ärmens rot under kroppen är ärmen speglad i sömmen, så att det inte blir en glipa när den lyfts"""
    klipp('14-trojan.jpeg', 18, ['trojan-fika'], 5); luft('trojan-fika'); ox, oy = hornet('14-trojan.jpeg', 18); im = np.asarray(oppna('trojan-fika')).copy(); r_, g_, b_ = (nd.gaussian_filter(im[..., i].astype(float), 1) for i in range(3)); yy = np.arange(im.shape[0])[:, None] + oy; im[..., 3][nd.binary_dilation((g_ > r_ + 6) & (g_ > b_ + 6) & (yy > 545) & (yy < 640), iterations=2)] = 0          # glipan under armen: Flows gröna botten syntes längst upp i den
    Image.fromarray(im).save(H / 'trojan-fika.png'); h, b = im.shape[:2]; y, x = np.mgrid[:h, :b]; M = json.loads((H / 'matt.json').read_text()); kropp = im.astype(float)
    for namn, som, sida in (('v', SOM_V, -1), ('h', SOM_H, 1)):
        P = np.array(som, float) - (ox, oy); sx = np.interp(np.arange(h), P[:, 1], P[:, 0]); ut = (x - sx[:, None]) * sida; arm = ut >= 0; arm &= (np.arange(h) >= P[0, 1])[:, None]
        bit = im.astype(float); rot = ~arm & (ut < 0) & (-ut < np.minimum(95, (P[8, 1] - np.arange(h)).clip(0) * .7)[:, None]) & (np.arange(h) >= P[0, 1] + 4)[:, None]; sp = np.clip(np.round(2 * sx[:, None] - x).astype(int), 0, b - 1); bit[rot] = im[y, sp][rot]; bit[~(arm | rot)] = 0
        bit[..., 3] *= np.clip(nd.gaussian_filter((arm | rot).astype(float), 1) * 1.2, 0, 1); Image.fromarray(bit.clip(0, 255).astype(np.uint8)).save(H / f'trojan-arm-{namn}.png'); kropp[..., 3] *= 1 - np.clip(nd.gaussian_filter((arm & (sida * (x - sx[:, None]) > 1.5)).astype(float), .8), 0, 1)
        M[f'AXEL_{namn.upper()}'] = [round(float(P[0, 0] / b), 4), round(float((P[0, 1] + 6) / h), 4)]
    Image.fromarray(kropp.clip(0, 255).astype(np.uint8)).save(H / 'trojan-kropp.png'); (H / 'matt.json').write_text(json.dumps(M, ensure_ascii=False) + '\n')
@ark
def skidor():
    """skidorna i fikapausen: hålen mellan skidorna och stavarna är genomskinliga"""
    klipp('15-skidorna.jpeg', 18, ['skidorna-fika'], 5, hal=60); luft('skidorna-fika')
@ark
def vaffelhus():
    """gula huset med tomt fönster -> hus-gult-tomt.png: rummet innanför målas helt och fönsterbrädan utan fat, så att kafékvinnan får plats bakom våfflorna (krav 2, Sanna 28/12). Måtten är andelar av bilden (503 × 600)"""
    a = np.asarray(oppna('hus-gult')).astype(float).copy(); h, b = a.shape[:2]; X = lambda v: round(v / 503 * b); Y = lambda v: round(v / 600 * h); rum = a[Y(255):Y(325), X(178):X(338), :3]; korn = rum - nd.gaussian_filter(rum, (6, 6, 0)); ton = rum.mean((0, 1))
    y0, y1, x0, x1 = Y(325), Y(431), X(174), X(342); n = (y1 - y0) // len(korn) + 1; k = np.concatenate([korn, korn[::-1]] * n)[:y1 - y0]; k = np.concatenate([k, k[:, ::-1]], 1)[:, :x1 - x0]; ny = ton * np.linspace(1, .93, y1 - y0)[:, None, None] + k; a[y0:y1, x0:x1, :3] = ny
    vit = np.median(a[Y(443):Y(455), X(122):X(160), :3], (0, 1)); a[y1:Y(459), X(168):X(352), :3] = vit + k[:Y(459) - y1, :1].mean(2, keepdims=True) * .3; Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H / 'hus-gult-tomt.png')
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
