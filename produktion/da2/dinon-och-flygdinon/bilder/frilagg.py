#!/usr/bin/env python3
"""Frilägger Flow-bilderna (vit botten -> alfa): de tre svamparna ur en bild och Utsiktsstenen. python3 bilder/frilagg.py
fri() är avsnitt 3:s (dinon-gommer-sig/bilder/frilagg.py): bara vitt som hänger ihop med bildens kant blir genomskinligt. matt.json får måtten i bildpunkter."""
import cv2, numpy as np, json, os
os.chdir(os.path.dirname(os.path.abspath(__file__)))
def fri(fil, skala=1.5, hal=0):   # hal: vita hål större än så många bildpunkter tas också bort (mellan palmbladen), inte bara vitt som når bildens kant
    a = cv2.imread(f'original/{fil}').astype(np.float32); a = cv2.resize(a, None, fx=skala, fy=skala, interpolation=cv2.INTER_CUBIC).clip(0, 255)
    vit = (a.min(2) > 226).astype(np.uint8); n, lab, st, _ = cv2.connectedComponentsWithStats(vit); kant = set(lab[0]) | set(lab[-1]) | set(lab[:, 0]) | set(lab[:, -1]) | ({i for i in range(1, n) if st[i][4] > hal} if hal else set()); kant.discard(0)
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
# ---- manus 2 (boet): de tre äggen, sandkullen med boet och boets främre kant som eget kort (äggen ligger mellan kullen och den) ----
b = fri('agg.jpg', 1.0); n, lab, st, c = cv2.connectedComponentsWithStats((b[..., 3] > 40).astype(np.uint8))
stora = sorted([i for i in range(1, n) if st[i][4] > 20000], key=lambda i: c[i][0]); assert len(stora) == 3, len(stora)
for j, i in enumerate(stora):
    k = b.copy(); k[lab != i] = 0; k = klipp(k); cv2.imwrite(f'agg{j+1}.png', k); ut[f'agg{j+1}'] = [k.shape[1], k.shape[0]]
b = fri('kulle-bo.jpg', 1.0); ys, xs = np.nonzero(b[..., 3] > 40); x0, y0, x1, y1 = xs.min() - 6, ys.min() - 6, xs.max() + 6, ys.max() + 6; k = b[y0:y1, x0:x1]
cv2.imwrite('kulle.png', k); ut['kulle'] = ut['bo-fram'] = [k.shape[1], k.shape[0]]
# boets öppning i originalets bildpunkter (mätt i ett rutnät 24/12): främre läppens överkant är nedre bågen av en ellips
CX, CY, RX, RY, BOTTEN, VANSTER, HOGER = 1700, 398, 445, 78, 705, 1262, 2142
yy, xx = np.mgrid[y0:y1, x0:x1]; lapp = CY + RY * np.sqrt(np.clip(1 - ((xx - CX) / RX) ** 2, 0, 1))
fram = ((xx > VANSTER) & (xx < HOGER) & (yy > lapp) & (yy < BOTTEN)).astype(np.float32); f = k.copy(); f[..., 3] = (f[..., 3] * cv2.GaussianBlur(fram, (0, 0), 2)).astype(np.uint8); cv2.imwrite('bo-fram.png', f)
# backens form i meter: kullens topp (sanden bredvid boet, y 575 i originalet) är 0,85 m över kortets fot. z räknas från kortets mitt, y från foten
TOPP_Y, FOT_Y, TOPP_M = 575, y1 - 6, 0.85; M = TOPP_M / (FOT_Y - TOPP_Y); mz = lambda x: round((x - (x0 + x1) / 2) * M, 3); my = lambda y: round((FOT_Y - y) * M, 3)
al = b[..., 3] > 128; prof = [[mz(x), my(int(np.argmax(al[:, x])))] for x in range(x0 + 8, 1070, 24) if al[:, x].any()] + [[mz(1150), my(590)], [mz(1235), my(TOPP_Y)]]
json.dump({'m_per_px': M, 'hojd': round((y1 - y0) * M, 3), 'profil': prof, 'bo': {'z': mz(CX), 'rx': round(RX * M, 3), 'golv': my(CY + RY - 8), 'kant': my(CY), 'vagg_z': mz(VANSTER), 'hoger_z': mz(HOGER)}}, open('kulle.json', 'w')); print(json.load(open('kulle.json')))
# sandåsen med kottepalmer långt bak (Flow, 21:9): fond bakom kullen
k = klipp(fri('sandfond.jpg', 1.0, hal=12)); cv2.imwrite('sandfond.png', k); ut['sandfond'] = [k.shape[1], k.shape[0]]
json.dump(ut, open('matt.json', 'w')); print(ut)
