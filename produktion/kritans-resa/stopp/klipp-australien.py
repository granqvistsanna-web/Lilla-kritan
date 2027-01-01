#!/usr/bin/env python3
"""138: lägger Australiens lager och dockorna i media-d/ som australien-*.png och *.jpg, och skriver src/australien_matt.rs och src/australien-rutor.json (python3 klipp-australien.py, efter ../media-b.sh d, 138:s lager/klipp.py och dockor/bygg.py).
Samma verktyg som klipp-polen.py. Också kiosken, fikans tre saker med kritans konturer (../nalle-flow/fika/data/form-australien-*-kontur.json) och dockornas små kopior (-liten) till fikan och slutet."""
import importlib.util, json, subprocess, tempfile
from PIL import ImageDraw
from scipy.spatial import ConvexHull
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; A = H.parents[2] / 'avsnitt/138-bussen-till-australien'; sp = importlib.util.spec_from_file_location('P', H / 'klipp-polen.py'); P = importlib.util.module_from_spec(sp); sp.loader.exec_module(P)
M = P.M = H / 'media-d'; P.SEDDA = {Image.open(f).size for f in M.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('australien')}
LAGER = (('eukalyptus-1', 900), ('eukalyptus-2', 760), ('eukalyptus-fjarran', 400), ('buske', 230), ('gras-remsa', 100), ('stam', 1470), ('stam-lang', 1500), ('gren', 560), ('blad', 200), ('strand-start', 220), ('strand', 220), ('back', 300), ('vass', 523),
         ('stenar', 260), ('gras-hogt', 743), ('gras-gul-remsa', 130), ('torr-buske', 260), ('roda-stenar', 170), ('sjo-remsa', 150), ('saltstrand', 200),
         ('kiosk', 640), ('kaka-hog', 190), ('blomsterbuske', 300), ('sjo-hel', 420), ('sjo-hel-liten', 150), ('stam-liten', 560), ('hal-liten', 260))
# fikans saker: bilden visas så här bred (px), kritans detaljstreck avlästa på bilderna i deras egna px
ring = lambda x, y, r: 'M ' + ' L '.join(f'{x + r * np.cos(v):.1f} {y + r * np.sin(v):.1f}' for v in np.linspace(0, 2 * np.pi, 25))
FIKA = {'kaka': 900, 'blomma': 760, 'hal': 1081}
# hela blomkvisten, avläst på bilden: skaftet, de sju bladen (kanten, och mittnerven i samma drag på de blad som syns helt) och de nitton bollarna (mitt, radie), i buntar som ligger kant i kant
SKAFT = ((12, 1318), (110, 1160), (290, 940), (440, 785), (560, 680), (650, 605), (730, 540), (860, 455), (980, 380), (1140, 300), (1270, 245), (1350, 182))
BLAD = [(((116, 1125), (105, 1060), (62, 940), (28, 830), (25, 740), (50, 640), (110, 550), (193, 483), (178, 560), (163, 640), (162, 760), (165, 900), (150, 1000), (120, 1125)), ((115, 980), (90, 800), (95, 670), (140, 560), (180, 503))),
 (((160, 1125), (230, 1085), (340, 1042), (450, 1031), (550, 1043), (660, 1066), (797, 1068), (720, 1120), (640, 1152), (560, 1158), (450, 1145), (340, 1120), (200, 1115)), ((330, 1083), (430, 1085), (600, 1105), (700, 1098), (775, 1076))),
 (((380, 910), (470, 875), (590, 863), (700, 870), (820, 905), (930, 942), (1017, 950), (920, 983), (810, 992), (700, 980), (580, 945), (480, 915), (385, 912)), ((500, 898), (620, 910), (760, 945), (880, 965), (995, 955))),
 (((432, 770), (425, 690), (395, 540), (386, 420), (405, 310), (460, 200), (540, 120), (522, 210), (522, 300), (535, 420), (515, 560), (480, 680), (435, 770)), ((452, 640), (460, 560), (460, 420), (475, 290), (525, 150))),
 (((650, 680), (760, 645), (900, 648), (1060, 662), (1140, 657), (1222, 648), (1140, 710), (1040, 755), (940, 767), (830, 748), (740, 710), (660, 690)), ((760, 690), (880, 700), (1000, 713), (1110, 695), (1205, 656))),
 (((735, 520), (748, 400), (775, 260), (850, 150), (950, 65), (1052, 8), (985, 95), (950, 190), (905, 310), (840, 420), (740, 515)), ((810, 360), (870, 200), (950, 90), (1035, 20))),
 (((830, 497), (920, 465), (1010, 458), (1120, 470), (1240, 500), (1330, 517), (1412, 517), (1350, 560), (1260, 595), (1160, 601), (1050, 580), (950, 530), (835, 500)), ((960, 495), (1080, 530), (1200, 553), (1310, 545), (1395, 522)))]
