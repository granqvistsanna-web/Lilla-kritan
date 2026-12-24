#!/usr/bin/env python3
"""Sakernas rörliga delar, klippta ur bilderna i assets/rekvisita/gissa-ljudet-hemma/cut/ (orörda), så att det som låter rör sig (Sanna 2026-12-24:
"add more animation to objects overall").   python3 bygg.py [dorr bok …]   -> delar/<sak>/*.png (inte i git, skrivs om med det här skriptet)
Lager i bildens egen duk: telefon, nycklar, klocka, kran, tandborste. Färdiga bildrutor <sak>-NNN: dorr, dammsugare, bok, sang.
Tvättmaskinen har sina lager i ../tvatt/."""
import json, re, shutil, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image
from scipy import ndimage as nd
HAR = Path(__file__).resolve().parent; REK = HAR.parents[4] / 'assets/rekvisita'; DATA = HAR.parent / 'fframes/data'
sys.path.insert(0, str(REK / 'gissa-siluett')); sys.dont_write_bytecode = True
from bygg import KANT, fyll, kantad
R = KANT * 1000   # den vita kanten i px, som i cut/
rng = np.random.default_rng(7)

def las(n):
    """(rgb utan vit kant, alfa utan kant): formen är konturen som siluetten ritas efter"""
    a = np.asarray(Image.open(REK / f'gissa-ljudet-hemma/cut/{n}.png').convert('RGBA')).astype(np.float32); H, W = a.shape[:2]
    m = np.zeros((H * 2, W * 2), np.uint8)
    p = [np.round(np.array(re.findall(r'[-\d.]+', d), float).reshape(-1, 2) * 32).astype(np.int32) for d in json.load(open(DATA / f'{n}.json'))['form'].split('Z') if d.strip()]
    cv2.fillPoly(m, p, 255, shift=4); al = cv2.resize(m, (W, H), interpolation=cv2.INTER_AREA) / 255.
    inne = nd.binary_erosion(al > .5, iterations=5); return fyll(a[..., :3], inne, ~inne & (al > 0)), al
def rutnat(al): return np.mgrid[:al.shape[0], :al.shape[1]].astype(np.float32)
mjuk = lambda d: np.clip(d + .5, 0, 1)
steg = lambda a, b, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - a) / (b - a), 0, 1))
def poly(al, p):
    m = np.zeros(al.shape, np.uint8); cv2.fillPoly(m, [np.round(np.array(p) * 16).astype(np.int32)], 255, cv2.LINE_AA, 4); return m / 255.
def kapsel(al, a, b, r):
    y, x = rutnat(al); a, b = np.array(a, float), np.array(b, float); d = b - a; t = np.clip(((x - a[0]) * d[0] + (y - a[1]) * d[1]) / (d @ d), 0, 1); return mjuk(r - np.hypot(x - a[0] - t * d[0], y - a[1] - t * d[1]))
def spara(sak, n, x, f=1.):
    im = Image.fromarray(x) if x.dtype == np.uint8 else Image.fromarray(np.dstack([x]).clip(0, 255).astype(np.uint8))
    if f != 1: im = im.convert('RGBa').resize((round(im.width * f), round(im.height * f)), Image.LANCZOS).convert('RGBA')
    im.save(HAR / sak / f'{n}.png')
def lager(sak, n, rgb, al, kant=True):
    """delen utan kant, och dess vita kant för sig (alla kanter ligger bakom alla delar)"""
    spara(sak, n, np.dstack([rgb, al * 255]))
    if kant: spara(sak, n + '-kant', kantad(np.full(rgb.shape, 255.), al, R))

def telefon():
    rgb, al = las('telefon'); l, k = nd.label(al > .5); st = nd.sum(al > .5, l, range(1, k + 1)); ord_ = np.argsort(st)[::-1] + 1
    nar = l[tuple(nd.distance_transform_edt(l == 0, return_indices=True)[1])]
    lager('telefon', 'kropp', rgb, al * (nar == ord_[0]))
    b = sorted(ord_[1:5], key=lambda i: nd.center_of_mass(l == i)[1])   # vänster ytter, vänster inner, höger inner, höger ytter
    for i, n in zip(b, ('v2', 'v1', 'h1', 'h2')): lager('telefon', n, rgb, al * (nar == i))
    y, x = rutnat(al); gron = nd.binary_opening((rgb[..., 1] > rgb[..., 2] + 25) & (al > .5), iterations=3); cy, cx = nd.center_of_mass(gron); r = np.sqrt(gron.sum() / np.pi)
    print('telefon: knappen', round(cx), round(cy), round(r)); lager('telefon', 'knapp', rgb, mjuk(r - 1 - np.hypot(x - cx, y - cy)), False)

