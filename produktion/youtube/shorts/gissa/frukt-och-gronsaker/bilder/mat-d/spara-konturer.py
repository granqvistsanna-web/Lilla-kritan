#!/usr/bin/env python3
"""Mät färgkonturerna i omgång D (grönsaker och mat). Läser original/*.png (klippta med klipp.py, 1200 × 1200) utan att ändra dem
och skriver konturer.js. Räfflor, blad och andra små streck står i varje index.html, i bildens egna px."""
from pathlib import Path
import json
import cv2
import numpy as np

HAR = Path(__file__).resolve().parent
gammal = HAR.parent / 'nya-2026-12-02' / 'spara-konturer.py'   # återanvänd kontur()
ns = {'__file__': str(gammal)}
exec(gammal.read_text().split('resultat = {}')[0], ns)
kontur = ns['kontur']



def form(*punkter):
    """Mask ur punkter lästa i bilden, för former som delvis är skymda eller har samma färg som grannen."""
    m = np.zeros((1200, 1200), np.uint8)
    cv2.fillPoly(m, [np.array(punkter, np.int32)], 1)
    return m > 0


def oval(cx, cy, rx, ry):
    m = np.zeros((1200, 1200), np.uint8)
    cv2.ellipse(m, (cx, cy), (rx, ry), 0, 0, 360, 1, -1)
    return m > 0


