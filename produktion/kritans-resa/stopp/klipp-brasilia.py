#!/usr/bin/env python3
"""131: lägger Brasilias lager, dockorna och fikans saker i media-b/ som brasilia-*.png och brasilia.jpg, och skriver src/brasilia_matt.rs och src/brasilia-rutor.json (python3 klipp-brasilia.py).
Som klipp-berlin.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering.
Namnen styr vinden och skuggan i brasilia::liv: "trad" och "palm" vajar mest, "gras" och "vass" också, "buske" lite. MEDIA=<mapp> provkör utan att röra media-b/ (allt där bakas in i kresa-stopp-b). Mått som läses av på bilderna: avsnitt/131-bussen-till-brasilia/lager/matt.json."""
import json, os, re, subprocess, tempfile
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
    if n == 'ostbrod': im, nya = pa_fat(im); det = [flytta(d, FAT['dx']) for d in det] + nya
    M = 30; im = spara(im, None, f'brasilia-{n}-fika.png'); wh[f'{c}_WH'] = im.size; K = F / f'form-brasilia-{n}-kontur.json'          # M: luft runt saken när konturen mäts, annars får den en buckla där bilden slutar
    with tempfile.TemporaryDirectory() as t:
        a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; Image.fromarray(np.pad(a, ((M, M), (M, M), (0, 0)))).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '8'], check=True, stdout=subprocess.DEVNULL)
    k = json.loads(K.read_text()); k['d'] = re.sub(r'-?[\d.]+', lambda q: f'{float(q[0]) - M:.1f}', k['d']); k['bbox'] = [v - M for v in k['bbox']]; k['start'] = [v - M for v in k['start']]; k['detaljer'] = det; K.write_text(json.dumps(k))
def main():
    # (lagrets fil, namnet i media, höjden, konstanten, höjden på den lilla kopian)
    for fil, n, h, c, liten in (('husrad', 'husrad', 700, 'HUS', 0), ('mangotrad', 'mangotrad', 760, 'MANGOTRAD', 0), ('gultrad', 'gultrad', 740, 'GULTRAD', 0), ('savtrad', 'savtrad', 560, 'SAVTRAD', 0), ('buske', 'buske', 260, 'BUSKE', 0), ('mur', 'mur', 250, 'MUR', 0),
                                ('tukantrad', 'tukantrad', 1100, 'TUKANTRAD', 0), ('lovruska', 'lovruska', 700, 'LOVRUSKA', 0), ('gren', 'gren', 300, 'GREN', 0), ('fonster', 'fonster', 480, 'FONSTER', 0), ('korg', 'korg', 190, 'KORG', 0),
                                ('bage', 'bage', 420, 'BAGE', 120), ('dack', 'dack', None, 'DACK', 0), ('moln-1', 'moln-1', 300, 'MOLN1', 0), ('moln-2', 'moln-2', 240, 'MOLN2', 0), ('moln-3', 'moln-3', 230, 'MOLN3', 0),
                                ('palm', 'palm', 900, 'PALM', 0), ('palm-lag', 'palm-lag', 660, 'PALM2', 0), ('gras-hog', 'gras-hog', 640, 'GRASHOG', 0), ('gras-lag', 'gras-lag', 230, 'GRASLAG', 0), ('vass', 'vass', 620, 'VASS', 0), ('vasstra', 'vasstra', 800, 'VASSTRA', 0)):
        im = brun_kolv(oppna(fil)) if n == 'vasstra' else oppna(fil); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    lager('hus-langt', dis(oppna('husrad'), .5), 120, 'HUS_LANGT'); d = oppna('dack'); lager('dack-liten', d.resize((d.width // 3, max(6, d.height // 3)), Image.LANCZOS), None, 'DACK_LITEN')
    k = lager('katedral', oppna('katedral'), 1300, 'KATEDRAL'); lager('katedral-liten', k, 520, 'KATEDRAL_LITEN'); glas(k)
    Image.open(L / 'brasilia.jpg').resize((2047, 1152), Image.LANCZOS).save(UT / 'brasilia.jpg', quality=93)
    # fikans saker och deras konturer
    wh = {}
    for n, b, c in (('ostbrod', 820, 'BROD'), ('mango', 830, 'MANGO'), ('sjo', 1010, 'SJO')): fikasak(n, b, c, wh)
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
if __name__ == '__main__': main()
