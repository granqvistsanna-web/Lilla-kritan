#!/usr/bin/env python3
"""131: lägger Brasilias lager, dockorna och fikans saker i media-b/ som brasilia-*.png och brasilia.jpg, och skriver src/brasilia_matt.rs och src/brasilia-rutor.json (python3 klipp-brasilia.py).
Som klipp-berlin.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering.
Namnen styr vinden och skuggan i brasilia::liv: "trad" och "palm" vajar mest, "gras" och "vass" också, "buske" lite. MEDIA=<mapp> provkör utan att röra media-b/ (allt där bakas in i kresa-stopp-b). Mått som läses av på bilderna: avsnitt/131-bussen-till-brasilia/lager/matt.json."""
import json, os, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parents[3]; A = Path(os.environ.get('AVSNITTET', R / 'avsnitt/131-bussen-till-brasilia')); L = A / 'lager'; M = Path(__file__).parent / 'media-b'; UT = Path(os.environ.get('MEDIA', M)); F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
SEDDA = {Image.open(f).size for f in M.iterdir() if f.suffix in ('.png', '.jpg') and f.exists() and not f.name.startswith('brasilia')}; BILD = {}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(UT / ut, optimize=True); return im
def lager(namn, im, h, const): im = spara(im, h, f'brasilia-{namn}.png'); BILD[const] = (f'brasilia-{namn}.png', im.width / im.height); print(namn, im.size); return im
oppna = lambda f: Image.open(L / f'{f}.png').convert('RGBA')
DIS = (214, 230, 238)          # himlens ton vid horisonten
def dis(im, t): r = np.asarray(im).astype(float); r[..., :3] = r[..., :3] * (1 - t) + np.array(DIS) * t; return Image.fromarray(r.clip(0, 255).astype('uint8'))
X = json.loads((L / 'matt.json').read_text()); DETALJER = json.loads((Path(__file__).parent / 'brasilia-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
def glas(im):
    """katedralens glas, en mask per färg och ljusare färg: läggs ovanpå katedralen när solen lyser igenom (blått, grönt, vitt)"""
    a = np.asarray(im).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]; syns = a[..., 3] > 200; mx, mn = a[..., :3].max(2), a[..., :3].min(2); fargat = syns & (mx - mn > 34)
    bla = fargat & (b >= g) & (b > r + 24); gron = fargat & (g > b) & (g > r + 14); hav = nd.binary_dilation(bla | gron, iterations=9); vit = syns & hav & ~nd.binary_dilation(bla | gron, iterations=2) & (mn > 188)
    y0 = X['GLAS_Y']; h = im.height; rad = np.arange(h)[:, None]; ruta = (rad > y0[0] * h) & (rad < y0[1] * h)
    for namn, m, ton in (('BLA', bla, (92, 190, 255)), ('GRON', gron, (120, 232, 140)), ('VIT', vit, (255, 253, 226))):
        m = nd.binary_opening(m & ruta, iterations=1); alfa = nd.gaussian_filter(m.astype(float), 1.4); sken = 0.45 * nd.gaussian_filter(m.astype(float), 12); ut = np.zeros(a.shape); ut[..., :3] = ton; ut[..., 3] = 255 * np.clip(np.maximum(0.86 * alfa, sken), 0, 1) * (a[..., 3] / 255); lager(f'glas-{namn.lower()}', Image.fromarray(ut.astype('uint8')), None, f'GLAS{namn}'); print('  andel', round(m.mean(), 4))
def brun_kolv(im):
    """vasstråets kolv i samma bruna ton som de andra kolvarna: det breda längst upp, inte strået"""
    a = np.asarray(im).astype(float); h, w = a.shape[:2]; m = a[..., 3] > 128; r = round(0.022 * h); m = nd.binary_dilation(nd.binary_erosion(m, iterations=r), iterations=r + 3); m[round(0.24 * h):] = 0; m[:, round(0.42 * w):] = 0
    m = nd.gaussian_filter(m.astype(float), 1.2)[..., None]; ljus = a[..., :3].mean(2, keepdims=True); ljus = ljus / ljus[m > 0.5].mean(); a[..., :3] = a[..., :3] * (1 - m) + (np.array((146., 98, 70)) * ljus).clip(0, 255) * m
    return Image.fromarray(a.astype('uint8'))
FAT = dict(dx=123, w=960, h=640, y=500, rx=474, ry=114, fot=(330, 84, 548))          # brödets plats på fatet, bildens mått, fatets ellips och foten
def pa_fat(im):
    """brödet på ett vitt fat med blå kant, som i slutets återblick. Ger bilden och de två streck kritan ritar till: brödets underkant mot fatet och fatets blå rand"""
    f, q = FAT, 3; W, H = f['w'], f['h']; cx = W / 2; rng = np.random.default_rng(131); yy, xx = np.mgrid[0:H * q, 0:W * q] / q
    e = lambda rx, ry, y: np.hypot((xx - cx) / rx, (yy - y) / ry); ut = np.zeros((H * q, W * q, 4)); ned = lambda m: nd.gaussian_filter(m.astype(float), q * .6)[..., None]
    def pa(m, farg, a=1.): m = ned(m) * a; ut[..., :3] = ut[..., :3] * (1 - m) + np.array(farg) * m; ut[..., 3:] = np.maximum(ut[..., 3:], m * 255)
    d = e(f['rx'], f['ry'], f['y']); inre = e(.66 * f['rx'], .6 * f['ry'], f['y'] + 6)
    hel = (d < 1) | (e(*f['fot'][:2], f['fot'][2]) < 1); ut[..., :3] = (255, 253, 246); pa(hel, (222, 214, 198)); pa(d < 1, (255, 253, 246)); pa((d < .86) & (d > .79), (95, 169, 214)); pa(inre < 1, (244, 238, 226))
    brod = np.zeros((H, W, 4)); brod[:im.height, f['dx']:f['dx'] + im.width] = np.asarray(im).astype(float); m = brod[..., 3] > 128
    under = f['y'] + .25 * f['ry']; sk = np.exp(-(((xx - cx) / 385) ** 2 + ((yy - under - 22) / 46) ** 2) ** 1.6); sk = (.34 * sk * (d < 1))[..., None]; ut[..., :3] = ut[..., :3] * (1 - sk) + np.array((150., 122, 92)) * sk
    korn = nd.gaussian_filter(rng.standard_normal((H, W)), 1.1); korn /= korn.std(); bas = np.asarray(Image.fromarray(ut.clip(0, 255).astype('uint8')).resize((W, H), Image.LANCZOS)).astype(float); bas[..., :3] += 2.2 * korn[..., None]
    a = brod[..., 3:] / 255; u = bas[..., 3:] / 255 * (1 - a); bas[..., :3] = (bas[..., :3] * u + brod[..., :3] * a) / np.maximum(a + u, 1e-6); bas[..., 3:] = 255 * (a + u)
    # brödets underkant: från fatets bortre kant på vänster sida, runt under och upp på höger sida
    topp = lambda x: f['y'] - f['ry'] * np.sqrt(max(0, 1 - ((x - cx) / f['rx']) ** 2)); rad = [y for y in range(int(f['y'] - f['ry']), im.height) if m[y].any()]; ka = [(np.flatnonzero(m[y])[[0, -1]], y) for y in rad]
    v = [(k[0], y) for k, y in ka if y > topp(k[0]) + 4]; h = [(k[1], y) for k, y in ka if y > topp(k[1]) + 4]; pkt = np.array(v + h[::-1], float); pkt = pkt[np.r_[True, np.hypot(*np.diff(pkt, axis=0).T) > 0]]; l_ = np.r_[0, np.hypot(*np.diff(pkt, axis=0).T).cumsum()]; u = np.linspace(0, l_[-1], 60); kurva = np.stack([nd.gaussian_filter1d(np.interp(u, l_, pkt[:, i]), 2.2, mode='nearest') for i in (0, 1)], 1); under_ = 'M ' + ' L '.join(f'{x:.0f} {y:.0f}' for x, y in kurva)
    rx, ry = .8 * f['rx'], .8 * f['ry']; vi = np.radians(np.linspace(166, 14, 25)); rand = 'M ' + ' L '.join(f'{cx + rx * np.cos(w):.0f} {f["y"] + ry * np.sin(w):.0f}' for w in vi)
    return Image.fromarray(bas.clip(0, 255).astype('uint8')), [under_, rand]
def flytta(d, dx): i = iter(range(10 ** 6)); return re.sub(r'-?[\d.]+', lambda q: f'{float(q[0]) + (dx if next(i) % 2 == 0 else 0):g}', d)
def fikasak(n, b, c, wh):
    im = oppna(f'{n}-fika'); q = min(1, b / im.width); im = im.resize((round(im.width * q), round(im.height * q)), Image.LANCZOS); lager(f'{n}-fika-liten', im, 240, f'{c}_LITEN'); det = DETALJER[n]          # den lilla är brödet utan fat: slutet ritar sitt eget
    if n == 'ostbrod': im, nya = pa_fat(im); det = [flytta(d, FAT['dx']) for d in det] + nya; det += ['M 300 2 C 348 -50 252 -108 300 -160', 'M 463 -28 C 511 -80 415 -138 463 -190', 'M 626 2 C 674 -50 578 -108 626 -160']          # ångan: utan den ser brödet på fatet ut som en hatt (krav 4, 29/12)
    M = 30; im = spara(im, None, f'brasilia-{n}-fika.png'); wh[f'{c}_WH'] = im.size; K = F / f'form-brasilia-{n}-kontur.json'          # M: luft runt saken när konturen mäts, annars får den en buckla där bilden slutar
    with tempfile.TemporaryDirectory() as t:
        a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; Image.fromarray(np.pad(a, ((M, M), (M, M), (0, 0)))).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '8'], check=True, stdout=subprocess.DEVNULL)
    k = json.loads(K.read_text()); k['d'] = re.sub(r'-?[\d.]+', lambda q: f'{float(q[0]) - M:.1f}', k['d']); k['bbox'] = [v - M for v in k['bbox']]; k['start'] = [v - M for v in k['start']]; k['detaljer'] = det; K.write_text(json.dumps(k))