def nycklar():
    rgb, al = las('nycklar'); y, x = rutnat(al); bas = al.copy()
    for n, (cx, cy), r, (a0, a1), ut in (('nyckel-v', (474, 716), 137, (79, 126), (y > 862) & (x < 640)), ('nyckel-h', (714, 689), 150, (32, 83), (x + y > 1650) & (x > 660))):
        d = np.hypot(x - cx, y - cy); v = np.degrees(np.arctan2(y - cy, x - cx)); s = (d > r - 3) & (((v > a0) & (v < a1) & (d < r + 90)) | ut)
        rot = (d <= r - 2) & (d > r - 30) & (v > a0 + 9) & (v < a1 - 9)   # skaftets rot går in i öglan
        lager('nycklar', n, rgb, al * (s | rot)); bas *= ~s
    lager('nycklar', 'ring', rgb, bas)

def klocka():
    rgb, al = las('klocka'); y, x = rutnat(al); C = (627., 750.)
    tim, minut, nav = kapsel(al, C, (484, 638), 32), kapsel(al, C, (887, 590), 17), mjuk(55 - np.hypot(x - C[0], y - C[1]))
    m = nd.binary_dilation(np.maximum(np.maximum(tim, minut), nav) > .02, iterations=9); kvar = m.copy(); ren = rgb.copy(); d = np.hypot(x - C[0], y - C[1])
    mitt = kvar & (d < 80); ren[mitt] = np.roll(rgb, (-150, -60), (0, 1))[mitt]; kvar &= ~mitt   # mitten: slät tavla längre ner
    for v in (90, 180, 270, 120, 60):   # tavlan vriden hela timsteg: där visarna är finns ren tavla, med strecken på rätt ställe
        M = cv2.getRotationMatrix2D(C, v, 1); f, mm = cv2.warpAffine(rgb, M, al.shape[::-1]), cv2.warpAffine(m.astype(np.float32), M, al.shape[::-1]) > .01; t = kvar & ~mm; ren[t] = f[t]; kvar &= ~t
    vis = lambda m: m * mjuk((235 - rgb[..., 1]) / 12)   # bara det röda
    lager('klocka', 'timvisare', rgb, np.minimum(vis(tim), al), False); lager('klocka', 'minutvisare', rgb, np.minimum(vis(minut), al), False); lager('klocka', 'nav', rgb, nav, False)
    ben = {n: al * poly(al, p) for n, p in (('ben-v', [(240, 1240), (240, 1100), (330, 1010), (440, 1110), (400, 1240)]), ('ben-h', [(1010, 1240), (1010, 1100), (920, 1010), (815, 1110), (860, 1240)]))}
    hammare = al * poly(al, [(545, 225), (725, 225), (725, 312), (668, 312), (668, 366), (600, 366), (600, 312), (545, 312)])
    ute = np.hypot(x - C[0], y - C[1]) > 407
    bas = al * ~(ute & ((ben['ben-v'] + ben['ben-h']) > 0)) * ~((hammare > 0) & (y < 348))
    for n, b in ben.items(): lager('klocka', n, rgb, b)
    lager('klocka', 'hammare', rgb, hammare); lager('klocka', 'kropp', ren, bas)

