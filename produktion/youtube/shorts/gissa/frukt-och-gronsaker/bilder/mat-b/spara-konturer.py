#!/usr/bin/env python3
"""Mät färgkonturer och små detaljer (potatisens ögon, jordgubbens frön, melonens kärnor) i omgång B:s Flow-bilder.
Läser original/*.png (klippta med klipp.py) utan att ändra dem och skriver konturer.js."""
from pathlib import Path
import json
import cv2
import numpy as np

HAR = Path(__file__).resolve().parent
# Återanvänd kontur() ur hallon–gurka-skriptet utan att köra dess huvuddel.
gammal = HAR.parent / 'nya-2026-12-02' / 'spara-konturer.py'
ns = {'__file__': str(gammal)}
exec(gammal.read_text().split('resultat = {}')[0], ns)
kontur = ns['kontur']


def prickar(mask, min_yta=40, max_yta=6000):
    """Små färgfläckar som [x, y, rx, ry, vinkel] (ellips), sorterade uppifrån."""
    cs, _ = cv2.findContours(mask.astype('uint8'), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    ut = []
    for c in cs:
        if not min_yta <= cv2.contourArea(c) <= max_yta or len(c) < 5:
            continue
        (x, y), (w, h), v = cv2.fitEllipse(c)
        ut.append([round(x, 1), round(y, 1), round(w / 2, 1), round(h / 2, 1), round(v, 1)])
    return sorted(ut, key=lambda p: (p[1], p[0]))


def fylld(mask):
    """Största formen med hålen ifyllda (frön och kärnor räknas som inne i den)."""
    cs, _ = cv2.findContours(mask.astype('uint8'), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    ut = np.zeros(mask.shape, np.uint8)
    cv2.drawContours(ut, [max(cs, key=cv2.contourArea)], -1, 1, -1)
    return ut > 0


resultat = {}
for namn in ('tomat', 'potatis', 'jordgubbe', 'melon', 'svamp'):
    a = cv2.imread(str(HAR / 'original' / (namn + '.png')), cv2.IMREAD_UNCHANGED)
    h, w = a.shape[:2]
    H, S, V = cv2.split(cv2.cvtColor(a[:, :, :3], cv2.COLOR_BGR2HSV))
    alfa = a[:, :, 3] > 128
    giltig = alfa & (S > 60)
    y, x = np.indices((h, w))
    rod = giltig & ((H < 10) | (H > 165))
    gron = giltig & (H >= 35) & (H < 90)
    extra = {}
    if namn == 'tomat':
        masker = {'kropp': rod, 'krona': gron}
    elif namn == 'potatis':
        masker = {'kropp': giltig}
        inne = cv2.erode(giltig.astype('uint8'), np.ones((25, 25), np.uint8)) > 0
        extra['ogon'] = prickar(cv2.morphologyEx((inne & (V < np.median(V[giltig]) - 40)).astype('uint8'), cv2.MORPH_OPEN, np.ones((3, 3), np.uint8)), 150)
    elif namn == 'jordgubbe':
        masker = {'kropp': rod, 'krona': gron}
        inne = cv2.erode(fylld(rod).astype('uint8'), np.ones((15, 15), np.uint8)) > 0
        extra['fron'] = prickar(inne & (H >= 12) & (H < 40) & (S > 60), 30, 1500)
    elif namn == 'melon':
        hel = alfa & ((S > 25) | (V < 235))
        masker = {'skal': hel, 'fruktkott': rod}
        extra['karnor'] = prickar((cv2.erode(fylld(rod).astype('uint8'), np.ones((15, 15), np.uint8)) > 0) & (V < 90), 60)
    else:
        masker = {'hatt': giltig & (H < 25), 'fot': alfa & (S >= 15) & (S <= 60) & (y > 560)}
    delar = {id: kontur(m) for id, m in masker.items()}
    hel = kontur(alfa & ((S > 15) | (V < 240)))
    resultat[namn] = {
        'w': w, 'h': h, 'bbox': hel['bbox'], 'siluett': hel['d'], 'delar': delar,
        'fil': f'produktion/youtube/shorts/gissa/frukt-och-gronsaker/bilder/mat-b/original/{namn}.png', **extra,
    }

(HAR / 'konturer.js').write_text('// Mätt med spara-konturer.py. Originalbilderna är oförändrade.\nexport default ' + json.dumps(resultat, ensure_ascii=False, indent=1) + ';\n')
for n, r in resultat.items():
    print(n, {d: r['delar'][d]['bbox'] for d in r['delar']}, {k: len(r[k]) for k in ('ogon', 'fron', 'karnor') if k in r})