BOLLAR = [((114, 909, 68),), ((132, 737, 70), (255, 815, 69)), ((286, 1124, 69), (231, 993, 66), (372, 977, 67)), ((434, 592, 68),), ((478, 399, 70), (590, 492, 69)), ((622, 763, 69), (685, 624, 69)), ((770, 765, 69), (850, 635, 69)), ((1054, 225, 77),), ((1134, 396, 76), (1286, 338, 76), (1440, 286, 76), (1401, 126, 78), (1230, 144, 76))]
def blomman():
    """(skaftet, resten av strecken). Blad och skaft är avbrutna bakom bollarna, så att teckningen har samma delar som bilden och inget annat"""
    klara = [b for bunt in BOLLAR for b in bunt]; streck = lambda p: 'M ' + ' L '.join(f'{x:.1f} {y:.1f}' for x, y in p)
    def tata(p): p = np.array(p, float); p = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); u = np.linspace(0, 1, 24, endpoint=False)[:, None]; return np.vstack([.5 * (2 * b + (c - a) * u + (2 * a - 5 * b + 4 * c - d) * u ** 2 + (3 * b - a - 3 * c + d) * u ** 3) for a, b, c, d in zip(p, p[1:], p[2:], p[3:])] + [p[-2:-1]])
    def synligt(p):
        p = tata(p); fri = np.all([np.hypot(p[:, 0] - x, p[:, 1] - y) > r + 3 for x, y, r in klara], axis=0); lab, n = nd.label(fri); bitar = [p[lab == i + 1] for i in range(n)]; return [streck(q) for q in bitar if np.hypot(*np.diff(q, axis=0).T).sum() > 90]
    def blad(kant, nerv): hela = tata(kant), tata(nerv); p = [*map(tuple, hela[0]), *map(tuple, hela[1])]; rent = all(np.hypot(x - a, y - b) > r + 3 for x, y in p for a, b, r in klara); return [streck(p)] if rent else synligt(kant) + (synligt(nerv) if len(synligt(nerv)) == 1 and all(np.hypot(x - a, y - b) > r for x, y in map(tuple, hela[1]) for a, b, r in klara) else [])
    def bunt(b):          # ett varv runt varje boll, från den punkt där nästa boll tar vid, så att nästan inget ritas två gånger
        mot = lambda p, q: np.arctan2(q[1] - p[1], q[0] - p[0]); ut, v = [], mot(b[0], b[1]) if len(b) > 1 else np.pi / 2
        for (x, y, r), n in zip(b, (*b[1:], None)):
            mer = 0 if n is None else (mot((x, y), n) - v + np.pi) % (2 * np.pi) - np.pi; till = v + mer + (2 * np.pi if mer >= 0 else -2 * np.pi); ut += [(x + r * np.cos(w), y + r * np.sin(w)) for w in np.linspace(v, till, 60)]; v = till + np.pi
        return streck(ut)
    sk = synligt(SKAFT); b = [blad(*x) for x in BLAD]; r = [[bunt(x)] for x in BOLLAR]          # kvisten växer nerifrån: bollarna före bladen bakom dem, så att inget ser streckat ut på vägen
    return sk[0], sum([r[2], r[0], r[1], b[0], b[1], [sk[1]], b[2], r[5], r[6], b[4], r[3], r[4], b[3], sk[2:], b[5], b[6], r[8], r[7]], [])
