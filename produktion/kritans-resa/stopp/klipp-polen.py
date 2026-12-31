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
LAGER = (('husrad', 'husrad', 720, 'RAD', 270), ('kiosk', 'kiosk', 640, 'KIOSK', 0), ('malat-hus', 'malat-hus', 1000, 'HUSET', 400), ('grannhus', 'grannhus', 430, 'GRANNHUS', 0), ('fonster-krans', 'krans', 1100, 'KRANS', 0), ('lucka', 'lucka', 700, 'LUCKA', 0),
         ('gras-hogt', 'gras-hogt', 560, 'GRAS_HOGT', 0), ('gras-lagt', 'gras-lagt', 300, 'GRAS_LAGT', 90), ('vallmo-remsa', 'vallmo', 220, 'VALLMO', 0), ('appeltrad', 'appeltrad', 700, 'APPELTRAD', 0), ('buske', 'buske', 260, 'BUSKE', 0),
         ('gran-1', 'gran-1', 1000, 'GRAN_1', 0), ('gran-2', 'gran-2', 980, 'GRAN_2', 0), ('gran-liten-1', 'smagran-1', 395, 'SMAGRAN_1', 0), ('gran-liten-2', 'smagran-2', 540, 'SMAGRAN_2', 0), ('granar-fjarran', 'granar-langt', 330, 'GRANAR_LANGT', 0), ('ormbunke', 'ormbunke', 210, 'ORMBUNKE', 0),
         ('slott', 'slott', 760, 'SLOTT', 0), ('mur', 'mur', 330, 'MUR', 110), ('borgmur', 'borgmur', 760, 'BORGMUR', 0), ('lindtrad', 'lindtrad', 940, 'LINDTRAD', 270), ('hack', 'hack', 230, 'HACK', 0), ('grasremsa', 'grasblommor', 200, 'GRASREMSA', 0), ('drake', 'drake', 672, 'DRAKE', 270), ('tag', 'tag', 120, 'TAG', 0), ('bo', 'bo', 640, 'BO', 0), ('tupp', 'tupp-liten', 210, 'TUPP_LITEN', 0), ('pierogi-fat', 'pierogi-liten', 190, 'PIEROGI_LITEN', 0))
def kurva(*p, n=9):
    """Catmull-Rom genom punkterna"""
    p = np.array(p, float); q = np.vstack([2 * p[0] - p[1], p, 2 * p[-1] - p[-2]]); ut = []
    for a, b, c, d in zip(q, q[1:], q[2:], q[3:]):
        t = np.linspace(0, 1, n, endpoint=False)[:, None]; ut.append(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t ** 2 + (3 * b - a - 3 * c + d) * t ** 3))
    return 'M ' + ' L '.join(f'{x:.1f} {y:.1f}' for x, y in np.vstack([*ut, p[-1:]]))
