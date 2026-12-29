#!/usr/bin/env python3
"""124: lägger Paris lager, dockorna och fikans saker i media/ som paris-*.png och paris.jpg, och skriver src/paris_matt.rs och src/paris-rutor.json (python3 klipp-paris.py). Som klipp-mada.py:
varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering."""
import json, math, re, subprocess, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parents[3]; A = R / 'avsnitt/124-bussen-till-paris'; L = A / 'lager'; M = Path(__file__).parent / 'media'; F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
SEDDA = {Image.open(f).size for m in (M, M.parent / 'media-b', M.parent / 'media-c') for f in m.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('paris')}; BILD = {}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const):
    im = spara(im, h, f'paris-{namn}.png'); BILD[const] = (f'paris-{namn}.png', im.width / im.height); print(namn, im.size); return im
def dis(im, t, farg):
    r = np.asarray(im).astype(float); r[..., :3] = r[..., :3] * (1 - t) + np.array(farg) * t; return Image.fromarray(r.clip(0, 255).astype('uint8'))
oppna = lambda f: Image.open(L / f'{f}.png').convert('RGBA')
DIS = (206, 224, 236)          # himlens ton vid horisonten
# ---- måtten som läses av på bilderna (delar av bildens bredd och höjd) ----
HORISONT = 622          # där trädranden slutar, i fönstrets 923 px
BRADA = .895          # fönsterbrädans ovansida där katten står
TAK_B, GOLV_B, GOLV_OVAN, HAST_H = .95, .93, .82, .285          # karusellen: takets bredd av höjden, golvets av takets, var hästarna står på golvet, hästarnas höjd
LUCKA = (.147, .455, .85, .764)          # kaféhusets lucka: vänster, markisens nederkant, höger, disken
PA_DISKEN = (.3, .80, .16)          # croissanten på disken: x, fatets y, höjden (delar av husets bredd och höjd)
DETALJER = json.loads((Path(__file__).parent / 'paris-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
def pa_fat(im, det):
    """croissanten på ett vitt fat med blå rand som i Brasilia (krav 4: maten på ett fat), sett mer uppifrån, och vriden 9 grader medurs så att båda spetsarna ligger på fatet. 30 px luft runt om.
    Ger bilden och kritans detaljstreck: croissantens veck, dess underkant mot fatet och fatets rand"""
    W, H, dx, Y, RX, RY, M, q = 960, 570, 165, 375, 474, 180, 30, 3; cx = W / 2; g = math.radians(9); W0, H0 = im.size
    im = im.rotate(-9, Image.BICUBIC, expand=True); mitt = im.width / 2, im.height / 2; x0, y0, x1, y1 = im.getchannel('A').point(lambda v: 255 * (v > 8)).getbbox(); im = im.crop((x0, y0, x1, y1)); k = (W - 2 * dx) / im.width
    vrid = lambda x, y: ((mitt[0] + (x - W0 / 2) * math.cos(g) - (y - H0 / 2) * math.sin(g) - x0) * k + dx + M, (mitt[1] + (x - W0 / 2) * math.sin(g) + (y - H0 / 2) * math.cos(g) - y0) * k + M)
    im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); yy, xx = np.mgrid[0:H * q, 0:W * q] / q; e = lambda rx, ry, y: np.hypot((xx - cx) / rx, (yy - y) / ry); d = e(RX, RY, Y); ut = np.zeros((H * q, W * q, 4)); ut[..., :3] = (255, 253, 246)
    def pa(m, farg): m = nd.gaussian_filter(m.astype(float), q * .6)[..., None]; ut[..., :3] = ut[..., :3] * (1 - m) + np.array(farg) * m; ut[..., 3:] = np.maximum(ut[..., 3:], m * 255)
    pa((d < 1) | (e(330, 128, 435) < 1), (222, 214, 198)); pa(d < 1, (255, 253, 246)); pa((d < .86) & (d > .79), (95, 169, 214)); pa(e(.66 * RX, .6 * RY, Y + 6) < 1, (244, 238, 226))
    ut = np.asarray(Image.fromarray(ut.clip(0, 255).astype('uint8')).resize((W, H), Image.LANCZOS)).astype(float); brod = np.zeros((H, W)); brod[:im.height, dx:dx + im.width] = np.asarray(im)[..., 3] / 255
    sk = .55 * nd.gaussian_filter(np.roll(brod, (20, 6), (0, 1)), 9)[..., None]; ut[..., :3] = ut[..., :3] * (1 - sk) + np.array((150., 122, 92)) * sk; korn = nd.gaussian_filter(np.random.default_rng(124).standard_normal((H, W)), 1.1); ut[..., :3] += 2.2 * korn[..., None] / korn.std()
    ut = Image.fromarray(ut.clip(0, 255).astype('uint8')); ut.alpha_composite(im, (dx, 0)); stor = Image.new('RGBA', (W + 2 * M, H + 2 * M)); stor.paste(ut, (M, M))
    topp = lambda x: Y - RY * np.sqrt(np.clip(1 - ((x - cx) / RX) ** 2, 0, 1)); m = brod > .5; pkt = np.array([(x, np.flatnonzero(m[:, x])[-1]) for x in range(W) if m[:, x].any()], float); pkt = pkt[pkt[:, 1] > topp(pkt[:, 0]) + 4]
    pkt = np.r_[[(pkt[0, 0], topp(pkt[0, 0]))], pkt, [(pkt[-1, 0], topp(pkt[-1, 0]))]]; l_ = np.r_[0, np.hypot(*np.diff(pkt, axis=0).T).cumsum()]; u = np.linspace(0, l_[-1], 60); v = np.radians(np.linspace(166, 14, 25))
    strack = lambda p: 'M ' + ' L '.join(f'{x + M:.0f} {y + M:.0f}' for x, y in p); under = strack(np.stack([nd.gaussian_filter1d(np.interp(u, l_, pkt[:, i]), 1.2, mode='nearest') for i in (0, 1)], 1)); rand = strack(np.stack([cx + .825 * RX * np.cos(v), Y + .825 * RY * np.sin(v)], 1))
    def flytta(d): t = [float(v) for v in re.findall(r'-?[\d.]+', d)]; n = iter([v for i in range(0, len(t), 2) for v in vrid(t[i], t[i + 1])]); return re.sub(r'-?[\d.]+', lambda _: f'{next(n):.0f}', d)
    return stor, [flytta(d) for d in det] + [under, rand]
def main():
    for n, h, c, liten in (('husrad', 900, 'GATA', 0), ('gatlykta', 584, 'LYKTA', 0), ('parktrad', 600, 'PARKTRAD', 0), ('kastanjetrad', 660, 'KASTANJETRAD', 0), ('hack', 228, 'HACK', 0), ('stol-1', 402, 'STOL1', 0), ('stol-2', 402, 'STOL2', 0), ('kafebord', 415, 'BORD', 0),
                           ('vagg', 999, 'VAGG', 0), ('fonster', 900, 'FONSTER', 0), ('blomlada', 300, 'LADA', 200), ('mur', 170, 'MUR', 0), ('moln', 215, 'MOLN', 0), ('karusell-tak', 620, 'K_TAK', 190), ('karusell-pelare', 434, 'K_PELARE', 220), ('karusell-golv', 240, 'K_GOLV', 90),
                           ('hast-1', 320, 'HAST1', 130), ('hast-2', 320, 'HAST2', 130), ('hast-3', 320, 'HAST3', 130), ('torn', 2400, 'TORN', 760), ('bord', 300, 'BORD_TOMT', 0), ('kafehus', 640, 'KAFE', 0)):
        im = oppna(n); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    lager('husrad-langt', dis(oppna('husrad'), .5, DIS), 200, 'GATA_LANGT')
    Image.open(L / 'paris.jpg').resize((2048, 1152), Image.LANCZOS).save(M / 'paris.jpg', quality=93)
    # fikans saker och deras konturer
    wh = {}
    for n, im, b, c in (('croissant', oppna('croissant'), (None, 900), 'CROISSANT'), ('flodbat', oppna('flodbat'), (None, 1010), 'FLODBAT'), ('basker', oppna('basker'), (None, 900), 'BASKER')):
        k = min(1, b[0] / im.height if b[0] else b[1] / im.width); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); det = DETALJER[n]
        lager(f'{n}-fika-liten', im, 150 if n == 'flodbat' else 230, f'{c}_LITEN'); K = F / f'form-paris-{n}-kontur.json'          # den lilla croissanten är utan fat: den ligger på disken
        if n == 'croissant': im, det = pa_fat(im, det)
        im = spara(im, None, f'paris-{n}-fika.png'); wh[f'{c}_WH'] = im.size
        if n == 'flodbat': BILD['FLODBAT'] = (f'paris-{n}-fika.png', im.width / im.height)
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '10'], check=True)
        k = json.loads(K.read_text()); k['detaljer'] = det; K.write_text(json.dumps(k))
    lager('bro', oppna('bro'), 500, 'BRON')
    # bara blommorna och bladen ur blomlådan (färgen), så att kattens svans kan hänga bakom dem och framför brädorna
    im = Image.open(L / 'blomlada.png').convert('RGBA'); a = np.asarray(im).astype(float); mx, mn = a[..., :3].max(-1), a[..., :3].min(-1)
    m = nd.binary_opening(((mx - mn) / np.maximum(mx, 1) > .3) & (a[..., 2] < np.maximum(a[..., 0], a[..., 1]) * .8) & (a[..., 3] > 60), iterations=2); lab, n = nd.label(m); m = np.isin(lab, 1 + np.where(nd.sum(m, lab, range(1, n + 1)) > 1500)[0])
    m = nd.binary_fill_holes(nd.binary_closing(m, iterations=3)); a[..., 3] *= np.clip(nd.gaussian_filter(m.astype(float), 1.) * 1.6 - .3, 0, 1); im = Image.fromarray(a.astype('uint8')); spara(im.resize((round(im.width * 300 / im.height), 300), Image.LANCZOS), None, 'paris-blommor.png'); BILD['BLOMMOR'] = ('paris-blommor.png', im.width / im.height)
    # dockorna: delens ruta i riggens px (1024), -liten till slutet
    rutor = {}
    for djur, sl in (('duva', .42), ('katt', .42)):
        rutor[djur] = {}
        for d in json.loads((A / f'dockor/{djur}/{djur}-rigg.json').read_text())['lager']:
            im = Image.open(A / f'dockor/{djur}/cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'paris-{namn}-{d}.png')
    # delar som böjs klipps i remsor: ruta (riggens px), remsans över- och underkant och mitten där. Duvans hals (huvudet i en bit ovanför) och svansen som hänger ur blommorna
    REMSOR = {'duva': ('huvud', [None] + [255 + 185 * i / 12 for i in range(12)] + [None]), 'katt': ('svans', [None] + [150 + 390 * i / 20 for i in range(1, 20)] + [None])}
    rutor['remsor'] = {}
    for djur, (d, ys) in REMSOR.items():
        im = Image.open(A / f'dockor/{djur}/cut/{djur}-{d}.png').convert('RGBA'); a = np.asarray(im)[..., 3] > 100; x0, y0, x1, y1 = im.getchannel('A').getbbox(); ys = [y0] + ys[1:-1] + [y1]
        mitt = lambda y: 310. if djur == 'duva' else float(np.where(a[int(np.clip(y, y0 + 40, y1 - 40))])[0].mean()); ut = []
        for i, (p, q) in enumerate(zip(ys, ys[1:])):
            t, b = max(y0, int(p) - 3), min(y1, int(np.ceil(q)) + 3); c = im.crop((x0, t, x1, b)); bx = c.getchannel('A').getbbox(); c = c.crop((bx[0], 0, bx[2], b - t)); ut.append([x0 + bx[0], t, bx[2] - bx[0], b - t, p, q, mitt(p), mitt(q)])
            for namn, k in ((djur, 1), (f'{djur}liten', .42))[:2 if djur == 'duva' else 1]: spara(c.resize((max(1, round(c.width * k)), max(1, round(c.height * k))), Image.LANCZOS), None, f'paris-{namn}-{d}-{i}.png')
        rutor['remsor'][djur] = ut
    (Path(__file__).parent / 'src/paris-rutor.json').write_text(json.dumps(rutor) + '\n')
    P = {d: json.loads((A / f'dockor/{d}/punkter.json').read_text()) for d in REMSOR}
    rader = ['//! Måtten på Paris bilder (124), skrivna av ../klipp-paris.py: ändra inte för hand.', '/// fil, bredd/höjd', "pub type Bild = (&'static str, f64);"]
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f'pub const {c}: [f64; 2] = [{w}., {h}.];' for c, (w, h) in wh.items()]
    rader += [f'pub const {n}: f64 = {float(v)};' for n, v in (('HORISONT', HORISONT), ('FONSTER_BRADA', BRADA), ('TAK_B', TAK_B), ('GOLV_B', GOLV_B), ('GOLV_OVAN', GOLV_OVAN), ('HAST_H', HAST_H))] + [f'pub const LUCKA: [f64; 4] = {list(LUCKA)};', f'pub const PA_DISKEN: [f64; 3] = {list(PA_DISKEN)};']
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    (Path(__file__).parent / 'src/paris_matt.rs').write_text('\n'.join(rader) + '\n')
if __name__ == '__main__': main()
