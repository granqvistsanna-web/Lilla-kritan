#!/usr/bin/env python3
"""141: lägger Polens lager, dockorna och fikans saker i media-c/ som polen-*.png och *.jpg, och skriver src/polen_matt.rs och src/polen-rutor.json (python3 klipp-polen.py, efter 141:s lager/klipp.py och dockor/bygg.py).
Som klipp-london.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering."""
import json, subprocess, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; R = H.parents[2]; A = R / 'avsnitt/141-bussen-till-polen'; L = A / 'lager'; M = H / 'media-c'; F = H.parent / 'nalle-flow/fika/data'
MAPPAR = [M, *(H.parent / m / 'media' for m in ('nalle-flow/fika', 'nalle-flow/intro', 'utsidan', 'savann-prov/fframes'))]
SEDDA = {Image.open(f).size for m in MAPPAR if m.is_dir() for f in m.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('polen')}; BILD = {}
def eget(w, h): q = next((w + a, h + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (w + a, h + b) not in SEDDA); SEDDA.add(q); return q
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = eget(*im.size); im = im if q == im.size else im.resize(q, Image.LANCZOS); im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const): im = spara(im, h, f'polen-{namn}.png'); BILD[const] = (f'polen-{namn}.png', im.width / im.height)
def oppna(f): im = Image.open(L / f'{f}.png').convert('RGBA'); return skuggad(im) if f == 'slott' else im
def skuggad(im):
    """kullens sida mot oss i skugga, mörkast vid foten (Sanna 30/12: "Shade the hill"), samma räkning som 141:s prov/lagan-2.py. Bakas in här, så att kullen har samma färg i alla bilder"""
    a = np.asarray(im).astype(float); g = (a[..., 1] > a[..., 0] + 10) & (a[..., 3] > 250); g[:650] = False; g = nd.gaussian_filter(g.astype(float), 3)[..., None]; ner = np.clip((np.arange(a.shape[0]) - 671) / 259, 0, 1)[:, None, None]
    a[..., :3] *= 1 - g * (1 - (np.array([.84, .9, .88]) * (1 - ner) + np.array([.56, .7, .76]) * ner)); return Image.fromarray(a.astype('uint8'))
# (lagret, filnamnet, höjden i px, konstanten, höjden på en liten kopia). "trad" i filnamnet = vajar i vinden (paris::liv)
LAGER = (('husrad', 'husrad', 720, 'RAD', 270), ('kiosk', 'kiosk', 640, 'KIOSK', 0), ('malat-hus', 'malat-hus', 1000, 'HUSET', 400), ('grannhus', 'grannhus', 430, 'GRANNHUS', 0), ('fonster-krans', 'krans', 1100, 'KRANS', 0), ('lucka-v', 'lucka-v', 652, 'LUCKA_V', 0), ('lucka-h', 'lucka-h', 650, 'LUCKA_H', 0),
         ('gras-hogt', 'gras-hogt', 560, 'GRAS_HOGT', 0), ('gras-lagt', 'gras-lagt', 300, 'GRAS_LAGT', 90), ('vallmo-remsa', 'vallmo', 220, 'VALLMO', 0), ('appeltrad', 'appeltrad', 700, 'APPELTRAD', 0), ('buske', 'buske', 260, 'BUSKE', 0),
         ('gran-1', 'gran-1', 1000, 'GRAN_1', 0), ('gran-2', 'gran-2', 980, 'GRAN_2', 0), ('gran-liten-1', 'smagran-1', 395, 'SMAGRAN_1', 0), ('gran-liten-2', 'smagran-2', 540, 'SMAGRAN_2', 0), ('granar-fjarran', 'granar-langt', 330, 'GRANAR_LANGT', 0), ('ormbunke', 'ormbunke', 210, 'ORMBUNKE', 0),
         ('slott', 'slott', 760, 'SLOTT', 0), ('mur', 'mur', 330, 'MUR', 110), ('drake', 'drake', 672, 'DRAKE', 270), ('tag', 'tag', 120, 'TAG', 0), ('bo-stolpe', 'bo-liten', 330, 'BO_LITEN', 0), ('tupp', 'tupp-liten', 210, 'TUPP_LITEN', 0), ('pierogi-fat', 'pierogi-liten', 190, 'PIEROGI_LITEN', 0))