def kran():
    rgb, al = las('kran'); y, x = rutnat(al); drop = al * ((x > 900) & (y > 648)); K = (500., 842.)
    d = np.hypot(x - K[0], y - K[1]); hand = al * np.maximum(mjuk(97 - d), ((x < 470) & (y > 690) & (y < 930)) * 1.)
    v = np.interp(y, [740, 940], [479, 463]); ror = mjuk(x - v) * ((x < 640) & (y > 600) & (y < 1000)); under = (hand > 0) | (d < 101)
    fylld = rgb.copy(); f2 = cv2.remap(rgb, (x - (v - 479)).astype(np.float32), y - 200, cv2.INTER_LINEAR); fylld[under] = f2[under]; bas = np.where(under, ror, al * (drop == 0))
    lager('kran', 'kropp', fylld, bas); lager('kran', 'handtag', rgb, hand); lager('kran', 'droppe', rgb, drop)
    ys, xs = np.nonzero(drop > .5); print('kran: droppen', xs.min(), xs.max(), ys.min(), ys.max())
    # strålen: samma blå krita, ljusare strimmor nedåt; 600 px period
    farg = np.median(rgb[drop > .9], 0); h, w = 600, 100; br = rng.normal(size=(h, w)); g = nd.gaussian_filter(br, (26, 1.6), mode='wrap'); g /= g.std(); k = nd.gaussian_filter(rng.normal(size=(h, w)), .9, mode='wrap'); k /= k.std()
    t = np.clip((g - .7) / 1.1, 0, 1)[..., None] * .55; f = farg * (1 - t) + np.array([150, 214, 255]) * t + 6 * k[..., None]; spara('kran', 'strale', np.tile(f, (3, 1, 1)))

def tandborste():
    rgb, al = las('tandborste'); y, x = rutnat(al); ljus = (rgb[..., 1] > 165) & (al > .5) & (x > 1240) & (x < 1700) & (y < 680); l, k = nd.label(nd.binary_closing(ljus, iterations=5)); b = l == 1 + np.argmax(nd.sum(ljus, l, range(1, k + 1)))
    b = nd.binary_fill_holes(b | ((y < 560) & (x > 1240) & (x < 1700) & (al > .5))); bm = np.clip(cv2.GaussianBlur(b.astype(np.float32), (0, 0), 1), 0, 1); lager('tandborste', 'borst', rgb, np.minimum(bm, al))
    # huvudet bakom borsten: överkanten är en mjuk båge mellan de rosa hörnen, färgen kommer underifrån
    stor = nd.binary_dilation(b, iterations=5); xs = np.arange(al.shape[1]); topp = np.interp(xs, [1230, 1275, 1330, 1600, 1665, 1700], [612, 588, 580, 580, 588, 612]); rosa = fyll(rgb, (al > .9) & ~stor & (y > 640) & (y < 760), stor)
    rosa = np.where(stor[..., None], np.stack([np.take_along_axis(rgb[..., c], np.clip(662 + (655 - y) * .7, 0, al.shape[0] - 1).astype(int), 0) for c in range(3)], -1), rgb)
    lager('tandborste', 'skaft', rosa, np.where(stor, mjuk(y - topp[None]) * ((x > 1255) & (x < 1690)), al)); ys, xx = np.nonzero(b); print('borst', xx.min(), xx.max(), ys.min(), ys.max())