# kritans teckningar av mangon och sjön (Sanna 28/12: "better drawing"): varje del för sig ur bildens färger, med samma form som bilden den blir
FIKA_WH = {}
def linje(p, rund=5, steg=7):
    """punkterna som en jämn, slät bana. `rund`: utjämningen i px"""
    p = np.array(p, float); l = np.r_[0, np.hypot(*np.diff(p, axis=0).T).cumsum()]; n = max(3, round(l[-1] / 2)); u = np.linspace(0, l[-1], n)
    q = np.stack([nd.gaussian_filter1d(np.interp(u, l, p[:, i]), rund / 2, mode='nearest') for i in (0, 1)], 1); q[0], q[-1] = p[0], p[-1]
    return 'M ' + ' L '.join(f'{x:.1f} {y:.1f}' for x, y in q[np.unique(np.linspace(0, n - 1, max(3, round(l[-1] / steg))).round().astype(int))])
def kant(m, krymp=4, start=None):
    """maskens ytterkant, medurs, som punkter. start: närmaste punkten på kanten"""
    import cv2
    m = nd.binary_erosion(m, iterations=krymp) if krymp else m; c = max(cv2.findContours(m.astype('uint8'), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:, 0].astype(float)
    if cv2.contourArea(c.astype('float32'), oriented=True) < 0: c = c[::-1]
    return np.roll(c, -int(np.argmin(np.hypot(*(c - (start or (c[:, 0].mean(), 0))).T))), axis=0)
def sluten(c, rund=6): q = np.stack([nd.gaussian_filter1d(c[:, i], rund, mode='wrap') for i in (0, 1)], 1)[::8]; return 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in q) + ' Z'
def oppen(c, bort, luft=9, del_=0):
    """kantens del som inte ligger mot masken `bort` (bladets kant mot frukten ritas inte två gånger). del_ 1: den näst längsta biten"""
    d = nd.distance_transform_edt(~bort); fri = np.array([d[int(y), int(x)] > luft for x, y in c]); L_, n = nd.label(np.r_[fri, fri]); bast = max(range(1, n + 1), key=lambda i: (L_ == i).sum()); ut = np.r_[c, c][L_ == bast][:len(c)]
    if del_ == 0: return ut
    kvar = np.array([fri[i] and np.hypot(*(ut - c[i]).T).min() > 1 for i in range(len(c))]); M_, n = nd.label(np.r_[kvar, kvar]); return np.r_[c, c][M_ == max(range(1, n + 1), key=lambda i: (M_ == i).sum())]