DETALJER = {
 'kaka': ['M 375 200 L 817 371 L 1240 180', 'M 830 380 L 835 890', 'M 368 330 L 382 742 L 817 898 L 1246 718 L 1248 330', P.kurva((226, 649), (330, 820), (560, 930), (811, 965), (1060, 930), (1290, 820), (1392, 649))],
 'blomma': lambda _: blomman()[1],
 'hal': lambda h: [ring(h[0], h[1], h[2] + 22), P.kurva((20, 275), (260, 250), (480, 235), (700, 250), (950, 225), (1200, 245), (1450, 280), (1680, 300)), f'M 30 {h[3]:.0f} L 1670 {h[3]:.0f}', P.kurva((1410, 985), (1490, 800), (1620, 610), (1690, 520))]}
def rundad(im, r): m = Image.new('L', im.size, 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, im.width - 1, im.height - 1), r, fill=255); a = np.asarray(im).copy(); a[..., 3] = np.minimum(a[..., 3], np.asarray(m)); return Image.fromarray(a)
def halet():
    """fikans hål: mitten av strandkanten, med rundade hörn. Ger också hålets mitt och radie och vattenlinjen, i bitens px"""
    im = rundad(Image.open(A / 'lager/hal.png').convert('RGBA').crop((414, 60, 2114, 1160)), 70); a = np.asarray(im).astype(int)
    lab, n = nd.label((a[..., 0] < 115) & (a[..., 1] < 75) & (a[..., 3] > 200)); yy, xx = np.nonzero(lab == 1 + np.argmax(nd.sum(lab > 0, lab, range(1, n + 1)))); vatten = ((a[..., 1] > a[..., 0] + 40) & (a[..., 2] > a[..., 0] + 30)).mean(1) > .6
    return im, [float(xx.mean()), float(yy.mean()), float(np.sqrt(len(xx) / np.pi)), float(np.argmax(vatten & (np.arange(len(vatten)) > 700)))]
def fatet():
    """kakfatet: hela bilden, fatet utan kakan, kakan för sig, kakans ruta och fatets ellips. Det kakan döljer får fatets färg på samma avstånd från mitten (fatet är ringar runt mitten), den bortre och den närmare halvan för sig"""
    im = Image.open(A / 'lager/kaka-fat.png').convert('RGBA'); a = np.asarray(im).astype(float); r, g, b, al = (a[..., i] for i in range(4))
    p = np.argwhere(nd.binary_opening((r > g + 25) & (g > b) & (r < 200) & (al > 200), iterations=3))[:, ::-1]; hull = p[ConvexHull(p).vertices]; m = Image.new('L', im.size, 0); ImageDraw.Draw(m).polygon([tuple(map(int, q)) for q in hull], fill=255); form = np.asarray(m) > 0; kaka = nd.binary_dilation(form, iterations=7)
    y, x = np.nonzero((r > 225) & (g > 220) & (b > 190) & (al > 200) & ~kaka); A_, B_, C_, D_ = np.linalg.lstsq(np.c_[x ** 2, y ** 2, x, y].astype(float), np.ones(len(x)), rcond=None)[0]; cx, cy = -C_ / 2 / A_, -D_ / 2 / B_; k = 1 + A_ * cx ** 2 + B_ * cy ** 2; ha, hb = np.sqrt(k / A_), np.sqrt(k / B_)
    yy, xx = np.mgrid[:im.height, :im.width]; dy = (yy - cy) / hb; fack = np.minimum((np.hypot((xx - cx) / ha, dy) * 160).astype(int), 199); ut = a.copy(); nr = np.arange(200)
    for halva in (dy < 0, dy >= 0):
        fri, dold = halva & ~kaka, halva & kaka; n = np.bincount(fack[fri], minlength=200); finns = nr[n > 20]; narmast = finns[np.abs(nr[:, None] - finns[None]).argmin(1)]; alfa = (np.bincount(fack[fri], al[fri], 200) / np.maximum(n, 1))[narmast]
        for i in range(3): ut[..., i][dold] = (np.bincount(fack[fri], (a[..., i] * al)[fri], 200) / np.maximum(n, 1))[narmast][fack[dold]] / np.maximum(alfa[fack[dold]], 1)
        ut[..., 3][dold] = alfa[fack[dold]]
    for i in range(4): ut[..., i] = np.where(kaka, nd.gaussian_filter(ut[..., i], 3), ut[..., i])
    ensam = a.copy(); ensam[..., 3] = np.minimum(al, nd.gaussian_filter(form * 255., 1.2)); x0, y0, x1, y1 = (int(v) for v in (*hull.min(0), *hull.max(0)))
    return im, Image.fromarray(ut.clip(0, 255).astype('uint8')), Image.fromarray(ensam.clip(0, 255).astype('uint8')).crop((x0, y0, x1, y1)), [x0, y0, x1 - x0, y1 - y0], [float(cx), float(cy), float(ha), float(hb)]
