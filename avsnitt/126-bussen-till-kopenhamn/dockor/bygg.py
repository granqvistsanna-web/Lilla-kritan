#!/usr/bin/env python3
"""Köpenhamns två dockor (126): python3 dockor/bygg.py [mas svan …]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är havets (120, dockor/bygg.py) och Paris (124).
Måtten är i 690-rutor (bilden nedskalad till 690 brett)."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('P', H.parents[1] / '124-bussen-till-paris/dockor/bygg.py'); P = importlib.util.module_from_spec(sp); sp.loader.exec_module(P)
B, d, karta, stor = P.B, P.d, P.karta, P.stor; B.H = H; Q = 2400 / 690; PUNKTER = {}

# ---- måsen: klippt direkt ur förlagan, där delarna ligger fritt ovanpå varandra. Det som huvudet och vingen täcker av kroppen fylls i, och benet får en bit till uppåt under magen ----
MAS_FLYTT = {'huvud': (-300, 0), 'vinge': (-300, 850), 'kropp': (250, 60), 'ben': (-700, 380)}          # så ligger de på arket (px)
def mas_ark():
    J = stor(H / 'mas/original/forlaga-v2.jpeg').astype(int); mn = J.min(2); lab = fria(J); vid = lambda x, y: lab == lab[y, x]
    huvud, vinge, ben = vid(800, 300), vid(1400, 600), vid(1242, 1100); hel = vid(1300, 930); k0 = nd.binary_opening(hel, iterations=9); l2, _ = nd.label(k0); k0 = (l2 == l2[930, 1300]) | (l2 == l2[740, 1980]); k0 = hel & nd.binary_dilation(k0, iterations=16)          # magen och stjärten, med konturen men utan det tunna strecket utanför kanten
    topp = [(711, 606), (714, 566), (722, 470), (770, 385), (860, 322), (960, 298), (1044, 299), (1145, 326), (1300, 372), (1500, 420), (1700, 505), (1868, 660), (1960, 690)]
    pol = Image.new('L', J.shape[1::-1]); ImageDraw.Draw(pol).polygon(topp + [(1960, 780), (1800, 758), (1722, 770), (1600, 815), (1300, 900), (1000, 800), (900, 610), (760, 600)], fill=1); kropp = nd.binary_fill_holes(k0 | (np.asarray(pol) > 0))
    K = J.copy(); inre = nd.binary_erosion(k0, iterations=14); _, (yy, xx) = nd.distance_transform_edt(~inre, return_indices=True); dolt = kropp & ~k0 | nd.binary_erosion(kropp, iterations=26) & ~nd.binary_erosion(k0, iterations=7); dolt[540:604, 690:800] = kropp[540:604, 690:800]; K[dolt] = np.stack([nd.gaussian_filter(K[yy, xx][..., c].astype(float), 9) for c in range(3)], -1)[dolt]
    I = Image.fromarray(K.astype(np.uint8)); kant = tuple(int(v) for v in np.median(J[600:760, 712:718][mn[600:760, 712:718] < 215], 0)); ImageDraw.Draw(I).line(topp, fill=kant, width=12, joint='curve')
    r = ImageDraw.Draw(I); gr = tuple(int(v) for v in np.median(K[690:720, 1760:1800].reshape(-1, 3), 0)); r.polygon([(1700, 752), (1722, 716), (1764, 716), (1764, 748), (1742, 758), (1716, 759)], fill=gr); r.ellipse((1842, 660, 1870, 684), fill=gr); r.line([(1630, 799), (1645, 791), (1677, 776), (1718, 766), (1745, 767)], fill=kant, width=11, joint='curve')          # skarven mellan magen och stjärten
    K = np.asarray(I).astype(int)
    L = J.copy(); y0 = np.nonzero(ben.any(1))[0][0] + 22; ben = ben.copy(); L[y0 - 120:y0] = J[y0]; ben[y0 - 120:y0] = ben[y0]; ben[:y0 - 120] = False
    A = np.full((1792, 2400, 3), (70, 120, 230), np.uint8)
    for n, m, src in (('huvud', huvud, J), ('vinge', vinge, J), ('kropp', kropp, K), ('ben', ben, L)):
        m = nd.binary_fill_holes(nd.binary_closing(m, iterations=5)); ys, xs = np.nonzero(m); dx, dy = MAS_FLYTT[n]; A[ys + dy, xs + dx] = src[ys, xs]
    A = P.gradde(A); Image.fromarray(A).save(H / 'mas/dockark.png'); return A
def mas():
    k = 1.55; X = karta(k, (350, 195))
    def bit(n, mitt, fast, plats=None, **q):
        dx, dy = (v / Q for v in MAS_FLYTT[n.removesuffix('-bort')]); p = plats or fast; return d(mitt[0] / Q + dx, mitt[1] / Q + dy, (fast[0] / Q + dx, fast[1] / Q + dy), X(p[0] / Q, p[1] / Q), k, bit=n.removesuffix('-bort'), **q)
    D = {'ben-bort': bit('ben-bort', (1165, 1090), (1242, 940), (1102, 930), mork=.84), 'ben': bit('ben', (1165, 1090), (1242, 940)), 'kropp': bit('kropp', (1300, 640), (1300, 640)), 'huvud': bit('huvud', (690, 310), (800, 340)), 'vinge': bit('vinge', (1440, 576), (1120, 480))}
    PUNKTER['mas'] = dict(fot=X(1175 / Q, 1262 / Q), hoft=X(1242 / Q, 940 / Q))
    return D, dict(lager=list(D), kant=4,
        ansikte=dict(pa='huvud', oga=[.5, .36, .062], kind=[.62, .62, .075]), poser=[{}, {'huvud': 7, 'ben': -22, 'ben-bort': 22, 'vinge': 9}, {'huvud': -42, 'ben': 22, 'ben-bort': -22, 'bl': 0}])

# ---- svanen: tre delar ur dockarket, hopsatta som på förlagan. Halsen böjs i kod (hals() i kopenhamn.rs) ----
SVAN = karta(1.6, (345, 195))
def fria(J):
    """allt som varken är botten eller vit kant, som numrerade bitar"""
    J = J.astype(int); mx, mn = J.max(2), J.min(2); b = np.median(J[:40, :40].reshape(-1, 3), 0); return nd.label(nd.binary_opening(~((mn > 236) & (mx - mn < 14)) & (np.abs(J - b).max(2) >= 16), iterations=3))[0]
def svan_ark():
    """de tre bitarna på blå botten, som måsens"""
    J = stor(H / 'svan/original/ark-v2.jpeg'); lab = fria(J); A = np.full(J.shape, (70, 120, 230), np.uint8)
    for x, y in ((365, 143), (110, 440), (500, 350)): m = nd.binary_fill_holes(nd.binary_closing(lab == lab[round(y * Q), round(x * Q)], iterations=5)); A[m] = J[m]
    A = P.gradde(A); Image.fromarray(A).save(H / 'svan/dockark.png'); return A
def svan():
    k, X = 1.6, SVAN
    D = {'kropp': d(365, 143, (365, 143), X(365, 265), k), 'huvud': d(110, 360, (110, 440), X(184, 265), 1.14 * k), 'vinge': d(508, 365, (420, 400), X(302, 245), k)}
    PUNKTER['svan'] = dict(fot=X(345, 336), hals=[X(0, 90)[1], X(0, 255)[1]], faste=X(190, 265), rygg=X(395, 150))
    return D, dict(lager=list(D), kant=4,
        ansikte=dict(pa='huvud', oga=[.47, .12, .075], kind=[.545, .205, .07]), poser=[{}, {'huvud': 10, 'vinge': 5}, {'huvud': -20, 'vinge': -2, 'bl': 0}])
def svan_klar():
    """halsens nederkant tonas över bröstet, så att skarven inte syns"""
    y = [SVAN(0, v)[1] for v in (262, 312)]; t = np.clip((y[1] - np.arange(1024)) / (y[1] - y[0]), 0, 1)[:, None]
    for f in (H / 'svan/cut/svan-huvud.png', H / 'svan/cut/svan-huvud-kant.png'): a = np.asarray(Image.open(f)).copy(); a[..., 3] = (a[..., 3] * (t * t * (3 - 2 * t))).astype(np.uint8); Image.fromarray(a).save(f, optimize=True)
def vinge_over(K, m, v, s=1.12):
    ys, xs = np.nonzero(v); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1; h, w = round((y1 - y0) * s), round((x1 - x0) * s); y, x = (y0 + y1 - h) // 2, (x0 + x1 - w) // 2
    rgb = np.asarray(Image.fromarray(K[y0:y1, x0:x1]).resize((w, h), Image.LANCZOS)).astype(float); a = np.asarray(Image.fromarray((v[y0:y1, x0:x1] * 255).astype(np.uint8)).resize((w, h), Image.LANCZOS)) / 255
    A = np.zeros(m.shape); A[y:y + h, x:x + w] = a; F = np.zeros(K.shape); F[y:y + h, x:x + w] = rgb; sk = .3 * nd.gaussian_filter(np.roll(A, (12, 6), (0, 1)), 14)[..., None]
    return ((K * (1 - sk) + np.array([120, 105, 100]) * sk) * (1 - A[..., None]) + F * A[..., None]).clip(0, 255).astype(np.uint8), m | (A > .5)
def vilar():
    """den vilande svanen i fikapausen är en enda bild: vita kanter inne i svanen bort, samma ytterkant som dockorna -> lager/svan-vilar.png"""
    J = stor(H / 'svan/original/vilar-v1.jpeg'); I = J.astype(int); b = np.median(I[:40, :40].reshape(-1, 3), 0); lab = fria(J); stl = np.bincount(lab.ravel()); stl[0] = 0
    bitar = np.isin(lab, np.nonzero(stl > 3000)[0]) & (np.abs(I - b).max(2) > 24); hel = nd.binary_erosion(nd.binary_opening(np.abs(I - b).max(2) > 24, iterations=4), iterations=46); m = nd.binary_opening(hel | nd.binary_closing(bitar, iterations=3), iterations=6); l2, _ = nd.label(m); m = l2 == np.bincount(l2.ravel())[1:].argmax() + 1
    K = J.copy(); mx, mn = I.max(2), I.min(2); vit = nd.binary_dilation((mn > 236) & (mx - mn < 14), iterations=3) & m & ~nd.binary_dilation((mn < 215) & bitar, iterations=2); kram = np.median(I[bitar & (mn > 215)], 0); rad = np.nonzero(m.any(1))[0]; nar = nd.binary_closing(m, iterations=26); nar[rad[0] + round(.3 * len(rad)):] = False; m = nd.binary_fill_holes(m | nar); stora = nd.binary_dilation(nd.binary_opening(bitar, iterations=9), iterations=16) & bitar; stora &= ~nd.binary_dilation(nd.binary_dilation(nd.binary_opening((np.abs(I - b).max(2) <= 24) & m, iterations=5), iterations=36) & (I[..., 0] - I[..., 2] > 26), iterations=7); K[m & ~stora] = kram; K[vit] = kram
    hal = nd.binary_opening((np.abs(I - b).max(2) <= 24) & m, iterations=5); y1 = np.nonzero(hal.any(1))[0][-1]; hal = nd.binary_dilation(hal, iterations=104); hal[y1 + 112:] = False
    v = np.minimum(1, 1.6 * nd.gaussian_filter((hal & m).astype(float), 16) ** 2) * (m & ~stora); K = (K + (np.array([203, 214, 222]) - K) * v[..., None]).astype(np.uint8); K = P.gradde(K)          # gluggen mellan halsen och ryggen blir en mjuk skugga
    ys, xs = np.nonzero(m); kk = np.ptp(xs) / 960; v = nd.binary_fill_holes(nd.binary_closing(lab == lab[ys.min() + round(367 * kk), xs.min() + round(496 * kk)], iterations=5)); K, m = vinge_over(K, m, v)          # vingen lite större, över bandet där den vita kanten satt
    ys, xs = np.nonzero(m); r = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; bit = Image.fromarray(np.dstack([K[r], m[r] * 255]).astype(np.uint8)); k = 960 / bit.width
    B.DL.KANT = 6; ut = Image.fromarray(B.DL.kant(B.DL.lagg(bit, dict(hojd=bit.height * k, fast=[0, 0], plats=[32, 32])))); ut = ut.crop(ut.getchannel('A').getbbox()); ut.save(H.parent / 'lager/svan-vilar.png', optimize=True); print('svan-vilar', ut.size)
def ungar():
    """de två ungarna, var för sig, med samma kant -> lager/unge-1.png, unge-2.png, och ögonens plats i lager/matt.json (delar av bilden, radien av bredden)"""
    J = stor(H / 'ungar/original/ungar-v1.jpeg'); lab = fria(J); mj = H.parent / 'lager/matt.json'; X = json.loads(mj.read_text()); X['unge_oga'] = []
    for i, (x, y, oga) in enumerate(((800, 900, (600, 330)), (1650, 950, (1470, 470)))):
        m = nd.binary_fill_holes(nd.binary_closing(lab == lab[y, x], iterations=5)); ys, xs = np.nonzero(m); r = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]; bit = Image.fromarray(np.dstack([J[r], m[r] * 255]).astype(np.uint8)); k = 640 / bit.height
        B.DL.KANT = 8; ut = Image.fromarray(B.DL.kant(B.DL.lagg(bit, dict(hojd=640, fast=[0, 0], plats=[32, 32])))); a = ut.getchannel('A').getbbox(); ut = ut.crop(a); ut.save(H.parent / f'lager/unge-{i + 1}.png', optimize=True)
        X['unge_oga'].append([round(float((oga[0] - xs.min()) * k + 32 - a[0]) / ut.width, 4), round(float((oga[1] - ys.min()) * k + 32 - a[1]) / ut.height, 4), .046]); print('unge', i + 1, ut.size, X['unge_oga'][-1])
    mj.write_text(json.dumps(X, indent=1) + '\n')
def utan_innerkant(n):
    """ingen vit kant inne i djuret (Sanna 2026-12-27): varje del sparas två gånger, utan kant (cut/<djur>-<del>.png) och med hel kant (…-kant.png). Hela djuret ritas först med kant, sedan alla delar utan kant ovanpå, så att vitt bara syns utanför djuret i alla lägen"""
    K, hela = B.DL.kant, []; B.DL.kant = lambda a, utan=None, gor=None: (hela.append(K(a)), K(a, np.ones(a.shape[:2], bool)))[1]
    try: B.bygg(n)
    finally: B.DL.kant = K
    assert len(hela) == len(globals()[n]()[0])
    for d, a in zip(globals()[n]()[0], hela): Image.fromarray(a).save(H / n / f'cut/{n}-{d}-kant.png', optimize=True)
def prov(n):
    s = B.DL.Docka(H / n, n); utan = s.B; med = {d: Image.open(H / n / f'cut/{n}-{d}-kant.png') for d in utan}; P_ = globals()[n]()[1]['poser']; b = Image.new('RGB', (1024 * len(P_), 1024), '#7FA7BE')
    for i, p in enumerate(P_):
        for s.B in (med, utan): v = s.rita(p); b.paste(v, (i * 1024, 0), v)
    b.save(H / n / 'prov.jpg', quality=92)
B.ark = lambda n: globals()[n + '_ark']()
_et = B.etiketter; B.etiketter = lambda J, n: _et(np.minimum(J, 220), n) if J[4, 4, 2] == 230 else _et(J, n)          # måsens ark har blå botten: allt som inte är blått är bitar
if __name__ == '__main__':
    for n in sys.argv[1:] or ('mas', 'svan', 'vilar', 'ungar'):
        if n in ('vilar', 'ungar'): globals()[n](); continue
        setattr(B, n, globals()[n]); utan_innerkant(n); n == 'svan' and svan_klar(); prov(n); (H / n / 'punkter.json').write_text(json.dumps({a: [round(v, 1) for v in p] if isinstance(p[0], float) else p for a, p in PUNKTER[n].items()}) + '\n')