def storst(m, n=1): L_, k = nd.label(m); return [L_ == i + 1 for i in np.argsort(-nd.sum(m, L_, range(1, k + 1)))[:n]]
def rita_mango(im):
    a = np.asarray(im).astype(int); r, g, al = a[..., 0], a[..., 1], a[..., 3]; syns = al > 128; gron = syns & (g > r); h, b = syns.shape
    f = nd.binary_fill_holes(nd.binary_closing(np.pad(storst(nd.binary_opening(syns & (r > g) & (r > 195), iterations=4))[0], 20), iterations=10))[20:-20, 20:-20] & syns
    hoger, vanster = sorted(storst(nd.binary_opening(gron, iterations=3), 2), key=lambda m: -np.nonzero(m)[1].mean())
    kvist = storst(nd.binary_opening(syns & ~f & ~nd.binary_dilation(hoger | vanster, iterations=2), iterations=3))[0]
    nara = nd.binary_dilation(f, iterations=2); k = kant(kvist, 0); fast = (440, 222)
    d = [linje(oppen(kant(m, 3, s), nara), 5) for m, s in ((vanster, (464, 88)), (hoger, (496, 84)))]
    ner = lambda p: linje(np.array(p, float), 26)
    return dict(d=sluten(kant(f, 4, fast), 16), detaljer=[sluten(k, 3), d[0], ner([(392, 138), (327, 190), (242, 262), (177, 345), (107, 440), (36, 540)]), d[1], ner([(525, 160), (572, 235), (627, 330), (672, 420), (712, 530), (744, 646)]),
        ner([(330, 292), (400, 316), (446, 345), (486, 410), (520, 466), (528, 540)]), ner([(287, 318), (252, 352), (236, 400), (240, 446)])], hornradie=.008, detalj_bred=.72)
