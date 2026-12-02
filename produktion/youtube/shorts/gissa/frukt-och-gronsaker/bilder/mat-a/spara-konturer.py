#!/usr/bin/env python3
"""Mät färgkonturerna i omgång A:s befintliga urklipp (apelsin, banan, citron, druvor, ärtskida).
Läser bilderna i assets/rekvisita utan att ändra dem och skriver konturer.js."""
from pathlib import Path
import json
import cv2
import numpy as np

HAR = Path(__file__).resolve().parent
ROT = HAR.parents[6]
# Återanvänd kontur() utan att köra den gamla filens huvuddel.
kod = (HAR.parent / 'nya-2026-12-02' / 'spara-konturer.py').read_text().split('resultat = {}')[0]
ns = {'__file__': str(HAR.parent / 'nya-2026-12-02' / 'spara-konturer.py')}
exec(kod, ns)
kontur = ns['kontur']

FILER = {
    'apelsin': 'assets/rekvisita/apelsin/cut/apelsin.png',
    'banan': 'assets/rekvisita/banan/cut/banan-ligger.png',
    'citron': 'assets/rekvisita/citron/cut/citron.png',
    'druvor': 'assets/rekvisita/druvor/cut/druvor.png',
    'artskida': 'assets/rekvisita/artskida/cut/artskida.png',
}

resultat = {}
for namn, fil in FILER.items():
    a = cv2.imread(str(ROT / fil), cv2.IMREAD_UNCHANGED)
    h, w = a.shape[:2]
    H, S, V = cv2.split(cv2.cvtColor(a[:, :, :3], cv2.COLOR_BGR2HSV))
    alfa = a[:, :, 3] > 128
    giltig = alfa & (S > 60)
    gron = giltig & (H >= 35) & (H < 90)
    extra = {}
    if namn == 'apelsin':
        masker = {'kropp': giltig & (H >= 8) & (H < 25) & (V > 150), 'blad': gron}
    elif namn == 'banan':
        masker = {'kropp': giltig & (H >= 18) & (H < 35)}
    elif namn == 'citron':
        masker = {'kropp': giltig & (H >= 20) & (H < 34), 'blad': gron}
    elif namn == 'druvor':
        lila = giltig & ((H >= 120) & (H < 165))
        masker = {'klase': lila, 'blad': gron}
        # Varje druva är en cirkel med mörk kant: hitta dem med Hough på den lila ytan.
        g = cv2.GaussianBlur(cv2.cvtColor(a[:, :, :3], cv2.COLOR_BGR2GRAY), (0, 0), 2)
        c = cv2.HoughCircles(g, cv2.HOUGH_GRADIENT, dp=1.2, minDist=130, param1=60, param2=18, minRadius=70, maxRadius=100)
        bar = [[round(float(x), 1), round(float(y), 1), round(float(r), 1)] for x, y, r in (c[0] if c is not None else []) if lila[int(y), int(x)]]
        extra['bar'] = sorted(bar, key=lambda p: (p[1], p[0]))
    else:
        masker = {'skida': giltig & (V < 215), 'artor': alfa & (S > 40) & (V >= 215)}
        artor = []
        for i in (1, 2, 3):
            b = cv2.imread(str(ROT / f'assets/rekvisita/artskida/cut/artskida-arta-{i}.png'), cv2.IMREAD_UNCHANGED)
            ys, xs = np.nonzero(b[:, :, 3] > 128)
            artor.append([round(float(xs.mean()), 1), round(float(ys.mean()), 1), round(float((xs.max() - xs.min() + ys.max() - ys.min()) / 4), 1)])
        extra['artor'] = artor
        masker.pop('artor')
    delar = {id: kontur(m) for id, m in masker.items()}
    hel = kontur(giltig)
    resultat[namn] = {'w': w, 'h': h, 'bbox': hel['bbox'], 'siluett': hel['d'], 'delar': delar, 'fil': fil, **extra}

(HAR / 'konturer.js').write_text('// Mätt med spara-konturer.py ur befintliga urklipp i assets/rekvisita (oförändrade).\nexport default ' + json.dumps(resultat, ensure_ascii=False, indent=1) + ';\n')
print({n: {k: (len(v) if isinstance(v, list) and k in ('bar', 'artor') else None) for k, v in r.items() if k in ('bar', 'artor')} | {'delar': {d: r['delar'][d]['bbox'] for d in r['delar']}} for n, r in resultat.items()})
