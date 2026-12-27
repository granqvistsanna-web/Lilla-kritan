#!/usr/bin/env python3
"""Berlins två dockor (128): python3 dockor/bygg.py [sparv vildsvin]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är havets (120), som i 124.
INGEN VIT KANT INNE I DJURET (Sanna 27/12), på samma sätt som 127: varje del klipps helt utan vit kant (cut/<djur>-<del>.png), och delens vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak, bakom hela djuret, med samma vridning.
Delarna klipps direkt ur förlagan (original/forlaga.jpeg), som redan är delad av sin vita kant. Alla punkter är i förlagan sedd 1380 px bred, så dockan byggs ihop precis som på förlagan."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('B', H.parents[1] / '120-bussen-till-havet/dockor/bygg.py'); B = importlib.util.module_from_spec(sp); sp.loader.exec_module(B); B.H = H; d = B.d; DL = B.DL
from scipy import ndimage as nd
from PIL import ImageDraw
V = 1380; F = 2304 / V          # punkterna nedan är i förlagan sedd 1380 px bred, och räknas om till 2304
def yta(shape, *p): im = Image.new('L', shape[::-1]); [ImageDraw.Draw(im).polygon([(x * F, y * F) for x, y in q], fill=255) for q in p]; return np.asarray(im) > 0
class Forlaga:
    """förlagan är redan delad av sin vita kant: varje del är ett eget stycke. Det som ligger dolt (under huvudet, vingen, benen) fylls i med närmaste färg och lite kritkorn"""
    def __init__(s, namn):
        im = Image.open(H / namn / 'original/forlaga.jpeg').convert('RGB'); s.J = np.asarray(im.resize((2304, round(im.height * 2304 / im.width)), Image.LANCZOS)).astype(float); b = s.J[8, 8]
        f = (s.J.min(2) < 232) & (np.abs(s.J - b).max(2) > 30); s.lab, _ = nd.label(nd.binary_opening(f, iterations=3)); s.form = s.lab.shape; s.vit = nd.binary_dilation(nd.binary_opening(s.J.min(2) > 226, iterations=5), iterations=6); s.del_ = {}
    def bit(s, x, y): v = s.lab[round(y * F), round(x * F)]; assert v, (x, y); return nd.binary_fill_holes(nd.binary_closing(s.lab == v, iterations=3)) & ~s.vit          # den vita kanten som ligger inne i en krök är inte djuret
    def fyll(s, namn, akta, ny=None, kant=7, slat=26):
        """akta: det som finns i bilden. ny: hela formen, om den är större. Det nya får färgen från den närmaste äkta punkten `kant` px in"""
        m = akta if ny is None else akta | ny; J = s.J.copy()
        if ny is not None:
            nara = nd.binary_dilation(ny, iterations=kant + 4); rest = nd.binary_dilation(nd.binary_opening(s.J.min(2) > 203, iterations=1), iterations=5) & nara; q = nd.binary_erosion(akta, iterations=kant) & ~rest; u = m & ~akta | (akta & rest) | (akta & ~q & nd.binary_dilation(ny & ~akta, iterations=kant + 2)); _, (yy, xx) = nd.distance_transform_edt(~q, return_indices=True); g = s.J[yy, xx]
            w = nd.gaussian_filter(m.astype(float), slat) + 1e-6; g = np.dstack([nd.gaussian_filter(g[..., c] * m, slat) / w for c in range(3)]); r = np.random.default_rng(4); g += nd.gaussian_filter(r.normal(0, 1, s.form), (1.2, 3))[..., None] * 9
            t = np.clip(nd.gaussian_filter(u.astype(float), 3) * 1.6, 0, 1)[..., None] * m[..., None]; J = J * (1 - t) + g * t
        s.del_[namn] = (J, m)
    def lagg(s, namn):
        """delarna isär på ett vitt ark, 2400 brett. -> {del: förskjutningen i arkets px}"""
        A = np.full((3600, 2400, 3), 255.); x = y = 40; rad = 0; ut = {}
        for k, (J, m) in sorted(s.del_.items(), key=lambda q: -nd.find_objects(q[1][1].astype(int))[0][0].stop + nd.find_objects(q[1][1].astype(int))[0][0].start):
            r = nd.find_objects(m.astype(int))[0]; h, w = r[0].stop - r[0].start, r[1].stop - r[1].start
            if x + w > 2360: x, y, rad = 40, y + rad + 50, 0
            a = nd.gaussian_filter(m[r].astype(float), .7)[..., None]; A[y:y + h, x:x + w] = J[r] * a + 255 * (1 - a); ut[k] = (x - r[1].start, y - r[0].start, w, h, r); x += w + 50; rad = max(rad, h)
        A = A[:y + rad + 40].clip(0, 255).astype(np.uint8); Image.fromarray(A).save(H / namn / 'dockark.png'); s.A = A; return ut
Q = 2400 / 690; ARKET = {}
B.ark = lambda namn: ARKET[namn]
def ihop(namn, f, k, mitt, delar, punkter, **S):
    """delar: {del: vridpunkten på förlagan, eller (vridpunkt, tillval)}. Allt läggs ihop precis som på förlagan, k = riggens px per 1380-ruta"""
    ut = f.lagg(namn); ARKET[namn] = f.A; X = karta(k, mitt); D = {}
    for n, p in delar.items():
        p, val = p if isinstance(p[0], tuple) else (p, {}); dx, dy, w, h, r = ut[n]; D[n] = d((r[1].start + dx + w / 2) / Q, (r[0].start + dy + h / 2) / Q, ((p[0] * F + dx) / Q, (p[1] * F + dy) / Q), X(*p), k * Q / F, **val)
    PUNKTER[namn] = {a: X(*p) for a, p in punkter.items()}; return D, dict(lager=list(D), sjalvkant={}, **S)
def rel(f, n, x, y): r = nd.find_objects(f.del_[n][1].astype(int))[0]; return [round((x * F - r[1].start) / (r[1].stop - r[1].start), 4), round((y * F - r[0].start) / (r[0].stop - r[0].start), 4)]
def sparv():
    f = Forlaga('sparv'); hel = f.bit(480, 700) | f.bit(800, 350); Y = lambda *p: yta(f.form, *p)
    tail = Y([(1000, 445), (1045, 300), (1300, 300), (1300, 480), (1050, 560), (1012, 562)]); ben = Y([(560, 806), (640, 814), (690, 818), (705, 830), (640, 1000), (440, 1000), (440, 830)]); ben2 = Y([(725, 822), (752, 826), (775, 818), (830, 850), (830, 1000), (600, 1000), (640, 880), (700, 850)]) & ~Y([(560, 806), (600, 806), (650, 880), (560, 960), (440, 960)])
    kropp = hel & ~tail & ~ben & ~ben2 & ~Y([(440, 822), (900, 822), (900, 1000), (440, 1000)])
    f.fyll('stjart', hel & tail, Y([(1005, 465), (930, 500), (935, 570), (1015, 556)]))
    f.fyll('kropp', kropp, Y([(338, 480), (352, 420), (420, 350), (560, 290), (690, 292), (760, 330), (900, 430), (1000, 470), (1012, 560), (1022, 585), (985, 650), (900, 742), (700, 700), (500, 560)]))
    f.fyll('huvud', f.bit(560, 180) | Y([(334, 428), (395, 439), (480, 441), (555, 426), (615, 396), (672, 345), (696, 290), (560, 200), (400, 300), (380, 400)])); f.fyll('vinge', f.bit(700, 480))
    f.fyll('ben-bort', hel & ben & ~ben2, Y([(588, 825), (596, 770), (622, 770), (614, 825)])); f.fyll('ben', hel & ben2, Y([(738, 835), (745, 775), (772, 775), (764, 835)]))
    # uppburrad: kroppen lite större, med fjädertofsar runt om
    J, m = f.del_['kropp']; r = 13; yy, xx = np.ogrid[-r:r + 1, -r:r + 1]; m = np.asarray(Image.fromarray(nd.binary_opening(m[::8, ::8], xx * xx + yy * yy <= r * r).astype(np.uint8) * 255).resize(m.shape[::-1], Image.BICUBIC)) > 127; cy, cx = nd.center_of_mass(m); yy, xx = np.indices(f.form).astype(float); a = np.arctan2(yy - cy, xx - cx); n = 21; tofs = 1 - np.abs((a / (2 * np.pi) * n) % 1 * 2 - .7).clip(0, 1); s = 1.10 + .05 * tofs; K = [cy + (yy - cy) / s, cx + (xx - cx) / s]
    f.del_['burr'] = (np.dstack([nd.map_coordinates(J[..., c], K, order=1, mode='nearest') for c in range(3)]), nd.map_coordinates(m.astype(float), K, order=1) > .5)
    return ihop('sparv', f, .82, (730, 530), {'ben-bort': (608, 800), 'ben': (757, 800), 'stjart': (965, 520), 'kropp': (650, 560), 'burr': (650, 560), 'vinge': (640, 455), 'huvud': (570, 380)}, dict(fot=(640, 930)), kant=5,
        ansikte=dict(pa='huvud', oga=[*rel(f, 'huvud', 405, 245), .062], kind=[*rel(f, 'huvud', 470, 345), .075]), poser=[{}, {'huvud': 7, 'vinge': -30, 'stjart': 14}, {'huvud': -16, 'vinge': 9, 'stjart': -14, 'ben': 16, 'ben-bort': 16, 'bl': 0}])
def vildsvin():
    f = Forlaga('vildsvin'); hel = f.bit(800, 400); hu = f.bit(330, 420); Y = lambda *p: yta(f.form, *p)
    svans = Y([(1199, 378), (1216, 420), (1221, 470), (1219, 520), (1240, 660), (1340, 660), (1340, 480), (1240, 380)]); ora = Y([(444, 322), (470, 262), (510, 230), (572, 222), (580, 330), (552, 366), (500, 372), (478, 344)])
    f.fyll('svans', hel & svans, Y([(1203, 392), (1170, 400), (1180, 440), (1216, 430)]))
    f.fyll('kropp', hel & ~svans, Y([(415, 236), (330, 330), (300, 480), (400, 600), (500, 655), (600, 703), (750, 722), (900, 727), (1010, 706), (1120, 680), (1190, 600), (1212, 500), (1205, 390), (900, 300), (640, 225), (560, 195), (480, 200)]))
    f.fyll('ora', hu & ora, Y([(462, 318), (500, 300), (540, 340), (520, 380), (480, 372)])); f.fyll('huvud', hu & ~ora | f.bit(335, 250), Y([(309, 268), (340, 240), (374, 232), (398, 285), (330, 330)], [(430, 280), (470, 300), (520, 345), (552, 400), (500, 420), (430, 380)]))
    f.fyll('ben-fram', f.bit(660, 650)); f.fyll('ben-bak', f.bit(1100, 600)); f.fyll('ben-fram-bort', f.bit(550, 760), Y([(512, 710), (505, 600), (600, 600), (594, 740)])); f.fyll('ben-bak-bort', f.bit(990, 770), Y([(962, 760), (955, 640), (1060, 640), (1044, 750)]))
    return ihop('vildsvin', f, .78, (690, 525), {'ben-bak-bort': (1005, 660), 'ben-fram-bort': (555, 620), 'svans': (1200, 410), 'kropp': (800, 450), 'ben-bak': (1100, 540), 'ben-fram': (668, 620), 'huvud': (510, 440), 'ora': (505, 345)}, dict(fot=(850, 872), tryne=(122, 640)), kant=5, kopplad={'ora': 'huvud'},
        ansikte=dict(pa='huvud', oga=[*rel(f, 'huvud', 300, 425), .05], kind=[*rel(f, 'huvud', 420, 545), .07]), poser=[{}, {'huvud': -14, 'ora': -8, 'svans': 9, 'ben-fram': 13, 'ben-bak': -13, 'ben-fram-bort': -13, 'ben-bak-bort': 13}, {'huvud': 9, 'ora': 6, 'svans': -9, 'ben-fram': -13, 'ben-bak': 13, 'ben-fram-bort': 13, 'ben-bak-bort': -13, 'bl': 0}])
PUNKTER = {}; SIL = []; KANT0 = DL.kant
def kant(a, utan=None, gor=None):
    """delen utan vit kant, och siluetten med kant i vitt för sig"""
    s = KANT0(a, None, gor); s[..., :3] = 255; SIL.append(s); return KANT0(a, np.ones(a.shape[:2], bool), gor)
DL.kant = kant
def karta(k, mitt):
    """förlagans 920-ruta -> riggens 1024"""
    return lambda x, y: (512 + (x - mitt[0]) * k, 512 + (y - mitt[1]) * k)
def rita(namn, st, utan=()):
    """dockan i en pose, som filmen ritar den: siluetterna först, sedan delarna"""
    s = DL.Docka(H / namn, namn); D = s.R['delar']; s.R['lager'] = [k for k in s.R['lager'] if k not in utan]; bak = Image.new('RGBA', (1024, 1024))
    for k in s.R['lager']:
        im = Image.open(H / namn / f'cut/{namn}-kant-{k}.png')
        for q in (k, s.R['kopplad'].get(k)):
            if q and st.get(q): im = im.rotate(st[q], center=D[q]['vridpunkt'], resample=Image.BICUBIC)
        bak.alpha_composite(im)
    bak.alpha_composite(s.rita(st)); return bak
def bygg(namn):
    SIL.clear(); D = globals()[namn](); setattr(B, namn, lambda: D); B.bygg(namn); S = json.loads((H / namn / 'lager-spec.json').read_text())
    for k, s in zip(S['delar'], SIL): Image.fromarray(s).save(H / namn / f'cut/{namn}-kant-{k}.png', optimize=True)
    (H / namn / 'punkter.json').write_text(json.dumps({a: [round(v, 1) for v in p] for a, p in PUNKTER[namn].items()}) + '\n')
    b = Image.new('RGB', (1024 * len(S['poser']), 1024), '#6f9f8a')
    for i, p in enumerate(S['poser']): v = rita(namn, p, () if namn != 'sparv' else ('kropp',) if i == 1 else ('burr',)); b.paste(v, (i * 1024, 0), v)
    b.save(H / namn / 'prov.jpg', quality=92)
if __name__ == '__main__': [bygg(n) for n in sys.argv[1:] or ('sparv', 'vildsvin')]