def rita_boll(im):
    """bollen: kanten, den mörka femhörningen i mitten, de fem sömmarna ut och innerkanten på de fem mörka fälten vid kanten"""
    a = np.asarray(im).astype(int); syns = a[..., 3] > 128; h, b = syns.shape; m = np.array([b / 2, h / 2]); r = min(h, b) / 2; falt = storst(nd.binary_opening(syns & (a[..., :3].max(2) < 110), iterations=3), 6)
    mitt = min(falt, key=lambda f: np.hypot(np.nonzero(f)[1].mean() - m[0], np.nonzero(f)[0].mean() - m[1])); ute = sorted((f for f in falt if f is not mitt), key=lambda f: (np.degrees(np.arctan2(np.nonzero(f)[0].mean() - m[1], np.nonzero(f)[1].mean() - m[0])) + 90 + 20) % 360)
    fram = kant(mitt, 0); s = []
    for f in ute:
        k = kant(f, 0); av = np.hypot(*(k - m).T); v = np.array([np.nonzero(f)[1].mean(), np.nonzero(f)[0].mean()]) - m; v /= np.hypot(*v); ho = fram[np.argmax((fram - m) @ v)]
        fri = av < .955 * r; i = int(np.argmax(~fri)); k = np.roll(k, -i, axis=0); s += [linje([ho + 10 * v, k[np.argmin(np.hypot(*(k - m).T))] - 8 * v], 3), linje(k[np.roll(fri, -i)], 6)]
    return dict(d=sluten(kant(syns, 4, (b / 2, 0)), 14), detaljer=[sluten(fram, 4)] + s, hornradie=.008, detalj_bred=.8)
