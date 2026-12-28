#!/usr/bin/env python3
"""Kritans detaljstreck i fikapausens tre saker (137), avlästa på bilderna: python3 lager/detaljer.py [prov.jpg] -> stopp/helsingfors-detaljer.json, i klipp-helsingfors.py:s px (höjderna 620, 860, 420)"""
import json, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; UT = H.parents[2] / 'produktion/kritans-resa/stopp/helsingfors-detaljer.json'
# namn: (höjd i px, ruta på granskningsbilden [x0, y0, y1], streck som punkter)
S = {'pirogen': (620, [0, 0, 620], [          # vecken i kanten, mätta på bilden. Kantens och grötens linjer kommer ur `pirog()`
        [(285, 312), (263, 342), (264, 372)], [(362, 325), (350, 368), (312, 398)], [(438, 345), (410, 384), (376, 417)], [(466, 356), (478, 396), (487, 440)], [(577, 350), (556, 398), (530, 448)],
        [(606, 356), (624, 404), (655, 448)], [(722, 330), (706, 384), (703, 430)], [(742, 330), (766, 375), (796, 409)], [(906, 288), (930, 312), (937, 352)],
        [(425, 110), (446, 130)], [(545, 88), (562, 116)], [(668, 90), (692, 120)], [(762, 98), (776, 142)]]),
     'bjorken': (860, [10, 60, 880], [
        [(190, 240), (188, 440), (184, 640), (180, 868)], [(218, 240), (230, 440), (238, 640), (246, 868)], [(188, 442), (160, 385), (120, 318)], [(230, 412), (270, 345), (334, 312)], [(160, 385), (100, 362)],
        [(188, 468), (212, 470)], [(190, 558), (208, 560)], [(204, 630), (234, 630)], [(186, 706), (214, 708)], [(210, 748), (238, 748)]]),
     'bryggan': (420, [0, 0, 299], [          # med vattnet: brädan, plankorna, de fem främre benen och tre krusningar
        [(78, 73), (330, 74), (660, 73), (1124, 73)], [(245, 5), (170, 74), (167, 104)], [(333, 5), (281, 74), (279, 104)], [(508, 5), (492, 74), (490, 104)], [(678, 5), (696, 74), (698, 104)], [(863, 5), (907, 74), (909, 104)], [(962, 5), (1024, 74), (1026, 104)],
        [(109, 110), (109, 205), (113, 211), (145, 211), (149, 205), (149, 110)], [(344, 110), (344, 205), (348, 211), (379, 211), (383, 205), (383, 110)], [(583, 110), (583, 205), (587, 211), (620, 211), (624, 205), (624, 110)], [(820, 110), (820, 205), (824, 211), (857, 211), (861, 205), (861, 110)], [(1050, 110), (1050, 205), (1054, 211), (1087, 211), (1091, 205), (1091, 110)],
        [(85, 235), (155, 232), (227, 236)], [(432, 239), (550, 237), (670, 240)], [(817, 248), (920, 246), (1018, 249)]])}
def bana(p):
    """mjuk linje genom punkterna (Catmull-Rom)"""
    slut = p[0] == p[-1]; n = len(p); q = lambda i: p[i % (n - 1)] if slut else p[min(max(i, 0), n - 1)]; d = f'M {p[0][0]:.0f} {p[0][1]:.0f}'
    for i in range(n - 1): a, b, c, e = q(i - 1), q(i), q(i + 1), q(i + 2); d += ' C ' + ' '.join(f'{v:.0f}' for v in (b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (e[0] - b[0]) / 6, c[1] - (e[1] - b[1]) / 6, *c))
    return d
def pirog():
    """kantens och grötens egen form ur bilden (Sanna 28/12: "improve sketch"): teckningen har samma vågor som pirogen"""
    im = Image.open(H / 'pirogen-fika.png').convert('RGBA'); im = im.resize((round(im.width * 620 / im.height), 620)); A = np.asarray(im).astype(int); r, b, al = A[..., 0], A[..., 2], A[..., 3]
    def storst(m): lab, _ = nd.label(m); st = np.bincount(lab.ravel()); st[0] = 0; return lab == st.argmax()
    brun = storst((al > 200) & (r - b > 45) & (r < 215)); hel = nd.binary_fill_holes(nd.binary_closing(brun, iterations=4)); grot = nd.binary_fill_holes(storst(nd.binary_opening(hel & ~nd.binary_closing(brun, iterations=2), iterations=4))); d = []
    with tempfile.TemporaryDirectory() as t:
        for m in (hel, grot): Image.fromarray(np.dstack([m * 255] * 4).astype('uint8')).save(f'{t}/m.png'); subprocess.run(['python3', H.parents[2] / 'verktyg/kontur.py', f'{t}/m.png', f'{t}/k.json', '--krymp', '4', '--slat', '4'], check=True, stdout=subprocess.DEVNULL); d.append(json.loads(Path(f'{t}/k.json').read_text())['d'])
    return d
ut = {}; prov = []
for n, (h, (x0, y0, y1), streck) in S.items():
    k = h / (y1 - y0); L = [[((x - x0) * k, (y - y0) * k) for x, y in s] for s in streck]; ut[n] = [bana(s) for s in L]
    im = Image.open(H / f'{n}-fika.png').convert('RGBA'); im = im.resize((round(im.width * h / im.height), h)); b = Image.new('RGB', im.size, '#8fbfcf'); b.paste(im, (0, 0), im); g = ImageDraw.Draw(b); [g.line(s, fill='#d0103a', width=5) for s in L]; prov.append(b)
ut['pirogen'] = pirog() + ut['pirogen']
UT.write_text(json.dumps(ut, indent=1) + '\n')
if len(sys.argv) > 1:
    P = Image.new('RGB', (1700, 1320), 'white'); P.paste(prov[0], (0, 0)); P.paste(prov[1], (1210, 0)); P.paste(prov[2].resize((1200, round(1200 * prov[2].height / prov[2].width))), (0, 700)); P.save(sys.argv[1])
