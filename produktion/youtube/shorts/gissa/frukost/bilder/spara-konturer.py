#!/usr/bin/env python3
"""Mät färgkonturer i Frukostens bilder: fyra befintliga urklipp i assets/rekvisita (oförändrade) och ägget från Flow
(original/agg.png, klippt med ../../frukt-och-gronsaker/bilder/mat-b/klipp.py). Skriver konturer.js."""
from pathlib import Path
import json
import cv2
import numpy as np

HAR = Path(__file__).resolve().parent
ROT = HAR.parents[5]
gammal = HAR.parents[1] / 'frukt-och-gronsaker' / 'bilder' / 'nya-2026-12-02' / 'spara-konturer.py'
ns = {'__file__': str(gammal)}
exec(gammal.read_text().split('resultat = {}')[0], ns)
kontur = ns['kontur']

FILER = {
    'smorgas': 'assets/rekvisita/smorgas/cut/smorgas.png',
    'mjolk': 'assets/rekvisita/mjolkglas/cut/mjolkglas-v2.png',
    'grot': 'assets/rekvisita/risgrynsgrot/cut/risgrynsgrot.png',
    'kanelbulle': 'assets/rekvisita/kanelbulle/cut/kanelbulle-v3.png',
    'agg': 'produktion/youtube/shorts/gissa/frukost/bilder/original/agg.png',
}


def fylld(mask):
    cs, _ = cv2.findContours(mask.astype('uint8'), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    ut = np.zeros(mask.shape, np.uint8)
    cv2.drawContours(ut, [max(cs, key=cv2.contourArea)], -1, 1, -1)
    return ut > 0


resultat = {}
for namn, fil in FILER.items():
    a = cv2.imread(str(ROT / fil), cv2.IMREAD_UNCHANGED)
    h, w = a.shape[:2]
    H, S, V = cv2.split(cv2.cvtColor(a[:, :, :3], cv2.COLOR_BGR2HSV))
    alfa = a[:, :, 3] > 128
    sak = alfa & ((S > 14) | (V < 238))          # allt utom den inbakade vita kanten
    y, x = np.indices((h, w))
    extra = {}
    if namn == 'smorgas':
        masker = {'skiva': sak, 'smor': alfa & (H >= 20) & (H < 34) & (S > 110) & (V > 200)}
    elif namn == 'mjolk':
        glas = fylld(sak)
        masker = {'glas': sak, 'mjolk': (cv2.erode(glas.astype('uint8'), np.ones((25, 25), np.uint8)) > 0) & (S < 18) & (V > 240)}
    elif namn == 'grot':
        skal = alfa & (H >= 95) & (H < 115) & (S > 60)
        masker = {'skal': skal, 'grot': alfa & (S <= 60) & (V > 185) & ~fylld(skal) & (y > 80), 'sked': alfa & (H < 20) & (S > 60) & (y < 330)}
    elif namn == 'kanelbulle':
        masker = {'kropp': sak}
        m = (alfa & (V < 130)).astype('uint8')
        ys, xs = np.nonzero(m[: h // 2])
        extra['snurr'] = [round(float(np.median(xs)), 1), round(float(np.median(ys)), 1),
                          round(float(np.percentile(np.abs(xs - np.median(xs)), 95)), 1),
                          round(float(np.percentile(np.abs(ys - np.median(ys)), 95)), 1)]
    else:
        masker = {'kopp': alfa & (H >= 20) & (H < 35) & (S > 80), 'agg': alfa & (S > 14) & (S <= 80) & (H < 25) & (y < 560)}
    delar = {id: kontur(m) for id, m in masker.items()}
    hel = kontur(sak)
    resultat[namn] = {'w': w, 'h': h, 'bbox': hel['bbox'], 'siluett': hel['d'], 'delar': delar, 'fil': fil, **extra}

(HAR / 'konturer.js').write_text('// Mätt med spara-konturer.py. Bilderna är oförändrade.\nexport default ' + json.dumps(resultat, ensure_ascii=False, indent=1) + ';\n')
for n, r in resultat.items():
    print(n, {d: r['delar'][d]['bbox'] for d in r['delar']}, r.get('snurr', ''))