SJO_W = 1050; TUVA = (1262, 612, 350)          # tuvan till höger (mitten, foten, bredden) i en 1500 px bred bild: kapybaran simmar fram bakom den
def sjo_bild():
    """sjön med grästuvan framför till höger. Ger (bilden, tuvans bild, tuvans x och y, sjön utan tuva)"""
    im = oppna('sjo-fika'); a = np.asarray(im).astype(int).copy(); h, b = a.shape[:2]; horn = np.zeros((h, b), bool); horn[round(.54 * h):round(.62 * h), round(.985 * b):] = True; a[..., 3][horn & (a[..., 0] > 215) & (a[..., 2] > 165)] = 0          # en rest av den rosa botten vid högra kanten
    a[..., 3] *= storst(a[..., 3] > 40)[0]; im = Image.fromarray(a.astype('uint8')); k = SJO_W / 1500; im = im.resize((SJO_W, round(im.height * SJO_W / im.width)), Image.LANCZOS)
    g = oppna('gras-hog'); b = round(TUVA[2] * k); g = g.resize((b, round(g.height * b / g.width)), Image.LANCZOS); q = np.asarray(g).astype(float); yy, xx = np.mgrid[:g.height, :b]
    rund = g.height - 2 - 9 * np.abs((xx - b / 2) / (b / 2)) ** 2; q[..., 3] *= np.clip(rund - yy, 0, 1); g = Image.fromarray(q.astype('uint8')); x, y = round(TUVA[0] * k - b / 2), round(TUVA[1] * k - g.height)
    hel = im.copy(); sk = Image.fromarray((np.dstack([np.full((g.height + 30, b, 3), (150, 108, 62)), 105 * np.exp(-(((np.mgrid[:g.height + 30, :b][1] - b / 2) / (.40 * b)) ** 2 + ((np.mgrid[:g.height + 30, :b][0] - g.height + 3) / 9) ** 2) ** 1.5)])).astype('uint8'), 'RGBA')
    hel.alpha_composite(sk, (x, y)); hel.alpha_composite(g, (x, y)); return hel, g, x, y, im
KAPY = (445, 318, .52 / (980 / 1050), 372, 78)          # kapybaran i sjön när den ritas: nosens x och vattenlinjen i sjöns px, skalan, vattenlinjen och nosen i riggens px. Samma tal som KS, START och LINJEN i ../nalle-flow/fika/src/brasilia.rs
def kapybara_i_sjon(form):
    """kapybaran i vila, bara det som är ovanför vattnet: (masken, strecken: kroppen, örat, ögat, nosen, munnen och vattnet runt den) i sjöns px"""
    nx, vy, q, lin, nr = KAPY; rig = json.loads((A / 'dockor/kapybara/kapybara-rigg.json').read_text()); rut = json.loads((Path(__file__).parent / 'src/brasilia-rutor.json').read_text())['kapybara']; hel = Image.new('L', (1024, 1024)); ora = Image.new('L', (1024, 1024))
    for d in rig['lager']:
        al = Image.open(M / f'brasilia-kapybara-{d}.png').getchannel('A'); x0, y0, w, h = rut[d]; al = al.resize((round(w), round(h))); hel.paste(255, (round(x0), round(y0)), al)
        if d == 'ora': ora.paste(255, (round(x0), round(y0)), al)
    T = lambda p: np.array([[nx + q * (a - nr), vy + q * (b - lin)] for a, b in p]); m = np.asarray(hel) > 128; m[lin:] = 0; m = nd.binary_fill_holes(nd.binary_closing(m, iterations=6)); c = kant(m, 3); c = c[c[:, 1] < lin - 7]; i = int(np.argmax(np.hypot(*np.diff(np.r_[c, c[:1]], axis=0).T))) + 1; c = np.roll(c, -i, axis=0)
    o = kant(np.asarray(ora) > 128, 2); ut = nd.binary_dilation(~(np.asarray(hel.crop((0, 0, 1024, 1024))) > 128), iterations=1); o = np.array([p for p in np.roll(o, -int(np.argmin(o[:, 1])), axis=0)])
    (ex, ey, er), (mx, my, mw) = rig['oga'][0], rig['mun']; v = np.linspace(0, 2 * np.pi, 20)
    yy, xx = np.mgrid[:form[0], :form[1]]; rx, ry = (xx - nx) / q + nr, (yy - vy) / q + lin; mask = nd.map_coordinates(m.astype(float), [ry, rx], order=1) > .5
    v2 = np.linspace(0, 1, 30); vatten = np.c_[nx - 58 + v2 * (q * 562 + 130), vy + 9 + 5 * np.sin(v2 * 2 * np.pi * 4.2)]
    return mask, [linje(T(c), 7), linje(T(o), 5, 5), linje(T(np.c_[ex + er * np.cos(v), ey + 1.2 * er * np.sin(v)]), 1, 3), linje(T([(114, 212), (128, 200), (142, 214)]), 3, 3), linje(T([(mx - mw / 2, my), (mx, my + 15), (mx + mw / 2, my - 6)]), 4, 4), linje(vatten, 6)]
