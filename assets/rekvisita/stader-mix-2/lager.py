#!/usr/bin/env python3
"""Lagren till Städer 2:s teckningar (2026-12-30): cut/<sak>.png -> produktion/youtube/shorts/gissa/stader/bilder/.
Brödrosten: bas (utan bröd och spak), bröd (förlängt nedåt, så att det kan hoppa upp) och spak.
Speldosan: bas (utan vev), den öppna dosan utan vev och veven för sig. Såpbubblorna: bas (utan bubbla) och bubblan.
Konturerna (<sak>.json) görs med verktyg/kontur.py.   python3 lager.py
"""
import subprocess
from pathlib import Path
import cv2, numpy as np
HAR = Path(__file__).resolve().parent; ROT = HAR.parents[2]
UT = ROT / 'produktion/youtube/shorts/gissa/stader/bilder'
las = lambda n: cv2.imread(str(HAR / 'cut' / f'{n}.png'), cv2.IMREAD_UNCHANGED)
skriv = lambda n, a: cv2.imwrite(str(UT / f'{n}.png'), a)
def utan_kant(a):
    """Den inbakade vita kanten bort ur ett lager: gissa.js lägger husets kant runt hela saken, också runt det som rör sig."""
    from scipy import ndimage as nd
    farg = (a[..., 3] > 128) & ((a[..., :3].min(-1) < 236) | (np.ptp(a[..., :3], axis=-1) > 14))
    farg = nd.binary_fill_holes(nd.binary_closing(farg, iterations=3)); farg = nd.binary_opening(farg, iterations=2)
    ut = a.copy(); ut[..., 3] = np.minimum(a[..., 3], (cv2.GaussianBlur(farg.astype(np.float32), (0, 0), 1.2) * 255).astype(np.uint8)); return ut
def mask(form, pkt):
    m = np.zeros(form[:2], np.uint8); cv2.fillPoly(m, [np.array(pkt, np.int32)], 255); return m > 0

# Brödrosten: allt brödfärgat ovanför lådans överkant är bröd
a = las('brodrost'); h, w = a.shape[:2]; b, g, r_ = [a[..., i].astype(int) for i in range(3)]
KANT = [(150, 300), (200, 286), (350, 271), (600, 267), (900, 271), (1000, 296), (1020, 310)]
ovan = mask(a.shape, [(150, -10), (1020, -10)] + KANT[::-1])
brun = (r_ > 150) & (r_ - b > 60) & (g < 200) & (a[..., 3] > 200); brun[330:] = False
ovan |= cv2.dilate(brun.astype(np.uint8), np.ones((7, 7), np.uint8)) > 0
brodyta = cv2.dilate(brun.astype(np.uint8), np.ones((7, 7), np.uint8)) > 0
brod = np.zeros((h + 200, w, 4), np.uint8); brod[:h][brodyta] = a[brodyta]
for x in range(150, 1021):                      # varje brödkolumn dras ut 200 px nedåt från sin nedersta brödpunkt
    ys = np.flatnonzero(brun[:, x])
    if len(ys) > 40: y = ys[-1] - 6; brod[y:y + 200, x] = brod[y - 1, x]
skriv('brodrost-brod', utan_kant(brod))
spak = np.zeros_like(a); r = np.s_[440:600, 1086:]; spak[r] = a[r]; skriv('brodrost-spak', utan_kant(spak))
bas = a.copy(); bas[ovan] = 0; bas[440:600, 1076:] = 0; skriv('brodrost-bas', bas)

# Tekannan: locket med knoppen är allt ovanför lockets nederkant
a = las('tekanna'); xs = np.arange(a.shape[1]); kant = np.interp(xs, [385, 402, 470, 560, 655, 750, 840, 912, 925], [250, 270, 300, 318, 326, 318, 300, 270, 250])
yy, xx = np.mgrid[0:a.shape[0], 0:a.shape[1]]; lock = np.zeros_like(a); m = (xx > 385) & (xx < 925) & (yy < kant[xx]); lock[m] = a[m]; skriv('tekanna-lock', utan_kant(lock))

# Speldosan: vevens axel sitter kvar i dosan, armen med knoppen är ett eget lager som snurrar. Till höger om dosans
# färgade kant tas allt bort ur basen utom axeln (också den inbakade vita kanten, motorn lägger sin egen).
def vevdelar(n, y0, y1, xmax, ax, ay):
    from scipy import ndimage as nd
    a = las(n); b, g, r_ = [a[..., i].astype(int) for i in range(3)]; h, w = a.shape[:2]; yy, xx = np.mgrid[0:h, 0:w]
    gul = (r_ > 170) & (g > 135) & (b < 150) & (r_ - b > 60); rod = (r_ > 150) & (g < 95) & (b < 95) & (xx > xmax + 60)
    omr = (yy >= y0) & (yy < y1) & (xx > xmax - 110)
    vev = nd.binary_fill_holes(cv2.dilate(((gul | rod) & omr).astype(np.uint8), np.ones((5, 5), np.uint8)) > 0)
    axel = vev & (xx < ax) & (yy < ay); arm = vev & ~axel; lab, _ = nd.label(arm); arm = lab == np.bincount(lab[arm]).argmax()   # bara den största biten
    rosa = (a[..., 3] > 200) & (g < 140) & (r_ > 120) & (b > 75) & ~vev & (xx < xmax + 14)
    kant = np.where(rosa.any(1), w - 1 - rosa[:, ::-1].argmax(1), 0)          # dosans färgade högerkant, rad för rad
    bort = (omr & (xx > kant[:, None] + 1) & ~axel) | (omr & (cv2.dilate(arm.astype(np.uint8), np.ones((9, 9), np.uint8)) > 0) & ~rosa & ~axel)
    bas = a.copy(); bas[bort] = 0; lager = np.zeros_like(a); lager[arm] = a[arm]; lager[..., 3][arm] = 255
    return bas, lager
