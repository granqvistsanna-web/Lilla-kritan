#!/usr/bin/env python3
"""Frilägger Flow-bilderna (vit botten -> alfa): de tre svamparna ur en bild och Utsiktsstenen. python3 bilder/frilagg.py
fri() är avsnitt 3:s (dinon-gommer-sig/bilder/frilagg.py): bara vitt som hänger ihop med bildens kant blir genomskinligt. matt.json får måtten i bildpunkter."""
import cv2, numpy as np, json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def fri(fil, skala=1.5):
    a = cv2.imread(f'original/{fil}').astype(np.float32); a = cv2.resize(a, None, fx=skala, fy=skala, interpolation=cv2.INTER_CUBIC).clip(0, 255)
    vit = (a.min(2) > 226).astype(np.uint8); n, lab = cv2.connectedComponents(vit); kant = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1]); kant.discard(0)
    inne = cv2.erode(1 - np.isin(lab, list(kant)).astype(np.uint8), np.ones((3, 3), np.uint8)); al = cv2.GaussianBlur(inne.astype(np.float32), (0, 0), 1.1)
    karna = cv2.erode(inne, np.ones((7, 7), np.uint8)); vikt = cv2.GaussianBlur(karna.astype(np.float32), (0, 0), 5) + 1e-4   # vitt som blandats in i kanten: färgen hämtas inifrån
    inifran = cv2.GaussianBlur(a * karna[..., None], (0, 0), 5) / vikt[..., None]; band = ((inne == 1) & (karna == 0) & (a.min(2) > 150)) | (inne == 0)
    a[band] = inifran[band] * 0.82
    return np.dstack([a.clip(0, 255), al * 255]).astype(np.uint8)
def klipp(b, m=6): ys, xs = np.nonzero(b[..., 3] > 40); return b[max(0, ys.min() - m):ys.max() + m, max(0, xs.min() - m):xs.max() + m]
ut = {}
b = fri('svampar.jpg'); n, lab, st, c = cv2.connectedComponentsWithStats((b[..., 3] > 40).astype(np.uint8))
stora = sorted([i for i in range(1, n) if st[i][4] > 20000], key=lambda i: c[i][0]); assert len(stora) == 3, len(stora)
for j, i in enumerate(stora):
    k = b.copy(); k[lab != i] = 0; k = klipp(k); cv2.imwrite(f'svamp{j+1}.png', k); ut[f'svamp{j+1}'] = [k.shape[1], k.shape[0]]
k = klipp(fri('sten.jpg')); cv2.imwrite('sten.png', k); ut['sten'] = [k.shape[1], k.shape[0]]
json.dump(ut, open('matt.json', 'w')); print(ut)
