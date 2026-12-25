#!/usr/bin/env python3
"""Grästuvan (kritans teckning): god-natt-dinon/bilder/grashog.png med en mörkgrön kritkontur, så att den syns mot gräset, och strecken till kritan (teckning.json). python3 bilder/tuva.py"""
import cv2, numpy as np, json, os, re, subprocess, sys
os.chdir(os.path.dirname(os.path.abspath(__file__)))
a = cv2.copyMakeBorder(cv2.imread('../../god-natt-dinon/bilder/grashog.png', -1), 12, 12, 12, 12, cv2.BORDER_CONSTANT, value=(0, 0, 0, 0)); al = a[..., 3].astype(np.float32) / 255
rng = np.random.default_rng(3); n = cv2.GaussianBlur(rng.random(al.shape).astype(np.float32), (0, 0), 1.2); n = (n - n.mean()) / n.std(); K = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (r, r))
form = cv2.morphologyEx(cv2.morphologyEx((al > .4).astype(np.uint8), cv2.MORPH_CLOSE, K(15)), cv2.MORPH_OPEN, K(9))
d = cv2.distanceTransform(1 - form, cv2.DIST_L2, 5); inn = cv2.distanceTransform(form, cv2.DIST_L2, 5); ut_ = np.clip(7.5 + .8 * n - d, 0, 1)
ring = np.maximum(ut_ * np.clip(4 - inn, 0, 1), ut_ * (form == 0)) * np.where(n > 1.5, .55, 1)
bas = np.where((al < .4)[..., None] & (form == 1)[..., None], np.array([70, 150, 140.]), a[..., :3].astype(np.float32)); bas = np.clip(bas * np.array([.92, 1.03, 1.08]), 0, 255)
ut = bas * (1 - ring[..., None]) + np.array([38, 88, 72.]) * ring[..., None]; A = cv2.GaussianBlur(np.clip(np.maximum(np.maximum(al, form) * form, ring), 0, 1).astype(np.float32), (0, 0), .7)
cv2.imwrite('tuva.png', np.dstack([ut, A * 255]).astype(np.uint8)); h, w = a.shape[:2]
subprocess.run([sys.executable, '../../../../verktyg/kontur.py', 'tuva.png', 'tuva-kontur.json', '--krymp', '5', '--rund', '14', '--slat', '9', '--steg', '22', '--mitt'], check=True); J = json.load(open('tuva-kontur.json'))
DET = ['M520 212 C532 248 552 282 582 298', 'M382 280 C408 318 424 350 434 384', 'M1002 154 C985 215 950 262 906 296', 'M738 150 C722 200 735 270 762 340', 'M526 460 C590 470 650 490 700 524', 'M905 300 C860 330 820 360 794 400']   # sex strån, mätta i grashog.png
json.dump({'tuva': {'d': J['d'], 'start': J['start'], 'mitt': J['mitt'], 'bild': [w, h], 'detaljer': [re.sub(r'\d+', lambda m: str(int(m[0]) + 12), x) for x in DET]}}, open('teckning.json', 'w'), indent=1); print(w, h)
