#!/usr/bin/env python3
"""Frilägger bilderna (vit botten -> alfa): buskarna och de sex löven ur ElevenLabs, dungen och gräset ur Google Flow. python3 bilder/frilagg.py
Bara vitt som hänger ihop med bildens kant blir genomskinligt. Klipps till innehållet, buskar.json får mått för film.js."""
import cv2, numpy as np, json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def fri(namn, fil=None, skala=1.5):
    a = cv2.imread(f'original/{fil or namn + ".png"}').astype(np.float32); a = cv2.resize(a, None, fx=skala, fy=skala, interpolation=cv2.INTER_CUBIC).clip(0, 255)
    vit = (a.min(2) > 226).astype(np.uint8); n, lab = cv2.connectedComponents(vit); kant = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1]); kant.discard(0)
    ute = np.isin(lab, list(kant)).astype(np.uint8)
    if namn in ('gras', 'dunge'):   # vita gluggar inne i gräset ska också bort
        n2, l2, st, _ = cv2.connectedComponentsWithStats(vit); ute |= np.isin(l2, [i for i in range(1, n2) if st[i][4] > 60]).astype(np.uint8)
    inne = cv2.erode(1 - ute, np.ones((3, 3), np.uint8)); al = cv2.GaussianBlur(inne.astype(np.float32), (0, 0), 1.1)
    # ta bort vitt som blandats in i kanten: färgen i kantbandet hämtas inifrån
    karna = cv2.erode(inne, np.ones((7, 7), np.uint8)); vikt = cv2.GaussianBlur(karna.astype(np.float32), (0, 0), 5) + 1e-4
    inifran = cv2.GaussianBlur(a * karna[..., None], (0, 0), 5) / vikt[..., None]; band = ((inne == 1) & (karna == 0) & (a.min(2) > 150)) | (inne == 0)
    a[band] = inifran[band] * 0.82
    return np.dstack([a.clip(0, 255), al * 255]).astype(np.uint8)
def klipp(b, m=6): ys, xs = np.nonzero(b[..., 3] > 40); return b[max(0, ys.min() - m):ys.max() + m, max(0, xs.min() - m):xs.max() + m]
ut = {}
for n in ['busk1', 'busk2', 'busk3']:
    b = klipp(fri(n)); cv2.imwrite(f'{n}.png', b); ut[n] = [b.shape[1], b.shape[0]]
b = fri('lov'); n, lab, st, c = cv2.connectedComponentsWithStats((b[..., 3] > 40).astype(np.uint8)); L = sorted([i for i in range(1, n) if st[i][4] > 5000], key=lambda i: (round(c[i][1] / 300), c[i][0]))
for j, i in enumerate(L):
    k = b.copy(); k[lab != i] = 0; k = klipp(k); cv2.imwrite(f'lov{j+1}.png', k); ut[f'lov{j+1}'] = [k.shape[1], k.shape[0]]
a = cv2.imread('original/inne.png'); cv2.imwrite('inne.jpg', cv2.resize(a, (1920, 1072), interpolation=cv2.INTER_CUBIC), [cv2.IMWRITE_JPEG_QUALITY, 92])
# platsen, omgång 3 (Sanna 24/12: "use google flow", "match dinoland 1"): två bilder ur Google Flow med Dinoland 1:s palm som stilreferens.
# Dungen: tre palmer, ormbunkar och en kottepalm i EN bild, så att gömpalmen inte står ensam. Den olivgröna marken under tonas bort, ängen tar vid.
b = klipp(fri('dunge', 'dunge.jpg', 1)); f = b[..., :3].astype(np.float32); B, G, R = f[..., 0], f[..., 1], f[..., 2]; H = b.shape[0]
mark = ((R > 0.85 * G) & (R < 1.04 * G)).astype(np.float32); rad = np.linspace(0, 1, H)[:, None]; mark *= rad > 0.78
mark = cv2.GaussianBlur(cv2.dilate(mark, np.ones((5, 5), np.uint8)), (0, 0), 2.5)
b[..., 3] = (b[..., 3] * (1 - np.clip(1.6 * mark, 0, 1) * np.clip((rad - 0.8) / 0.05, 0, 1))).astype(np.uint8); b = klipp(b, 2)
cv2.imwrite('dunge.webp', b, [cv2.IMWRITE_WEBP_QUALITY, 92]); ut['dunge'] = [b.shape[1], b.shape[0]]
# Det höga gräset: Flow-tuvan fyra gånger i ett band (varannan spegelvänd, lite olika stora), samma mått i scenen som det gamla bandet
t = klipp(fri('gras', 'gras-tuva.jpg', 1), 2); th, tw = t.shape[:2]; W = int(3.68 * th); band = np.zeros((th, W, 4), np.float32)
for cx, k, sp in [(0.2, 0.86, 0), (0.61, 0.92, 1), (0.4, 1.0, 1), (0.795, 0.95, 0)]:   # hela tuvor innanför kanten, annars blir bandets ände ett rakt snitt
    u = cv2.resize(t[:, ::-1] if sp else t, None, fx=k, fy=k, interpolation=cv2.INTER_AREA).astype(np.float32); h, w = u.shape[:2]; x0 = int(cx * W - w / 2); a0, a1 = max(0, x0), min(W, x0 + w)
    u = u[:, a0 - x0:a1 - x0]; al = u[..., 3:] / 255; d = band[th - h:, a0:a1]; d[..., :3] = u[..., :3] * al + d[..., :3] * (1 - al); d[..., 3:] = 255 * (al + d[..., 3:] / 255 * (1 - al))
cv2.imwrite('gras.png', band.astype(np.uint8)); ut['gras'] = [W, th]
json.dump(ut, open('matt.json', 'w')); print(ut)