def prickar(mask, min_yta, max_yta):
    cs, _ = cv2.findContours(mask.astype('uint8'), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
    ut = []
    for c in cs:
        if min_yta <= cv2.contourArea(c) <= max_yta and len(c) >= 5:
            (cx, cy), (b, l), v = cv2.fitEllipse(c)
            ut.append([round(k, 1) for k in (cx, cy, b / 2, l / 2, v)])
    return sorted(ut, key=lambda q: q[0])


resultat = {}
for namn in ('pumpa', 'lok', 'rodbeta', 'blomkal', 'aubergine', 'pizza', 'pannkakor', 'korv', 'spagetti', 'hamburgare'):
    a = cv2.imread(str(HAR / 'original' / (namn + '.png')), cv2.IMREAD_UNCHANGED)
    h, w = a.shape[:2]
    H, S, V = (k.astype(int) for k in cv2.split(cv2.cvtColor(a[:, :, :3], cv2.COLOR_BGR2HSV)))
    sak = (a[:, :, 3] > 128) & (S > 45)
    y, x = np.indices((h, w))
    rod = sak & ((H < 8) | (H > 165)) & (S > 120)
    gron = sak & (H >= 33) & (H < 80)
    if namn == 'pumpa':
        m = {'kropp': sak & (H < 28) & (y > 235), 'stjalk': gron}
    elif namn == 'lok':
        m = {'kropp': sak & (S > 110) & (y < 1082)}
    elif namn == 'rodbeta':
        m = {'rot': sak & (y > 532), 'blad': sak & (y < 535)}
    elif namn == 'blomkal':
        m = {'huvud': sak & (H < 33), 'blad': gron}
    elif namn == 'aubergine':
        m = {'kropp': sak & (H > 110), 'hatt': gron}
    elif namn == 'pizza':
        m = {'bit': sak,
             'kant': form((134, 235), (150, 200), (250, 145), (400, 98), (600, 82), (800, 98), (950, 145), (1050, 200), (1067, 240), (1040, 300), (990, 330), (940, 300), (800, 245), (600, 215), (400, 245), (270, 300), (215, 330), (160, 300)),
             'ost': form((260, 370), (275, 325), (340, 300), (430, 275), (480, 255), (560, 268), (650, 262), (740, 262), (800, 290), (890, 305), (930, 350), (925, 420), (885, 500), (880, 580), (840, 640), (780, 710), (755, 830), (700, 890), (650, 960), (620, 1020), (590, 1025), (555, 970), (510, 910), (450, 860), (425, 780), (420, 690), (380, 630), (310, 590), (310, 500), (265, 430)),
             'tomat1': oval(430, 427, 98, 98), 'tomat2': oval(725, 530, 98, 98), 'tomat3': oval(568, 773, 96, 96)}
        n, etikett, matt, _ = cv2.connectedComponentsWithStats(cv2.morphologyEx(gron.astype('uint8'), cv2.MORPH_OPEN, np.ones((9, 9), np.uint8)))
        for i, k in enumerate(sorted((k for k in range(1, n) if matt[k, 4] > 1500), key=lambda k: matt[k, 1])):
            m[f'blad{i + 1}'] = etikett == k
    elif namn == 'pannkakor':
        hog = (sak & (H < 35) & (y > 385)) | oval(600, 388, 388, 120)
        m = {'hog': hog, 'tallrik': oval(600, 770, 530, 160) | oval(600, 900, 350, 76), 'sylt': rod & (y < 575)}
    elif namn == 'korv':
        m = {'fram': cv2.morphologyEx((sak & (H >= 9) & (y > 535)).astype('uint8'), cv2.MORPH_OPEN, np.ones((61, 61), np.uint8)) > 0,
             'bak': form((170, 440), (200, 400), (270, 384), (330, 388), (450, 405), (560, 415), (650, 412), (800, 400), (900, 384), (980, 392), (1022, 432), (850, 468), (650, 487), (500, 487), (300, 470)),
             'korv': form((64, 510), (70, 460), (105, 433), (160, 437), (300, 470), (500, 487), (650, 487), (850, 468), (1000, 440), (1070, 432), (1120, 450), (1138, 500), (1130, 560), (1100, 600), (1065, 603), (1040, 560), (980, 543), (800, 562), (650, 585), (520, 585), (350, 560), (220, 545), (165, 560), (130, 600), (95, 590), (72, 555))}
    elif namn == 'spagetti':
        m = {'skal': oval(600, 480, 530, 108) | form((70, 480), (75, 600), (110, 700), (170, 800), (260, 880), (345, 920), (350, 970), (450, 1005), (600, 1017), (750, 1005), (850, 970), (860, 920), (950, 870), (1040, 780), (1095, 680), (1125, 580), (1130, 480)),
             'inne': oval(600, 478, 492, 98), 'pasta': (sak & (H >= 16) & (H < 33)) | oval(600, 385, 330, 120), 'sas': rod}
    else:
        m = {'under': sak & form((100, 840), (145, 845), (200, 875), (300, 895), (600, 905), (900, 890), (1020, 865), (1060, 840), (1100, 840), (1100, 1200), (100, 1200)), 'kott': sak & (V < 165) & (y > 740) & (y < 990), 'ost': sak & (H >= 15) & (H < 33) & (S > 130) & (V > 170) & (y > 655) & (y < 885),
             'tomat': rod & (y > 560) & (y < 740), 'sallad': gron, 'over': sak & (H < 28) & (y < 585)}
    hel = kontur(sak)
    extra = {}
    if namn == 'hamburgare':
        extra['fron'] = prickar((a[:, :, 3] > 128) & (S < 125) & (V > 215) & (y > 130) & (y < 400), 200, 2500)
    resultat[namn] = {'w': w, 'h': h, 'bbox': hel['bbox'], 'siluett': hel['d'], 'delar': {i: kontur(k) for i, k in m.items()},
                      'fil': f'produktion/youtube/shorts/gissa/frukt-och-gronsaker/bilder/mat-d/original/{namn}.png', **extra}

(HAR / 'konturer.js').write_text('// Mätt med spara-konturer.py. Originalbilderna är oförändrade.\nexport default ' + json.dumps(resultat, ensure_ascii=False, indent=1) + ';\n')
for n, r in resultat.items():
    print(n, {d: r['delar'][d]['bbox'] for d in r['delar']})