def fikan(bild, matt):
    hal, h = halet(); fat, tomt, ensam, ruta, ell = fatet(); matt.update(HAL=h, KAKA_RUTA=[float(v) for v in ruta], FAT=ell)
    for n, im in (('kaka', fat), ('blomma', Image.open(A / 'lager/blomma.png').convert('RGBA')), ('hal', hal)):
        matt[f'{n.upper()}_WH'] = [float(v) for v in im.size]; hojd = round(im.height * FIKA[n] / im.width); P.spara(im, hojd, f'australien-{n}-fika.png')
        if n == 'kaka': P.spara(tomt, hojd, 'australien-fat-fika.png'); P.spara(ensam, round(ruta[3] * FIKA[n] / im.width), 'australien-kaka-ensam.png')
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(nd.binary_opening(a[..., 3] > 100, iterations=1)) * 255; Image.fromarray(a).save(f'{t}/hel.png'); K = P.F / f'form-australien-{n}-kontur.json'
            subprocess.run(['python3', P.R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '8', '--slat', '7'], check=True, stdout=subprocess.DEVNULL)
        k = json.loads(K.read_text()); d = DETALJER[n]; k.update(detaljer=d(h) if callable(d) else d, hornradie=.006, detalj_bred=.8); k.update({'d': blomman()[0]} if n == 'blomma' else {}); K.write_text(json.dumps(k))
def utan_glipor(im):
    """grässtråna: de små ljusa, färglösa flisorna mellan stråna får färgen från strået bredvid"""
    a = np.asarray(im).copy(); f = a[..., :3].astype(int); flisa = (f.max(2) - f.min(2) < 62) & (f.max(2) > 175) & (a[..., 3] > 0); flisa = nd.binary_dilation(flisa, iterations=2) & (a[..., 3] > 0)
    i = nd.distance_transform_edt(flisa | (a[..., 3] < 200), return_distances=False, return_indices=True); a[..., :3] = np.where(flisa[..., None], a[..., :3][i[0], i[1]], a[..., :3]); return Image.fromarray(a)