def kurva(*p, n=9):
    """Catmull-Rom genom punkterna"""
    p = np.array(p, float); q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); ut = []
    for a, b, c, d in zip(q, q[1:], q[2:], q[3:]):
        t = np.linspace(0, 1, n, endpoint=False)[:, None]; ut.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    return 'M ' + ' L '.join(f'{x:.1f} {y:.1f}' for x, y in np.vstack([*ut, p[-1:]]))
# kritans detaljstreck, avlästa på bilderna i deras egna px
DETALJER = {
 'pierogi': [kurva((220, 330), (250, 230), (320, 125), (430, 45), (570, 12), (700, 32), (810, 92), (880, 165), (930, 230)), kurva((905, 385), (850, 310), (740, 268), (600, 245), (470, 268), (370, 318), (305, 410), (290, 500), (252, 590), (285, 640), (430, 650), (640, 632), (832, 580)),
   kurva((880, 325), (930, 235), (1030, 150), (1170, 92), (1300, 90), (1420, 135), (1510, 225), (1560, 330), (1612, 440), (1560, 478), (1425, 482)), kurva((850, 610), (842, 520), (900, 430), (1000, 402), (1080, 455), (1165, 580), (1182, 700), (1140, 738), (1010, 712), (895, 655), (850, 610)),
   kurva((1000, 402), (1110, 368), (1250, 388), (1360, 440), (1412, 510), (1330, 600), (1180, 725)), kurva((872, 560), (890, 480), (960, 455), (1040, 510), (1120, 600), (1132, 685), (1060, 690), (930, 640), (872, 560)), kurva((400, 495), (480, 385), (600, 330), (740, 345), (835, 415))],
 'tupp': [kurva((140, 185), (85, 105), (115, 18), (170, 8), (203, 58), (250, 2), (300, 20), (308, 78), (375, 62), (405, 110), (325, 205)), kurva((110, 215), (5, 262), (100, 295)), kurva((78, 450), (190, 458), (370, 378), (440, 480), (390, 545), (330, 530), (290, 595), (235, 565), (180, 615), (120, 562), (50, 600)),
   kurva((345, 585), (450, 590), (650, 645), (560, 695), (625, 750), (540, 760), (580, 815), (450, 780), (345, 680), (345, 585)), kurva((610, 510), (640, 350), (740, 190), (860, 130), (975, 165)), kurva((665, 530), (760, 380), (900, 290), (1045, 365)), kurva((700, 565), (820, 465), (940, 465), (1040, 590)), kurva((715, 595), (830, 600), (900, 660), (925, 740))],
 'bo': [kurva((190, 200), (270, 300), (430, 350), (632, 365), (840, 350), (1000, 300), (1075, 200)), kurva((190, 200), (330, 130), (632, 100), (940, 130), (1075, 200)), 'M 90 220 L 470 400', 'M 380 270 L 1010 480', 'M 330 660 L 1020 380', 'M 200 560 L 760 470', 'M 520 640 L 1090 570', 'M 560 760 L 690 760']}
def fram():
    """boets framkant: pinnarna nedanför öppningens nedre kant, ur samma bild, så att inget syns när den läggs över storken"""
    a = np.asarray(oppna('bo-stolpe')).copy(); yy, xx = np.mgrid[:a.shape[0], :a.shape[1]]; k = 222 + 105 * np.sqrt(np.clip(1 - ((xx - 632) / 445) ** 2, 0, 1)) + 9 * np.sin(xx / 23) + 6 * np.sin(xx / 9.); a[..., 3] = (a[..., 3] * np.clip((yy - k) / 3, 0, 1)).astype('uint8'); return Image.fromarray(a)