def dorr():
    rgb, al = las('dorr'); y, x = rutnat(al); H, W = al.shape; F = .65
    Q = np.float32([(351, 277), (846, 193), (846, 1298), (351, 1215)]); w, h = 655, 975; plan = np.float32([(0, 0), (w, 0), (w, h), (0, h)]); T = cv2.getPerspectiveTransform(Q, plan)
    blad = cv2.warpPerspective(rgb, T, (w, h), flags=cv2.INTER_CUBIC, borderMode=cv2.BORDER_REPLICATE); yy, xx = np.mgrid[:h, :w].astype(np.float32); q = np.hypot(np.maximum(np.abs(xx - w / 2) - w / 2 + 34, 0), np.maximum(np.abs(yy - h / 2) - h / 2 + 34, 0)); ba = np.where(xx < w / 2, 1., mjuk(34 - q))
    for a0, a1 in ((120, 270), (690, 850)): blad[a0:a1, :44] = blad[a0 + 210 if a0 < 400 else a0 - 210:a1 + 210 if a0 < 400 else a1 - 210, :44]   # gångjärnen hör till karmen
    # handtaget: rosen speglad från höger, skaftet eget
    p = cv2.perspectiveTransform(np.float32([[(757, 764), (812, 764), (607, 768)]]), T)[0]; (rx, ry), (hx, hy) = p[0], p[2]
    grepp = np.maximum(mjuk(37 - np.hypot(xx - np.clip(xx, hx + 26, rx), yy - np.interp(xx, [hx, rx], [hy, ry]))), 0); rent = blad.copy(); st = nd.binary_dilation(grepp > .02, iterations=14)
    ren_yta = blad[:, np.abs(((np.arange(w) - 345) + 145) % 290 - 145) * -1 + 345]; rent[st] = ren_yta[st]   # slät yta strax till vänster om handtaget, speglad
    ros = mjuk((1 - np.hypot((xx - 549) / 69, (yy - 504) / 68)) * 68)[..., None]; brun = np.median(blad[484:524, 592:606].reshape(-1, 3), 0); lj = ren_yta.mean(-1, keepdims=True); rent = rent * (1 - ros) + (brun + (lj - np.median(lj[420:590]))) * ros
    # karmen utan blad: tvärbiten och tröskeln får sin färg från den bit som syns till höger om bladet
    hal = (x > 351) & (x < 990) & (y > 251) & (y < 1206); lp = nd.binary_dilation(poly(al, [(351, 255), (846, 186), (846, 1300), (351, 1217)]) > 0, iterations=10) & (y > 150)
    ix = (862 + np.abs((x - 862) % 236 - 118)).astype(int); karm = rgb.copy(); karm[lp] = rgb[y.astype(int)[lp], ix[lp]]; lucka = lp & (x < 351); karm[lucka] = rgb[lucka]
    karm[hal] = (222, 150, 10)
    ka = np.where((lp | (y > 1222)) & (x > 351) & (x < 880), ((y < 251) | ((y >= 1206) & (y < 1222))) * 1., al) * ~hal
    gang = al * np.maximum(poly(al, [(322, 390), (370, 390), (370, 512), (322, 512)]), poly(al, [(318, 960), (368, 960), (368, 1084), (318, 1084)]))   # gångjärnen ligger överst
    def ruta(oppen, vrid):
        """oppen 1 = som i bilden, 0 = stängd; vrid = handtaget i grader neråt"""
        t = rent.copy()
        M = cv2.getRotationMatrix2D((float(rx), float(ry)), vrid, 1); g = cv2.warpAffine(grepp, M, (w, h))[..., None]; t = t * (1 - g) + cv2.warpAffine(blad, M, (w, h), borderMode=cv2.BORDER_REPLICATE) * g
        fi = np.arcsin(np.clip(oppen, 0, 1) * np.sin(np.radians(41))); s = np.sin(fi) / np.sin(np.radians(41)); X = 351 + 495 * np.cos(fi) / np.cos(np.radians(41)); X = min(X, 996) if s < .3 else X
        q = np.float32([(351, 249 + 13 * s), (X, 249 - 56 * s), (X, 1211 + 87 * s), (351, 1211 + 4 * s)]); M = cv2.getPerspectiveTransform(plan, q)
        b = cv2.warpPerspective(t, M, (W, H), flags=cv2.INTER_AREA, borderMode=cv2.BORDER_REPLICATE); a = cv2.warpPerspective(ba.astype(np.float32), M, (W, H))
        A = np.maximum(ka, a); f = karm * (1 - a[..., None]) + b * a[..., None]; f = f * (1 - gang[..., None]) + rgb * gang[..., None]
        if s < .3: sp = (x > 700) & (x < 1000) & (y > 240) & (y < 1215); f[sp & (A < .5)] = (222, 150, 10); b2 = np.maximum(A, sp); f = np.where((sp & (A < 1))[..., None], f * A[..., None] + np.array([222, 150, 10]) * (1 - A[..., None]), f); A = b2   # springan i den stängda dörren
        kant = nd.gaussian_filter(a, 1) * (np.abs(x - X) < 5) * (s < .25); f = f * (1 - .35 * kant[..., None]) + np.array([214, 134, 0]) * .35 * kant[..., None]
        return kantad(f, A, R)
    N = 18; n = 0
    for i in range(N + 1): spara('dorr', f'dorr-{n:03}', ruta(i / N, 0), F); n += 1          # 0 stängd … 18 öppen
    for i in range(1, 7): spara('dorr', f'dorr-{n:03}', ruta(0, 26 * i / 6), F); n += 1       # 19–24 handtaget trycks ner
    for i in range(1, 9): u = i / 8; spara('dorr', f'dorr-{n:03}', ruta(u * .5, 26 * (1 - u)), F); n += 1   # 25–32 öppnas till hälften medan handtaget går upp, sedan 10–18
    print('dorr', n)