# lövverkets och stammarnas färg (mörk, ljus): det nära varmt och kraftigt grönt, raden längst bort ljus och blågrön (Sanna 1/1: "more contrast in assets")
NARA, STAMMEN = ((64, 104, 64), (154, 184, 106)), ((190, 158, 124), (253, 245, 228))
FARGER = {'eukalyptus-1': (NARA, STAMMEN), 'eukalyptus-2': (NARA, STAMMEN), 'eukalyptus-fjarran': (((112, 164, 156), (178, 212, 202)), ((170, 158, 146), (232, 226, 212))), 'buske': (((60, 110, 70), (134, 176, 94)), None), 'gras-remsa': (((104, 134, 60), (170, 188, 92)), None), 'gren': (((52, 96, 66), (142, 178, 110)), STAMMEN)}
def farga(im, lov, stam):
    """ny färgskala efter bildens egen ljushet, så att kritkornet och skuggningen blir kvar. Stammarna är de varma ytorna; rosa prickar i lövkanten från Flows botten räknas som löv"""
    a = np.asarray(im.convert('RGBA')).astype(float); r, g, b, al = (a[..., i] for i in range(4)); L = .3 * r + .59 * g + .11 * b; syns = al > 200; w = np.zeros(L.shape)
    if stam: m = nd.binary_opening((r - g > -5) & (r - b > 11) & syns, iterations=2); lab, n = nd.label(nd.binary_dilation(m, iterations=2) & syns); st = np.r_[0, nd.sum(lab > 0, lab, range(1, n + 1))]; w = nd.gaussian_filter((st[lab] > .002 * L.size).astype(float), 1.)
    def skala(del_, par): lo, hi = np.percentile(L[del_ & syns], (4, 96)); return np.array(par[0]) + (np.array(par[1]) - par[0]) * np.clip((L - lo) / (hi - lo), -.12, 1.12)[..., None]
    ny = skala(w < .5, lov); ny = ny * (1 - w[..., None]) + skala(w > .5, stam) * w[..., None] if stam else ny
    a[..., :3] = ny.clip(0, 255); return Image.fromarray(a.astype(np.uint8))
MARK = 34          # så mycket mark (px) under stammarnas fot i eukalyptus-fjarran
def pa_marken(im):
    """raden längst bort får mark att stå på: en mjuk skugga under stammarna och låga tuvor framför fötterna, som annars slutar tvärt mitt i gräset (Sanna 1/1: "some trees are floating")"""
    W, h = im.width, im.height; rng = np.random.default_rng(138); sk = Image.new('L', (W, h + MARK), 0); ImageDraw.Draw(sk).ellipse((40, h - 22, W - 40, h + 20), fill=150); sk = np.asarray(sk).astype(float); sk = nd.gaussian_filter(sk, (7, 26))
    ut = Image.fromarray(np.dstack([np.full(sk.shape, v, np.uint8) for v in (86, 130, 108)] + [sk.clip(0, 255).astype(np.uint8)])); ut.alpha_composite(Image.fromarray(np.vstack([np.asarray(im), np.zeros((MARK, W, 4), np.uint8)])))
    tuv = Image.new('RGBA', (2 * W, 2 * (h + MARK))); d = ImageDraw.Draw(tuv); al = np.asarray(im)[-14:, :, 3].max(0) > 120; lab, n = nd.label(al)
    for x in [x for i in range(n) for x in np.flatnonzero(lab == i + 1).mean() + rng.uniform(-34, 34, 9)]:
        b, top, lut = rng.uniform(5, 9), rng.uniform(13, 30), rng.uniform(-9, 9); f = np.array((108, 152, 118)) + rng.uniform(-9, 16); y = h + rng.uniform(1, 9); d.polygon([(2 * (x - b), 2 * y), (2 * (x + lut), 2 * (y - top)), (2 * (x + b), 2 * y)], fill=(*f.astype(int), 255)); d.ellipse((2 * (x - b), 2 * (y - 3), 2 * (x + b), 2 * (y + 3)), fill=(*f.astype(int), 255))
    ut.alpha_composite(tuv.resize((W, h + MARK), Image.LANCZOS)); return ut