def saker(wh):
    for n, fil, hojd, visas, c in (('pierogi', 'pierogi-fat', 960, 1010, 'PIEROGI'), ('tupp', 'tupp-bas', 1139, 740, 'TUPP'), ('bo', 'bo-stolpe', 1325, 610, 'BO')):
        im = oppna(fil); wh[f'{c}_WH'] = im.size; litet = visas / im.width; spara(im, round(im.height * litet), f'polen-{n}-fika.png')
        if n == 'bo': spara(fram(), round(im.height * litet), 'polen-bo-fram.png')
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(nd.binary_opening(a[..., 3] > 100, iterations=14 if n == 'bo' else 1)) * 255; Image.fromarray(a).save(f'{t}/hel.png'); K = F / f'form-polen-{n}-kontur.json'
            subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '8', '--slat', '7'], check=True, stdout=subprocess.DEVNULL)
        k = json.loads(K.read_text()); k.update(detaljer=DETALJER[n], hornradie=.006, detalj_bred=.8); K.write_text(json.dumps(k))
    bitar = []
    for i in range(1, 13):
        im = oppna(f'tupp-bit-{i:02d}'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); b = im.crop((x0, y0, x1, y1)); spara(b, max(8, round(b.height * 740 / 1098)), f'polen-bit-{i:02d}.png'); bitar.append((f'polen-bit-{i:02d}.png', [float(v) for v in (x0, y0, x1 - x0, y1 - y0)]))
    return bitar
def main():
    [f.unlink() for f in M.glob('polen*') if not f.is_symlink()]
    for fil, n, h, c, liten in LAGER:
        lager(n, oppna(fil), h, c)
        if liten: lager(f'{n}-liten', oppna(fil), liten, f'{c}_LITEN')
    lager('kafeman', Image.open(R / 'avsnitt/130-bussen-till-washington/lager/kafeman.png').convert('RGBA'), 900, 'KAFEMAN')
    im = Image.open(L / 'polen.jpg'); im.resize(eget(2020, 1137), Image.LANCZOS).save(M / 'polen.jpg', quality=93)
    f = Image.open(L / 'flod.jpg'); q = lambda y: round(y / 922 * 1520)          # vattnet och kajen var för sig, ur den godkända floden
    for n, a, b, c in (('vatten', 535, 738, 'VATTEN'), ('kaj', 738, 800, 'KAJ')): i = f.crop((0, q(a), f.width, q(b))); i = i.resize(eget(1900, round(i.height * 1900 / i.width)), Image.LANCZOS); i.save(M / f'polen-{n}.jpg', quality=93); BILD[c] = (f'polen-{n}.jpg', i.width / i.height)
    wh = {}; bitar = saker(wh); rutor = {}; P = {}
    for djur, sl in (('stork', .42), ('visent', .46)):          # delens ruta i riggens px (1024), -liten till slutet och fikan
        D = A / 'dockor' / djur; rutor[djur] = {}; P[djur] = json.loads((D / 'punkter.json').read_text()); L_ = json.loads((D / f'{djur}-rigg.json').read_text())['lager']
        for d in L_ + [f'kant-{q}' for q in L_]:
            im = Image.open(D / f'cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'polen-{namn}-{d}.png')
    (H / 'src/polen-rutor.json').write_text(json.dumps(rutor) + '\n')
    rader = ['//! Måtten på Polens bilder (141), skrivna av ../klipp-polen.py: ändra inte för hand.', 'use crate::paris_matt::Bild;'] + [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f'pub const {c}: [f64; 2] = {[float(q) for q in v]};' for c, v in wh.items()]
    rader += [f'pub const TUPP_BITAR: [(&str, [f64; 4]); {len(bitar)}] = [' + ', '.join(f'("{f}", {r})' for f, r in bitar) + '];'] + [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    (H / 'src/polen_matt.rs').write_text('\n'.join(rader) + '\n'); print(len(BILD), 'bilder', round(sum(np.prod(Image.open(f).size) * 4 for f in M.glob('polen*')) / 1e6), 'MB i programmet')
if __name__ == '__main__': main()