def rita_sjo(im, g, x, y):
    """im: sjön utan tuva"""
    a = np.asarray(im).astype(int); r, gr, b, al = (a[..., i] for i in range(4)); k = im.width / 1500; P = lambda p: np.array(p, float) * k
    vatten = nd.binary_fill_holes(nd.binary_opening((al > 128) & (b > r + 30) & (b > gr - 8), iterations=3)); vatten = nd.binary_closing(np.pad(storst(vatten)[0], 60), iterations=32)[60:-60, 60:-60]
    on = nd.binary_opening(al > 128, iterations=round(15 * k)); on = storst(on)[0]; ig = nd.binary_closing(np.pad(on, 60), iterations=25)[60:-60, 60:-60]
    def kolv(bas, stam, bot, topp, hb=17):
        bot, topp = np.array(bot, float), np.array(topp, float); c = (bot + topp) / 2; u = (bot - topp) / 2; n = np.array([-u[1], u[0]]) / np.hypot(*u) * hb; v = np.linspace(0, 2 * np.pi, 34); return linje(P(np.vstack([[bas, stam], c + np.cos(v)[:, None] * u + np.sin(v)[:, None] * n])), 2, 5)
    vass = [kolv((232, 312), (206, 214), (178, 150), (142, 92)), kolv((246, 312), (230, 190), (206, 90), (178, 24)), kolv((278, 312), (283, 180), (293, 82), (318, 12)), kolv((306, 306), (328, 190), (354, 108), (386, 46)),
            linje(P([(262, 312), (258, 220), (266, 130), (276, 70)]), 14), linje(P([(330, 304), (342, 250), (364, 190), (383, 156)]), 14), linje(P([(216, 318), (196, 262), (172, 214), (152, 194), (144, 230)]), 14)]
    sten = [linje(P([(124, 612), (122, 590), (146, 562), (196, 550), (236, 562), (258, 596), (250, 616), (214, 628), (160, 627), (124, 612)]), 10), linje(P([(252, 604), (278, 593), (308, 598), (326, 622), (318, 638), (284, 643), (248, 634), (238, 618)]), 8)]
    # tuvan: sex av bildens strån, i gras-hog.png:s px (915 bred)
    q = g.width / 915; tuva = np.array([(152, 596), (112, 440), (42, 270), (150, 370), (212, 430), (185, 210), (130, 68), (240, 210), (318, 330), (350, 170), (338, 14), (400, 170), (425, 318), (460, 150), (540, 3), (520, 180), (590, 340), (680, 190), (772, 42), (730, 230), (745, 390), (810, 300), (890, 220), (815, 380), (765, 596)], float) * q + [x, y]
    def utan(c, m, del_=0): return linje(oppen(c, m, 2, del_), 9, 9)
    strand = kant(vatten, 0, (700 * k, 0))
    ruta = lambda x0, y0, x1, y1: (lambda m: (m.__setitem__((slice(round(y0 * k), round(y1 * k)), slice(max(0, round(x0 * k)), round(x1 * k))), True), m)[1])(np.zeros(al.shape, bool)); kapy, kstreck = kapybara_i_sjon(al.shape); bakom = ruta(150, 0, 375, 335) | kapy; gras = np.zeros(al.shape, bool); gras[y:y + g.height, x:x + g.width] = np.asarray(g)[..., 3] > 128; gras = nd.binary_closing(gras, iterations=6)
    vag = [linje(P(p), 30) for p in ([(200, 492), (290, 474), (380, 465), (470, 468)], [(330, 398), (420, 386), (510, 380), (580, 380)])]
    return dict(d=utan(kant(ig, 4, (900 * k, 0)), bakom), detaljer=[utan(strand, bakom | gras), utan(strand, bakom | gras, 1)] + vass + sten + [linje(tuva, 3, 5)] + kstreck + vag, hornradie=.006, detalj_bred=.66)