def ihop(a, b, ner=False): ut = Image.new('RGBA', (a.width, a.height + b.height) if ner else (a.width + b.width, a.height)); ut.paste(a, (0, 0)); ut.paste(b, (0, a.height) if ner else (a.width, 0)); return ut
def oppna(n):
    o = lambda f: Image.open(A / f'lager/{f}.png').convert('RGBA')
    if n == 'stam-lang': s = o('stam'); s = s.crop((0, 8, s.width, s.height - 8)); return ihop(s, s.transpose(Image.FLIP_TOP_BOTTOM), True)          # två varv, för den smala, höga stammen koalan sitter i
    if n == 'strand-start': s = o('strand'); return s.crop((0, 0, s.width // 2, s.height))          # den runda början, sedan `strand` varv efter varv
    if n in ('strand', 'back'): s = o(n); a, b, y0, y1 = (s.width // 2, round(s.width * .9), 0, s.height) if n == 'strand' else (20, s.width - 20, 8, s.height - 12); s = s.crop((a, y0, b, y1)); return ihop(s, s.transpose(Image.FLIP_LEFT_RIGHT))
    if n == 'sjo-hel-liten': return o('sjo-hel')
    if n == 'stam-liten': return o('stam')
    if n == 'hal-liten':          # utan vattnet, och rundad upptill: en kulle med hålet i
        im, h = halet(); im = im.crop((0, 0, im.width, round(h[3]) - 4)); R = round(.42 * im.height); m = Image.new('L', (im.width, im.height + R), 0); ImageDraw.Draw(m).rounded_rectangle((0, 0, im.width - 1, im.height + R - 1), R, fill=255)
        a = np.asarray(im).copy(); a[..., 3] = np.minimum(a[..., 3], np.asarray(m)[:im.height]); return Image.fromarray(a)
    if n in ('sjo-remsa', 'saltstrand'): s = o(n); k = .07 if n == 'sjo-remsa' else .15; s = s.crop((round(s.width * k), 24 if n == 'sjo-remsa' else 0, round(s.width * (1 - k)), s.height - 12)); return ihop(s, s.transpose(Image.FLIP_LEFT_RIGHT))
    return utan_glipor(o(n)) if n in ('gras-hogt', 'vass', 'gras-gul-remsa') else o(n)
def main():
    [f.unlink() for f in M.glob('australien*')]; bild = {}
    for n, h in LAGER:
        im = oppna(n); im = farga(im, *FARGER[n]) if n in FARGER else im; im = pa_marken(im) if n == 'eukalyptus-fjarran' else im; im = P.spara(im, h, f'australien-{n}.png'); bild[n.replace('-', '_').upper()] = (f'australien-{n}.png', im.width / im.height)
    for n in ('skog', 'rod'): Image.open(A / f'lager/{n}.jpg').resize(P.eget(2020, 1137), Image.LANCZOS).save(M / f'australien-{n}.jpg', quality=93)
    matt = {}; fikan(bild, matt); rutor, punkter = {}, {}
    for djur, sl in (('koala', .42), ('nabbdjur', .45), ('kanguru', .46)):          # delens ruta i riggens px (1024), -liten till fikan och slutet
        D = A / 'dockor' / djur; rutor[djur] = {}; punkter[djur] = json.loads((D / 'punkter.json').read_text()); L = json.loads((D / f'{djur}-rigg.json').read_text())['lager']
        for d in L + [f'kant-{q}' for q in L]:
            im = Image.open(D / f'cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): P.spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'australien-{namn}-{d}.png')
    (H / 'src/australien-rutor.json').write_text(json.dumps(rutor) + '\n')
    rader = ['//! Måtten på Australiens bilder (138), skrivna av ../klipp-australien.py: ändra inte för hand.', 'use crate::paris_matt::Bild;'] + [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in bild.items()] + [f'pub const {c}: [f64; {len(v)}] = {[round(q, 1) for q in v]};' for c, v in matt.items()] + [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in punkter.items() for n, v in q.items()]
    (H / 'src/australien_matt.rs').write_text('\n'.join(rader) + '\n'); print(len(bild), 'lager', round(sum(np.prod(Image.open(f).size) * 4 for f in M.glob('australien*')) / 1e6), 'MB nytt,', round(sum(np.prod(Image.open(f).size) * 4 for f in M.iterdir() if f.suffix in ('.png', '.jpg')) / 1e6), 'MB i hela programmet')
if __name__ == '__main__': main()
