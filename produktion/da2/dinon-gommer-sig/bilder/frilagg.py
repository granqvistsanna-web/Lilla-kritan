#!/usr/bin/env python3
"""Frilägger ElevenLabs-bilderna (vit botten -> alfa): buskarna, gräset och de sex löven. python3 bilder/frilagg.py
Bara vitt som hänger ihop med bildens kant blir genomskinligt. Klipps till innehållet, buskar.json får mått för film.js."""
import cv2, numpy as np, json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def fri(namn):
    a = cv2.imread(f'original/{namn}.png').astype(np.float32); a = cv2.resize(a, None, fx=1.5, fy=1.5, interpolation=cv2.INTER_CUBIC).clip(0, 255)
    vit = (a.min(2) > 226).astype(np.uint8); n, lab = cv2.connectedComponents(vit); kant = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1]); kant.discard(0)
    ute = np.isin(lab, list(kant)).astype(np.uint8)
    if namn == 'gras':   # vita gluggar inne i gräset ska också bort
        n2, l2, st, _ = cv2.connectedComponentsWithStats(vit); ute |= np.isin(l2, [i for i in range(1, n2) if st[i][4] > 60]).astype(np.uint8)
    inne = cv2.erode(1 - ute, np.ones((3, 3), np.uint8)); al = cv2.GaussianBlur(inne.astype(np.float32), (0, 0), 1.1)
    # ta bort vitt som blandats in i kanten: färgen i kantbandet hämtas inifrån
    karna = cv2.erode(inne, np.ones((7, 7), np.uint8)); vikt = cv2.GaussianBlur(karna.astype(np.float32), (0, 0), 5) + 1e-4
    inifran = cv2.GaussianBlur(a * karna[..., None], (0, 0), 5) / vikt[..., None]; band = ((inne == 1) & (karna == 0) & (a.min(2) > 150)) | (inne == 0)
    a[band] = inifran[band] * 0.82
    return np.dstack([a.clip(0, 255), al * 255]).astype(np.uint8)
def klipp(b, m=6): ys, xs = np.nonzero(b[..., 3] > 40); return b[max(0, ys.min() - m):ys.max() + m, max(0, xs.min() - m):xs.max() + m]
ut = {}
for n in ['busk1', 'busk2', 'busk3', 'gras']:
    b = klipp(fri(n)); cv2.imwrite(f'{n}.png', b); ut[n] = [b.shape[1], b.shape[0]]
b = fri('lov'); n, lab, st, c = cv2.connectedComponentsWithStats((b[..., 3] > 40).astype(np.uint8)); L = sorted([i for i in range(1, n) if st[i][4] > 5000], key=lambda i: (round(c[i][1] / 300), c[i][0]))
for j, i in enumerate(L):
    k = b.copy(); k[lab != i] = 0; k = klipp(k); cv2.imwrite(f'lov{j+1}.png', k); ut[f'lov{j+1}'] = [k.shape[1], k.shape[0]]
a = cv2.imread('original/inne.png'); cv2.imwrite('inne.jpg', cv2.resize(a, (1920, 1072), interpolation=cv2.INTER_CUBIC), [cv2.IMWRITE_JPEG_QUALITY, 92])
json.dump(ut, open('matt.json', 'w')); print(ut)