def fika_om(namn):
    """bara bollen, sjön och/eller staden: bilden, teckningen och raderna i brasilia_matt.rs (python3 klipp-brasilia.py boll sjo)"""
    f = Path(__file__).parent / 'src/brasilia_matt.rs'; txt = f.read_text()
    if 'stad' in namn: stad()
    if 'boll' in namn: fikabild('boll', oppna('boll-fika'), 'BOLL', 800, rita_boll); txt = re.sub(r'pub const MANGO_.*\n', '', txt)
    if 'sjo' in namn:
        hel, g, x, y, im = sjo_bild(); fikabild('sjo', hel, 'SJO', SJO_W, lambda ny: rita_sjo(im, g, x, y)); g2 = lager('sjo-gras', g, None, 'SJO_GRAS'); X['SJO_TUVA'] = [float(x), float(y), float(g2.width), float(g2.height)]; txt = re.sub(r'pub const SJO_BRO.*\n', '', txt)
    for rad in [f'pub const {c}: Bild = ("{n}", {q:.4f});' for c, (n, q) in BILD.items()] + [f'pub const {c}: [f64; 2] = [{w}., {h}.];' for c, (w, h) in FIKA_WH.items()] + (['pub const SJO_TUVA: [f64; 4] = {};'.format(X['SJO_TUVA'])] if 'sjo' in namn else []):
        nyckel = rad.split(':')[0] + ':'; txt = re.sub(re.escape(nyckel) + r'.*', rad, txt) if nyckel in txt else txt + rad + '\n'
    f.write_text(txt)
def fikabild(n, im, c, b, rita):
    if im.width > b: im = im.resize((b, round(im.height * b / im.width)), Image.LANCZOS)
    lager(f'{n}-fika-liten', im, 240, f'{c}_LITEN'); im = spara(im, None, f'brasilia-{n}-fika.png'); FIKA_WH[f'{c}_WH'] = im.size; (F / f'form-brasilia-{n}-kontur.json').write_text(json.dumps(rita(im)))
def stad():
    """den bortre husraden (samma hus, spegelvända och lite i dis) och kiosken där ostbröden säljs (Sanna 28/12). Också för sig: python3 klipp-brasilia.py stad"""
    lager('husrad-bak', dis(oppna('husrad').transpose(Image.FLIP_LEFT_RIGHT), .3), 520, 'HUS_BAK')
    k = np.asarray(oppna('kiosk')).copy(); h, b = k.shape[:2]; yy, xx = np.mgrid[:h, :b]; k[..., 3][(yy > .096 * h) & (yy < .668 * h) & ((xx < .094 * b) | (xx > .907 * b))] = 0          # de vita vingarna på sidorna såg ut som gardiner
    lager('kiosk', Image.fromarray(k), 900, 'KIOSK')
