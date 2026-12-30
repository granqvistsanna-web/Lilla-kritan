#!/usr/bin/env python3
"""Landets kontur på världskartan: data/<land>.json (kontur och form i kartbildens px, bbox, mitt).

  python3 prep.py [indien …]     --prov <fil.png> sparar ett utsnitt med konturen ovanpå

Kartan är ritad för hand, så kusten tas ur bilden själv (det gröna) och gränsen inåt land är en månghörning
satt för hand per land (LAND, kartbildens px). Se format/kritans-resa-kartan.md.
Kartan är en egen kopia av introts världskarta, data/varldskarta-lander.jpg, med Kuba inlagd (ön saknas på introts karta),
gjord som Madagaskar i avsnitt/123-bussen-till-madagaskar/intro/bygg.py. Den görs om när den saknas eller med --karta.
"""
import json, sys
from pathlib import Path
import cv2
import numpy as np

HAR = Path(__file__).resolve().parent
INTRO = HAR.parents[3] / 'kritans-resa/nalle-flow/intro/media/varldskarta.jpg'
KARTA = HAR / 'data/varldskarta-lander.jpg'
KUBA = (1265, 1072)   # öns mitt: sydost om Floridas spets, där havet är fritt
# öns form, px från mitten: smal i väster, tjock i öster, och den lutar ner åt öster
KUBA_FORM = [(-124, -3), (-101, -21), (-72, -31), (-39, -29), (-7, -18), (26, -8), (59, 3), (91, 10), (120, 23),
             (124, 39), (101, 47), (72, 47), (47, 39), (36, 23), (13, 20), (-16, 16), (-46, 16), (-75, 20), (-104, 18)]

def karta_med_kuba():
    from PIL import Image, ImageDraw
    from scipy import ndimage as nd
    from scipy.interpolate import CubicSpline
    k = np.asarray(Image.open(INTRO).convert('RGB')).astype(float); H, W = k.shape[:2]
    P = KUBA_FORM
    kurva = CubicSpline(np.arange(len(P) + 1), np.array(P + P[:1], float), bc_type='periodic')(np.linspace(0, len(P), 400)) + KUBA
    m = Image.new('L', (W, H)); ImageDraw.Draw(m).polygon([tuple(p) for p in kurva], fill=255); m = np.asarray(m) > 128
    rng = np.random.default_rng(3); brus = nd.gaussian_filter(rng.standard_normal((H, W)), 3); brus /= brus.std()
    ut = nd.distance_transform_edt(~m); inne = nd.distance_transform_edt(m) - ut   # inne: minus utanför ön
    mjuk = lambda d, b=1.5: np.clip(d / b + 0.5, 0, 1)[..., None]
    RAND = 26   # den vita klistermärkeskanten, lite smalare än kontinenternas eftersom ön är liten
    o = k.copy()
    sk = nd.shift(nd.gaussian_filter((ut <= RAND).astype(float), 8), (8, 4))[..., None] * 0.3; o *= 1 - sk * np.array([1, .7, .45])   # skugga som kartans
    o = o * (1 - mjuk(RAND - ut + brus * 0.25)) + np.array([247, 243, 232]) * mjuk(RAND - ut + brus * 0.25)
    land = np.roll(k, (int(KUBA[1] - 800), int(KUBA[0] - 800)), (0, 1))   # Nordamerikas egen kritfärg
    o = o * (1 - mjuk(inne)) + land * mjuk(inne); kant = mjuk(9 - inne + brus * 0.8) * mjuk(inne); o = o * (1 - kant) + np.array([92, 148, 60]) * kant
    Image.fromarray(o.clip(0, 255).astype('uint8')).save(KARTA, quality=93)

def polen():
    # Polen söder om Östersjön: formen i andelar av bredd och höjd, kusten i norr tas ur kartan (därför börjar den ovanför)
    x0, y0, b, h = 2097, 664, 77, 70
    f = [(.04, -.15), (.60, -.15), (.62, .06), (.90, .07), (.97, .05), (.98, .30), (.94, .45), (1., .62), (.96, .80), (.93, .98),
         (.76, .90), (.63, .96), (.50, .88), (.42, .80), (.30, .78), (.18, .68), (.07, .63), (.03, .40), (0., .20)]
    return [(x0 + b * x, y0 + h * y) for x, y in f]
# månghörningen: gränsen inåt land, och gott om hav utanför kusten
LAND = {
    'indien': [(2695, 1082), (2700, 1030), (2722, 968), (2748, 915), (2782, 892), (2805, 922), (2850, 950), (2895, 968),
               (2948, 950), (2995, 962), (2972, 1000), (2938, 1002), (2940, 1030), (2938, 1098), (2920, 1170),
               (2800, 1240), (2700, 1130)],
    'australien': [(3100, 1300), (3750, 1300), (3750, 1800), (3100, 1800)],   # hela ön
    'kuba': [(KUBA[0] - 180, KUBA[1] - 80), (KUBA[0] + 180, KUBA[1] - 80), (KUBA[0] + 180, KUBA[1] + 90), (KUBA[0] - 180, KUBA[1] + 90)],
    'polen': polen(),
}

def gor(land):
    bild = cv2.imread(str(KARTA)); b, g, r = [bild[..., i].astype(int) for i in range(3)]
    gron = ((g > b + 20) & (g > r + 20)).astype(np.uint8)
    m = np.zeros(gron.shape, np.uint8); cv2.fillPoly(m, [np.array(LAND[land], np.int32)], 1)
    m = cv2.morphologyEx(m & gron, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    k = max(cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:, 0, :].astype(float)
    # mjuk kontur: glidande medel runt hela varvet (kortare för små länder), sedan var sjätte punkt
    n = min(15, len(k) // 40); pad = np.vstack([k[-n:], k, k[:n]]); kern = np.ones(2 * n + 1) / (2 * n + 1)
    k = np.stack([np.convolve(pad[:, i], kern, 'valid') for i in range(2)], 1)[::max(2, n * 2 // 5)]
    # börja längst upp (norr), så att kritan ritar medsols från toppen
    k = np.roll(k, -int(k[:, 1].argmin()), 0)
    d = 'M' + 'L'.join(f'{x:.1f} {y:.1f}' for x, y in k) + 'Z'
    x0, y0, x1, y1 = k[:, 0].min(), k[:, 1].min(), k[:, 0].max(), k[:, 1].max()
    mom = cv2.moments(m)
    data = dict(kontur=d, bbox=[round(v, 1) for v in (x0, y0, x1, y1)], mitt=[round(mom['m10'] / mom['m00'], 1), round(mom['m01'] / mom['m00'], 1)])
    (HAR / 'data' / f'{land}.json').write_text(json.dumps(data))
    return bild, k, data

if __name__ == '__main__':
    a = sys.argv[1:]; prov = a[a.index('--prov') + 1] if '--prov' in a else None
    if '--karta' in a or not KARTA.exists(): karta_med_kuba()
    for land in [x for x in a if x in LAND] or list(LAND):
        bild, k, data = gor(land)
        print(land, data['bbox'], data['mitt'])
        if prov:
            cv2.polylines(bild, [k.astype(np.int32)], True, (40, 200, 250), 6)
            x0, y0, x1, y1 = [int(v) for v in data['bbox']]
            cv2.imwrite(prov.replace('.', f'-{land}.', 1) if len([x for x in a if x in LAND]) != 1 else prov, bild[max(0, y0 - 150):y1 + 150, max(0, x0 - 250):x1 + 250])
