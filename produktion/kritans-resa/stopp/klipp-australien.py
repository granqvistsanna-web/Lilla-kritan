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
DETALJER = {
 'kaka': ['M 375 200 L 817 371 L 1240 180', 'M 830 380 L 835 890', 'M 368 330 L 382 742 L 817 898 L 1246 718 L 1248 330', P.kurva((226, 649), (330, 820), (560, 930), (811, 965), (1060, 930), (1290, 820), (1392, 649))],
 'blomma': [P.kurva((20, 1310), (140, 1100), (330, 830), (560, 640), (780, 470), (1000, 350), (1200, 260)), ring(1228, 147, 70), ring(1285, 337, 70), ring(590, 491, 70), ring(684, 623, 70), ring(254, 813, 70), P.kurva((735, 455), (800, 260), (900, 100), (1035, 15)), P.kurva((810, 500), (1000, 480), (1200, 540), (1400, 520))],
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
        k = json.loads(K.read_text()); d = DETALJER[n]; k.update(detaljer=d(h) if callable(d) else d, hornradie=.006, detalj_bred=.8); K.write_text(json.dumps(k))
def utan_glipor(im):
    """grässtråna: de små ljusa, färglösa flisorna mellan stråna får färgen från strået bredvid"""
    a = np.asarray(im).copy(); f = a[..., :3].astype(int); flisa = (f.max(2) - f.min(2) < 62) & (f.max(2) > 175) & (a[..., 3] > 0); flisa = nd.binary_dilation(flisa, iterations=2) & (a[..., 3] > 0)
    i = nd.distance_transform_edt(flisa | (a[..., 3] < 200), return_distances=False, return_indices=True); a[..., :3] = np.where(flisa[..., None], a[..., :3][i[0], i[1]], a[..., :3]); return Image.fromarray(a)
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
    for n, h in LAGER: im = P.spara(oppna(n), h, f'australien-{n}.png'); bild[n.replace('-', '_').upper()] = (f'australien-{n}.png', im.width / im.height)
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