def main():
    # (lagrets fil, namnet i media, höjden, konstanten, höjden på den lilla kopian)
    for fil, n, h, c, liten in (('husrad', 'husrad', 700, 'HUS', 0), ('mangotrad', 'mangotrad', 760, 'MANGOTRAD', 0), ('gultrad', 'gultrad', 740, 'GULTRAD', 0), ('savtrad', 'savtrad', 560, 'SAVTRAD', 0), ('buske', 'buske', 260, 'BUSKE', 0), ('mur', 'mur', 250, 'MUR', 0),
                                ('tukantrad', 'tukantrad', 1100, 'TUKANTRAD', 0), ('lovruska', 'lovruska', 700, 'LOVRUSKA', 0), ('gren', 'gren', 300, 'GREN', 0), ('fonster', 'fonster', 480, 'FONSTER', 0), ('korg', 'korg', 190, 'KORG', 0),
                                ('bage', 'bage', 420, 'BAGE', 120), ('dack', 'dack', None, 'DACK', 0), ('moln-1', 'moln-1', 300, 'MOLN1', 0), ('moln-2', 'moln-2', 240, 'MOLN2', 0), ('moln-3', 'moln-3', 230, 'MOLN3', 0),
                                ('palm', 'palm', 900, 'PALM', 0), ('palm-lag', 'palm-lag', 660, 'PALM2', 0), ('gras-hog', 'gras-hog', 640, 'GRASHOG', 0), ('gras-lag', 'gras-lag', 230, 'GRASLAG', 0), ('vass', 'vass', 620, 'VASS', 0), ('vasstra', 'vasstra', 800, 'VASSTRA', 0)):
        im = brun_kolv(oppna(fil)) if n == 'vasstra' else oppna(fil); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    lager('hus-langt', dis(oppna('husrad'), .5), 120, 'HUS_LANGT'); d = oppna('dack'); lager('dack-liten', d.resize((d.width // 3, max(6, d.height // 3)), Image.LANCZOS), None, 'DACK_LITEN')
    stad()
    k = lager('katedral', oppna('katedral'), 1300, 'KATEDRAL'); lager('katedral-liten', k, 520, 'KATEDRAL_LITEN'); glas(k)
    Image.open(L / 'brasilia.jpg').resize((2047, 1152), Image.LANCZOS).save(UT / 'brasilia.jpg', quality=93)
    # fikans saker och deras konturer
    wh = {}
    for n, b, c in (('ostbrod', 820, 'BROD'),): fikasak(n, b, c, wh)
    # dockorna: delens ruta i riggens px (1024), -liten till slutet. Fågeln är en enda bild
    rutor, P = {}, {}
    for djur, sl in (('tukan', .3), ('kapybara', .42)):
        rutor[djur] = {}; P[djur] = json.loads((A / f'dockor/{djur}/punkter.json').read_text())
        L_ = json.loads((A / f'dockor/{djur}/{djur}-rigg.json').read_text())['lager']
        for d in L_ + [f'kant-{q}' for q in L_]:          # kant-: delens vita siluett, längst bak
            im = Image.open(A / f'dockor/{djur}/cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'brasilia-{namn}-{d}.png')
    fa = Image.open(A / 'dockor/fagel/fagel.png').convert('RGBA'); lager('fagel', fa, 330, 'FAGEL'); lager('fagel-liten', fa, 110, 'FAGEL_LITEN')
    (Path(__file__).parent / 'src/brasilia-rutor.json').write_text(json.dumps(rutor) + '\n')
    def typ(v): return ('f64', str(float(v))) if not isinstance(v, list) else (lambda q: (f'[{q[0][0]}; {len(v)}]', '[' + ', '.join(b for _, b in q) + ']'))([typ(w) for w in v])
    X.update(json.loads((A / 'dockor/fagel/punkter.json').read_text()))
    rader = ['//! Måtten på Brasilias bilder (131), skrivna av ../klipp-brasilia.py: ändra inte för hand. Talen: avsnitt/131-bussen-till-brasilia/lager/matt.json', 'use crate::paris_matt::Bild;']
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f'pub const {c}: [f64; 2] = [{w}., {h}.];' for c, (w, h) in wh.items()]
    rader += ['pub const {}: {} = {};'.format(n, *typ(v)) for n, v in X.items() if n not in ('GLAS_Y',)]
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    (Path(__file__).parent / 'src/brasilia_matt.rs').write_text('\n'.join(rader) + '\n')
if __name__ == '__main__':
    if sys.argv[1:]: fika_om(sys.argv[1:])
    else: main(); fika_om(['boll', 'sjo'])