bas, vev = vevdelar('speldosa', 380, 720, 1046, 1050, 514); skriv('speldosa-bas', bas); skriv('speldosa-vev', vev)
bas, _ = vevdelar('speldosa-oppen', 440, 800, 1000, 996, 570); skriv('speldosa-oppen-bas', utan_kant(bas))

# Såpbubblorna: bubblan är cirkeln uppe till vänster och ligger över ringens vänstra del. Ringen och bubblan är runda,
# så det som döljs speglas från andra sidan: ringens vänstra del från den högra (basen), bubblans högra kant från den vänstra.
def cirkel(px, py):                             # minsta kvadrat-cirkel genom punkterna
    A = np.c_[2 * px, 2 * py, np.ones(len(px))]; c = np.linalg.lstsq(A, px ** 2 + py ** 2, rcond=None)[0]
    return c[0], c[1], np.sqrt(c[2] + c[0] ** 2 + c[1] ** 2)
def spegla(a, cx):                              # bilden speglad kring den lodräta linjen x = cx
    w = a.shape[1]; x = np.clip(np.round(2 * cx - np.arange(w)).astype(int), 0, w - 1); return a[:, x]
a = las('sapbubblor'); h, w = a.shape[:2]; yy, xx = np.mgrid[0:h, 0:w]
b, g, r_ = [a[..., i].astype(int) for i in range(3)]; tat = a[..., 3] > 128
kant = cv2.morphologyEx(tat.astype(np.uint8), cv2.MORPH_GRADIENT, np.ones((3, 3), np.uint8)) > 0
m = kant & (xx < 300) & (yy < 560); CX, CY, RK = cirkel(xx[m].astype(float), yy[m].astype(float)); RB = RK - 27   # RK med vit kant, RB färgens kant
d = np.hypot(xx - CX, yy - CY)
fri = (r_ - g > 60) & tat & (d > RK + 12) & (yy < 520) & (xx > 430)       # ringens rosa utan bubbla
ringkant = cv2.morphologyEx(fri.astype(np.uint8), cv2.MORPH_GRADIENT, np.ones((3, 3), np.uint8)) > 0
inre = ringkant & (np.hypot(xx - 588, yy - 370) < 105) & (xx > 640); yttre = ringkant & (np.hypot(xx - 588, yy - 370) > 105) & (xx > 640) & (yy < 440)
RX, RY, RI = cirkel(xx[inre].astype(float), yy[inre].astype(float)); _, _, RU = cirkel(xx[yttre].astype(float), yy[yttre].astype(float))
dr = np.hypot(xx - RX, yy - RY); print('bubbla', round(CX), round(CY), round(RB), 'ring', round(RX), round(RY), round(RI), round(RU))
VIT = 26                                        # den vita kantens bredd
ringzon = (dr > RI - VIT) & (dr < RU + VIT) & (yy < RY + 95)   # ringen med vit kant; nedanför tar pinnen vid
dold = ringzon & (d < RK + 10)                  # det av ringen som bubblan ligger över
bas = a.copy(); sp = spegla(a, RX); bas[dold] = sp[dold]
bas[(d < RK + 6) & ~ringzon & ~((r_ - g > 60) & (d > RB + 2))] = 0   # resten av bubblan bort, pinnen får vara
bas[dr < RI - VIT - 2] = 0                      # ringens hål är tomt
skriv('sapbubblor-bas', bas)
bub = a.copy(); sp = spegla(a, CX); zon = cv2.dilate((((dr > RI - VIT - 4) & (dr < RU + VIT + 4)) | ((r_ - g > 40) & (xx > 430))).astype(np.uint8), np.ones((13, 13), np.uint8)) > 0
bub[zon] = sp[zon]; bub[(d < RK - 1) & (bub[..., 3] < 255)] = 255; bub[d >= RK] = 0; skriv('sapbubblor-bubbla', utan_kant(bub))

for n in ['brodrost', 'kylskap', 'tekanna', 'speldosa', 'sapbubblor']:
    subprocess.run(['python3', str(ROT / 'verktyg/kontur.py'), str(HAR / 'cut' / f'{n}.png'), str(UT / f'{n}.json'), '--krymp', '15'], check=True)