def dammsugare():
    a = np.asarray(Image.open(REK / 'gissa-ljudet-hemma/cut/dammsugare.png').convert('RGBa')).astype(np.float32); H, W = a.shape[:2]; y, x = np.mgrid[:H, :W].astype(np.float32); F = .88
    P = np.array([(345, 628), (576, 241), (606, 185), (655, 160), (701, 172), (742, 200), (757, 240), (758, 314), (742, 370), (737, 410), (748, 466), (790, 526), (850, 556), (900, 563)], float)
    p = np.concatenate([np.linspace(P[i], P[i + 1], 24, endpoint=False) for i in range(len(P) - 1)] + [P[-1:]]); p = np.stack([nd.gaussian_filter1d(p[:, c], 5, mode='nearest') for c in (0, 1)], 1)
    L = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; s0 = L[np.argmin(np.hypot(p[:, 0] - 700, p[:, 1] - 172))]; U = (L - s0) / (L[-1] - s0)   # 0 = där slangen börjar, 1 = vid kroppen
    d = np.full((H, W), 1e9, np.float32); u = np.zeros((H, W), np.float32); qx = u.copy(); qy = u.copy()
    for (px, py), uu in zip(p, U): e = np.hypot(x - px, y - py); m = e < d; d[m] = e[m]; u[m] = uu; qx[m] = px; qy[m] = py
    vikt = 1 - steg(.05, .95, u); vikt[x > 905] = 0; vikt = cv2.GaussianBlur(vikt, (0, 0), 6); kropp = steg(905, 1010, x)
    N = 36   # ett varv = 1,2 s: munstycket fram och tillbaka, en klump damm genom slangen. Varv 0 är starten, varv 1 går runt
    for n in range(2 * N):
        f = n / N; dx = -46 * np.sin(2 * np.pi * f) * steg(0, .5, f); c = (f % 1) * 1.5 - .25; b = (.42 if f >= 1 or c > 0 else 0) * np.exp(-((u - c) / .10) ** 2) * (u > -.02) * (u < 1.0) * steg(78, 60, d); sv = .028 * (.5 - .5 * np.cos(2 * np.pi * f * 2)) * steg(0, .4, f)
        dx = np.float32(dx); sx = x - dx * vikt; sy = y.copy(); v2 = cv2.remap(vikt, sx, sy, cv2.INTER_LINEAR); sx = x - dx * v2
        g = b / (1 + b); sx -= (x - qx) * g; sy -= (y - qy) * g; sy = sy + kropp * (770 - y) * sv / (1 + sv)
        o = cv2.remap(a, sx.astype(np.float32), sy.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT).clip(0, 255).astype(np.uint8); o[..., :3] = np.minimum(o[..., :3], o[..., 3:])
        im = Image.frombytes('RGBa', (W, H), o.tobytes()).resize((round(W * F), round(H * F)), Image.LANCZOS).convert('RGBA'); im.save(HAR / f'dammsugare/dammsugare-{n:03}.png')
    print('dammsugare', 2 * N)

def sang():
    a = np.asarray(Image.open(REK / 'gissa-ljudet-hemma/cut/sang.png').convert('RGBa')).astype(np.float32); H, W = a.shape[:2]; y, x = np.mgrid[:H, :W].astype(np.float32); F = .9
    kudde = steg(285, 385, x) * (1 - steg(450, 545, x)) * (1 - steg(430, 660, y)); tacke = steg(500, 760, x) * (1 - steg(1010, 1275, x)) * (1 - steg(560, 860, y))
    def ruta(n, k, t):   # k: kudden trycks ner k px, t: täcket höjs t px
        sy = y + tacke * t - kudde * k; o = cv2.remap(a, x, sy.astype(np.float32), cv2.INTER_CUBIC, borderMode=cv2.BORDER_CONSTANT).clip(0, 255).astype(np.uint8); o[..., :3] = np.minimum(o[..., :3], o[..., 3:])
        Image.frombytes('RGBa', (W, H), o.tobytes()).resize((round(W * F), round(H * F)), Image.LANCZOS).convert('RGBA').save(HAR / f'sang/sang-{n:03}.png')
    for i in range(9): ruta(i, 30 * i / 8, -12 * i / 8)          # 0–8: någon lägger sig, kudden och täcket trycks ner
    for i in range(1, 25): ruta(8 + i, 0, 52 * i / 24)            # 9–32: täcket höjs av andetaget
    print('sang', 33)

