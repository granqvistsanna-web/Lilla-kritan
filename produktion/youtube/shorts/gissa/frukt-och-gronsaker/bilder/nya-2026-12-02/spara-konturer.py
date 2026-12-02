#!/usr/bin/env python3
"""Mät de fyra bildernas färgkonturer. Läser PNG utan att ändra bildpixlarna."""
from pathlib import Path
import json
import cv2
import numpy as np

HAR = Path(__file__).resolve().parent


def kontur(mask, steg=30):
    m = cv2.morphologyEx(mask.astype('uint8'), cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8))
    m = (cv2.GaussianBlur(m * 255, (0, 0), 2) > 127).astype('uint8')
    cs, _ = cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)
    c = max(cs, key=cv2.contourArea)[:, 0, :].astype(float)
    if cv2.contourArea(c.astype('float32'), oriented=True) < 0:
        c = c[::-1]
    langder = np.r_[0, np.cumsum(np.linalg.norm(np.diff(np.r_[c, c[:1]], axis=0), axis=1))]
    u = np.linspace(0, langder[-1], max(24, round(langder[-1] / steg)), endpoint=False)
    p = np.stack([np.interp(u, langder, np.r_[c[:, i], c[:1, i]]) for i in (0, 1)], axis=1)
    p = np.roll(p, -np.argmin(p[:, 1]), axis=0)
    fmt = lambda q: ' '.join(f'{v:.1f}' for v in q)
    d = 'M' + fmt(p[0])
    for i, a in enumerate(p):
        b, fore, efter = p[(i + 1) % len(p)], p[(i - 1) % len(p)], p[(i + 2) % len(p)]
        d += ' C' + fmt(a + (b - fore) / 6) + ' ' + fmt(b - (efter - a) / 6) + ' ' + fmt(b)
    x, y, w, h = cv2.boundingRect(c.astype('int32'))
    return {'d': d + ' Z', 'bbox': [x, y, x + w, y + h]}


resultat = {}
for namn in ('hallon', 'kiwi', 'morot', 'gurka'):
    a = cv2.imread(str(HAR / 'original' / (namn + '.png')), cv2.IMREAD_UNCHANGED)
    h, w = a.shape[:2]
    H, S, V = cv2.split(cv2.cvtColor(a[:, :, :3], cv2.COLOR_BGR2HSV))
    giltig = (a[:, :, 3] > 128) & (S > 75)
    y, x = np.indices((h, w))
    if namn == 'hallon':
        masker = {'kropp': giltig & ((H < 15) | (H > 165))}
    elif namn == 'kiwi':
        masker = {
            'skal': giltig,
            'fruktkott': giltig & (H >= 28) & (H < 85),
            'mitt': (a[:, :, 3] > 128) & (S < 115) & (V > 185) & (x > 430) & (x < 770) & (y > 340) & (y < 870),
        }
    elif namn == 'morot':
        masker = {'kropp': giltig & (H < 28), 'blast': giltig & (H >= 32) & (H < 100)}
    else:
        masker = {'kropp': giltig & (y > 106)}
    delar = {id: kontur(mask) for id, mask in masker.items()}
    hel = kontur(giltig)
    resultat[namn] = {
        'w': w, 'h': h, 'bbox': hel['bbox'], 'siluett': hel['d'], 'delar': delar,
        'fil': f'produktion/youtube/shorts/gissa/frukt-och-gronsaker/bilder/nya-2026-12-02/original/{namn}.png',
    }
    if namn == 'kiwi':
        # Mät fröna i bilden, i stället för att gissa var detaljstrecken ska ligga.
        mask = ((a[:, :, 3] > 128) & (V < 95) & (x > 250) & (x < 950) & (y > 240) & (y < 990)).astype('uint8')
        cs, _ = cv2.findContours(mask, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
        resultat[namn]['fron'] = []
        for c in cs:
            if cv2.contourArea(c) < 150 or len(c) < 5:
                continue
            (cx, cy), (ew, eh), vinkel = cv2.fitEllipse(c)
            resultat[namn]['fron'].append([round(v, 1) for v in (cx, cy, ew / 2, eh / 2, vinkel)])
        resultat[namn]['fron'].sort(key=lambda p: np.arctan2(p[1] - 625, p[0] - 610))

(HAR / 'konturer.js').write_text('// Mätt med spara-konturer.py. Originalbilderna är oförändrade.\nexport default ' + json.dumps(resultat, ensure_ascii=False, indent=2) + ';\n')
print('Sparade hallon, kiwi, morot och gurka; kiwi:', len(resultat['kiwi']['fron']), 'frön.')
