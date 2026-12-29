#!/usr/bin/env python3
"""Landets kontur på världskartan: data/<land>.json (kontur och form i kartbildens px, bbox, mitt).

  python3 prep.py [indien …]     --prov <fil.png> sparar ett utsnitt med konturen ovanpå

Kartan är ritad för hand, så kusten tas ur bilden själv (det gröna) och gränsen inåt land är en månghörning
satt för hand per land (LAND, kartbildens px). Se format/kritans-resa-kartan.md.
"""
import json, sys
from pathlib import Path
import cv2
import numpy as np

HAR = Path(__file__).resolve().parent
KARTA = HAR.parents[3] / 'kritans-resa/nalle-flow/intro/media/varldskarta.jpg'
# månghörningen: gränsen inåt land, och gott om hav utanför kusten
LAND = {
    'indien': [(2695, 1082), (2700, 1030), (2722, 968), (2748, 915), (2782, 892), (2805, 922), (2850, 950), (2895, 968),
               (2948, 950), (2995, 962), (2972, 1000), (2938, 1002), (2940, 1030), (2938, 1098), (2920, 1170),
               (2800, 1240), (2700, 1130)],
}

def gor(land):
    bild = cv2.imread(str(KARTA)); b, g, r = [bild[..., i].astype(int) for i in range(3)]
    gron = ((g > b + 20) & (g > r + 20)).astype(np.uint8)
    m = np.zeros(gron.shape, np.uint8); cv2.fillPoly(m, [np.array(LAND[land], np.int32)], 1)
    m = cv2.morphologyEx(m & gron, cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (9, 9)))
    k = max(cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea)[:, 0, :].astype(float)
    # mjuk kontur: glidande medel runt hela varvet, sedan var sjätte punkt
    n = 15; pad = np.vstack([k[-n:], k, k[:n]]); kern = np.ones(2 * n + 1) / (2 * n + 1)
    k = np.stack([np.convolve(pad[:, i], kern, 'valid') for i in range(2)], 1)[::6]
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
    for land in [x for x in a if x in LAND] or list(LAND):
        bild, k, data = gor(land)
        print(land, data['bbox'], data['mitt'])
        if prov:
            cv2.polylines(bild, [k.astype(np.int32)], True, (40, 200, 250), 6)
            x0, y0, x1, y1 = [int(v) for v in data['bbox']]
            cv2.imwrite(prov, bild[max(0, y0 - 150):y1 + 150, max(0, x0 - 250):x1 + 250])