def ring(x, y, r): return kurva(*((x + r * np.cos(v), y + r * np.sin(v)) for v in np.linspace(-1.6, 4.8, 13)))
# kritans detaljstreck, avlästa på bilderna i deras egna px
DETALJER = {
 'pierogi': [kurva((172, 716), (300, 772), (580, 838), (880, 857), (1200, 835), (1480, 765), (1598, 716)),          # fatets kant
   kurva((272, 188), (232, 238), (228, 290), (207, 345), (238, 390), (318, 395)), kurva((800, 85), (850, 112), (862, 152), (896, 182), (908, 218), (935, 236)),          # den bakre
   kurva((900, 385), (878, 330), (828, 308), (790, 278), (740, 270), (690, 252), (620, 243), (568, 258), (520, 255), (470, 290), (412, 308), (372, 355), (318, 392), (300, 442), (272, 482), (274, 532), (250, 585), (262, 622), (320, 641), (400, 632), (500, 648), (640, 640), (760, 606), (830, 574)),
   kurva((1160, 88), (1128, 106), (1082, 116), (1040, 155), (985, 170), (962, 202), (928, 243), (908, 290), (884, 318)), kurva((1492, 172), (1510, 190), (1522, 236), (1560, 270), (1566, 312), (1596, 352), (1592, 400), (1610, 440), (1590, 474), (1500, 474), (1420, 486)),
   kurva((835, 575), (836, 520), (872, 440), (920, 412), (990, 406), (1050, 432), (1110, 482), (1150, 560), (1180, 650), (1184, 710), (1140, 739), (1060, 727), (980, 702), (890, 662), (838, 620), (835, 575)), kurva((975, 402), (1050, 380), (1110, 366), (1170, 380), (1230, 386), (1290, 416), (1340, 450), (1405, 482), (1398, 530), (1340, 582), (1290, 650), (1190, 725)),
   kurva((905, 482), (960, 456), (1015, 462), (1050, 500), (1108, 532), (1140, 610), (1138, 680), (1090, 700), (1020, 670), (920, 650), (872, 602), (898, 540), (905, 482)),          # potatisen
   kurva((388, 500), (404, 452), (452, 395), (510, 358), (556, 342)), kurva((345, 250), (382, 182), (440, 132), (505, 105)), kurva((1022, 282), (1062, 236), (1132, 206)),          # vecket innanför kanten
   *(f'M {a} {b} L {c} {d}' for a, b, c, d in ((380, 372, 404, 408), (597, 270, 606, 316), (703, 268, 698, 318), (808, 312, 790, 355), (770, 75, 746, 112), (655, 38, 650, 82), (548, 32, 556, 76), (434, 68, 453, 102), (1142, 128, 1157, 182), (1250, 112, 1250, 168), (1352, 126, 1336, 180), (1436, 176, 1406, 216)))],          # knipsen i degkanten
 'tupp': [kurva((118, 185), (165, 158), (215, 148), (272, 166), (325, 207)), kurva((97, 214), (112, 246), (100, 298)), ring(184, 230, 20), kurva((92, 297), (132, 318), (151, 367), (130, 414), (78, 437)),          # kammen, näbben, ögat, haklappen
   kurva((72, 452), (150, 461), (240, 450), (318, 420), (370, 380)), kurva((32, 603), (62, 612), (108, 596), (122, 562), (142, 606), (185, 625), (228, 602), (240, 562), (268, 594), (306, 602), (342, 572), (350, 526), (388, 543), (430, 531), (445, 495)),          # kragen
   kurva((335, 610), (370, 580), (420, 574), (550, 612), (640, 635), (655, 665), (632, 692), (598, 695), (630, 728), (615, 758), (560, 758), (585, 800), (570, 828), (520, 828), (440, 785), (375, 720), (340, 660), (335, 610)),
   ring(200, 760, 57), 'M 160 672 ' + ' '.join(f'Q {a} {b} {c} {d}' for a, b, c, d in ((182, 612, 220, 674), (296, 640, 285, 718), (345, 752, 290, 793), (326, 852, 254, 845), (225, 908, 184, 852), (118, 884, 124, 808), (58, 782, 106, 742), (74, 674, 160, 672))),          # blomman
   kurva((612, 515), (606, 440), (626, 350), (682, 250), (770, 176), (870, 142), (975, 165)), kurva((668, 535), (710, 460), (790, 382), (880, 326), (960, 310), (1045, 365)), kurva((703, 560), (780, 505), (870, 468), (950, 476), (1010, 530), (1042, 600)), kurva((720, 598), (800, 591), (870, 625), (915, 690), (930, 745)), kurva((726, 636), (790, 670), (830, 742), (806, 826))],
 'bo': [kurva((160, 205), (400, 132), (700, 105), (1040, 102)), kurva((345, 178), (640, 212), (900, 252), (1230, 305)), kurva((365, 368), (640, 312), (900, 262), (1290, 205)),          # de långa pinnarna korsar varandra
   'M 32 92 L 152 134', 'M 12 242 L 122 196', 'M 1288 114 L 1345 74', 'M 1296 204 L 1364 242',          # pinnändarna sticker ut
   kurva((332, 388), (560, 397), (760, 396), (1090, 384)), 'M 478 470 L 950 470', kurva((372, 252), (285, 370), (196, 512)), kurva((1064, 246), (1160, 345), (1222, 455))]}          # hyllan och två halmstrån
def saker(wh):
    for n, fil, hojd, visas, c in (('pierogi', 'pierogi-fat', 960, 1010, 'PIEROGI'), ('tupp', 'tupp-bas', 1139, 740, 'TUPP'), ('bo', 'bo', 1325, 610, 'BO')):
        im = oppna(fil); wh[f'{c}_WH'] = im.size; litet = visas / im.width; spara(im, round(im.height * litet), f'polen-{n}-fika.png')
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); m = a[..., 3] > 100
            if n == 'bo': m[385:, :305] = m[385:, 1100:] = False; m[:385] = nd.binary_opening(nd.binary_fill_holes(m), iterations=34)[:385]          # konturen följer boet och stolpen, inte halmen och pinnändarna
            a[..., 3] = nd.binary_fill_holes(nd.binary_opening(m, iterations=14 if n == 'bo' else 1)) * 255; Image.fromarray(a).save(f'{t}/hel.png'); K = F / f'form-polen-{n}-kontur.json'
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
    im = Image.open(L / 'gatsten.jpg'); im = im.resize(eget(1500, 500), Image.LANCZOS); im.save(M / 'polen-gatsten.jpg', quality=93); BILD['GATSTEN'] = ('polen-gatsten.jpg', im.width / im.height)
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