def bok():
    rgb, al = las('bok'); y, x = rutnat(al); H, W = al.shape; F = .9; SP = 658.
    creme = nd.binary_opening((rgb[..., 0] > 225) & (rgb[..., 2] > 150) & (rgb[..., 2] < 240) & (al > .5), iterations=3); l, k = nd.label(creme); creme = l == 1 + np.argmax(nd.sum(creme, l, range(1, k + 1))); creme = nd.binary_fill_holes(creme)
    def sida(tecken):
        """sidans hörn och bågar: x = SP ± u (Wt..Wb), y mellan över- och underkanten"""
        kol = lambda xx: np.nonzero(creme[:, int(round(xx))])[0]; ytter = lambda r: abs((np.nonzero(creme[r])[0].max() if tecken > 0 else np.nonzero(creme[r])[0].min()) - SP)
        Wt, Wb = ytter(330), ytter(880); k = (Wb - Wt) / 550; Wt, Wb = Wt - k * 70, Wb + k * 20; uu = np.linspace(0, 1, 41); ug = np.clip(uu, .012, .93)
        T = np.array([kol(SP + tecken * u * Wt).min() for u in ug], float); B = np.array([kol(SP + tecken * u * Wb).max() for u in ug], float)
        return Wt, Wb, np.interp(uu, ug, nd.gaussian_filter1d(T, 1, mode='nearest')), np.interp(uu, ug, nd.gaussian_filter1d(B, 1, mode='nearest'))
    G = {1: sida(1), -1: sida(-1)}; print('bok', [round(G[s][i]) for s in (1, -1) for i in (0, 1)], 'rygg', G[1][2][0], G[1][3][0])
    PW, PH = 640, 860
    def text(upplagg, fro):
        """en sidas text sedd rakt framifrån: rader av mjuk krita i stycken, inga bokstäver. upplagg: 'r' rubrik, 't' rad, 'i' indragen, 'k' kort, '-' mellanrum, 'b' bild (fyra rader)"""
        q = np.random.default_rng(fro); m = np.zeros((PH, PW), np.float32); f = np.zeros((PH, PW, 3), np.float32); f[:] = (142, 128, 122); yy = 92
        def rad(x0, x1, yy, tj, farg=None):
            L = np.zeros((PH, PW), np.uint8); p = [(xx, yy + 2.5 * np.sin(xx / 47 + fro) + q.normal() * .3) for xx in np.arange(x0, x1, 14)]; cv2.polylines(L, [np.round(np.array(p) * 16).astype(np.int32)], False, 255, tj, cv2.LINE_AA, 4); L = L / 255.; m[:] = np.maximum(m, L)
            if farg: f[L > 0] = farg
        for c in upplagg:
            if c == 'r': rad(150, 490, yy + 4, 26, (70, 104, 186)); yy += 76
            elif c == '-': yy += 26
            elif c == 'b':
                X0, X1, Y0, Y1 = 120, 520, yy - 14, yy + 206; b = np.zeros((PH, PW), np.uint8); cv2.rectangle(b, (X0, Y0), (X1, Y1), 255, -1); in_ = b > 0; fy, fx = np.mgrid[:PH, :PW]; him = np.array([176, 216, 236]); gr = np.array([132, 182, 96])
                kulle = fy > Y1 - 62 - 34 * np.sin((fx - X0) / 400 * np.pi); f[in_] = np.where(kulle[in_][:, None], gr, him); f[in_ & (np.hypot(fx - 440, fy - Y0 - 62) < 34)] = (246, 196, 62); m[in_] = 1.
                r = np.zeros((PH, PW), np.uint8); cv2.rectangle(r, (X0, Y0), (X1, Y1), 255, 9, cv2.LINE_AA); f[r > 90] = (142, 128, 122); m[:] = np.maximum(m, r / 255.); yy += 262
            else: x0 = 118 if c == 'i' else 74; rad(x0, {'k': 250 + q.integers(0, 150)}.get(c, 548 + q.integers(-34, 22)), yy, 17); yy += 46
        gx, gy = [cv2.GaussianBlur(q.normal(size=(PH, PW)).astype(np.float32), (0, 0), 6) * 26 for _ in 'xy']; yy_, xx_ = np.mgrid[:PH, :PW].astype(np.float32); m = cv2.remap(m, xx_ + gx, yy_ + gy, cv2.INTER_LINEAR)
        k = cv2.GaussianBlur(q.normal(size=(PH, PW)).astype(np.float32), (0, 0), 1.3); k /= k.std(); return f, m * np.clip(.86 + .3 * k, .25, 1) * .92
    V = [text('rtttk-btttk', 3), text('bittk-ittttk', 11)]; Hs = [text('ittttk-itttk-ittk', 5), text('rtttk-itttk-ittk', 17)]   # uppslag 0 och 1: vänster, höger
    pap = cv2.resize(rgb[380:800, 720:1080], (PW, PH), interpolation=cv2.INTER_CUBIC)
    def blad(tx, spegel=False):
        f, m = tx; t = pap * (1 - m[..., None]) + f * m[..., None]; yy_, xx_ = np.mgrid[:PH, :PW]; return t
    def natet(G_, tecken, vinkel=None):
        """nätets punkter (kolumn i u, v 0/1): platt sida, eller sidan som vänds (vinkel per u, radianer; 0 = höger, pi = vänster)"""
        n = 41; uu = np.linspace(0, 1, n)
        if vinkel is None: Wt, Wb, T, B = G_; return np.stack([np.stack([SP + tecken * uu * Wt, T], 1), np.stack([SP + tecken * uu * Wb, B], 1)])
        h, v = G[1], G[-1]; du = np.diff(uu, prepend=0); cx, cz = np.cumsum(np.cos(vinkel) * du), np.cumsum(np.sin(vinkel) * du); k = (1 - cx) / 2   # k: 0 vid höger sida, 1 vid vänster
        kk = k[-1]; per = 1 + .17 * cz; ut = []
        for i, (Wa, j) in enumerate(((0, 2), (1, 3))):
            bas = h[j] * (1 - kk) + v[j] * kk; platt = np.interp(np.abs(cx), uu, bas); Y = 640 + (platt - 640) * per - 34 * cz; ut.append(np.stack([SP + cx * (h[Wa] * (1 - kk) + v[Wa] * kk) * (1 + .05 * cz), Y], 1))
        return np.stack(ut)
    def rita(duk, nat, tex, spegel, ljus=None, kant=False):
        """texturen i remsor mellan nätets kolumner. spegel: u går åt vänster på sidan (vänstersidor, baksidan)"""
        S = 2; hh, ww = H * S, W * S; n = nat.shape[1]; lag = np.zeros((hh, ww, 3), np.float32); tack = np.zeros((hh, ww), np.uint8); q = nat * S
        for i in range(n - 1):
            ta, tb = i / (n - 1) * PW, (i + 1) / (n - 1) * PW; src = np.float32([(ta, 0), (tb, 0), (tb, PH), (ta, PH)]);
            if spegel: src[:, 0] = PW - src[:, 0]
            dst = np.float32([q[0, i], q[0, i + 1], q[1, i + 1], q[1, i]])
            if abs(cv2.contourArea(dst)) < 2: continue
            x0, y0 = np.floor(dst.min(0)).astype(int) - 2; x1, y1 = np.ceil(dst.max(0)).astype(int) + 3; o = np.float32([x0, y0]); M = cv2.getPerspectiveTransform(src, dst - o)
            r = cv2.warpPerspective(tex.astype(np.float32), M, (x1 - x0, y1 - y0), flags=cv2.INTER_LINEAR, borderMode=cv2.BORDER_REPLICATE); mm = np.zeros((y1 - y0, x1 - x0), np.uint8); cv2.fillConvexPoly(mm, np.round((dst - o) * 16).astype(np.int32), 255, cv2.LINE_8, 4); mm = cv2.dilate(mm, np.ones((3, 3), np.uint8)) > 0
            yy_, xx_ = slice(max(y0, 0), min(y1, hh)), slice(max(x0, 0), min(x1, ww)); sy, sx = slice(yy_.start - y0, yy_.stop - y0), slice(xx_.start - x0, xx_.stop - x0); mm = mm[sy, sx]
            lag[yy_, xx_][mm] = (r * (1 if ljus is None else ljus[i]))[sy, sx][mm]; tack[yy_, xx_][mm] = 255
        if kant:
            ram = np.concatenate([q[0], q[1][::-1]]); cv2.polylines(lag, [np.round(ram * 16).astype(np.int32)], True, (222, 200, 158), 9, cv2.LINE_AA, 4); L = np.zeros((hh, ww), np.uint8); cv2.polylines(L, [np.round(ram * 16).astype(np.int32)], True, 255, 9, cv2.LINE_AA, 4); tack = np.maximum(tack, L)
        lag, t = cv2.resize(lag, (W, H), interpolation=cv2.INTER_AREA), cv2.resize(tack, (W, H), interpolation=cv2.INTER_AREA) / 255.; return lag, t
    def uppslag(v, h):
        d = rgb.copy(); inne = cv2.GaussianBlur(nd.binary_erosion(creme, iterations=6).astype(np.float32), (0, 0), 1)
        for tx, s in ((v, -1), (h, 1)):
            f, m = tx; t4 = np.dstack([f, m * 255 * np.ones_like(m)]);
            fa, _ = rita(None, natet(G[s], s), f, s < 0); ma, ta = rita(None, natet(G[s], s), np.dstack([m] * 3), s < 0); w = (ma[..., 0] * inne * (ta > .5))[..., None]; d = d * (1 - w) + fa * w
        return d
    bild = lambda d, a: kantad(d, a, R)
    U = [uppslag(V[0], Hs[0]), uppslag(V[1], Hs[1])]; spara('bok', 'bok-000', bild(U[0], al), F); spara('bok', 'bok-001', bild(U[1], al), F)
    N = 22
    for vand, (fr, till) in enumerate(((0, 1), (1, 0))):
        under = uppslag(V[fr], Hs[till]); fram, bak = blad(Hs[fr]), blad(V[till])
        for i in range(1, N + 1):
            t = i / (N + 1); t = t * t * (3 - 2 * t); uu = np.linspace(0, 1, 41); slap = 1.0 * np.sin(np.pi * t); vi = np.pi * t - slap * (uu - .45) * (1 if t < .5 else 1); vi = np.clip(vi, .02, np.pi - .02)
            nat = natet(None, 1, vi); mitt = vi.mean(); baksida = np.cumsum(np.cos(vi))[-1] < 0; lj = 1 - .10 * np.sin(vi) ** 2 - .05 * (np.cos(vi) < 0)
            lag, tk = rita(None, nat, bak if baksida else fram, baksida, lj, True)
            sk = cv2.GaussianBlur(np.roll(tk, (14, 10 if not baksida else -10), (0, 1)).astype(np.float32), (0, 0), 13) * .30 * np.sin(np.pi * t) * al * creme   # skuggan på sidan under
            d = under * (1 - sk[..., None]) + np.array([120, 96, 60]) * sk[..., None]; d = d * (1 - tk[..., None]) + lag * tk[..., None]
            spara('bok', f'bok-{2 + vand * N + i - 1:03}', bild(d, np.maximum(al, tk)), F)
    print('bok', 2 + 2 * N)

ALLA = dict(dorr=dorr, telefon=telefon, nycklar=nycklar, klocka=klocka, dammsugare=dammsugare, kran=kran, tandborste=tandborste, bok=bok, sang=sang)
if __name__ == '__main__':
    for n in sys.argv[1:] or ALLA: shutil.rmtree(HAR / n, ignore_errors=True); (HAR / n).mkdir(); ALLA[n]()
