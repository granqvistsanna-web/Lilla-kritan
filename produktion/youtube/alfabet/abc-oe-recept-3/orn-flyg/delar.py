#!/usr/bin/env python3
"""Örnens flygdelar ur rekvisita/orn-abc (vingen med hel kant, kroppen utan ben, benen) och ön utan grästuva ur rekvisita/o-abc.
Originalen i rekvisita rörs inte. Kör från repots rot. QA 2026-12-23."""
import cv2, numpy as np
R, UT = 'assets/rekvisita/', 'produktion/youtube/alfabet/abc-oe-recept-3/orn-flyg/'
las = lambda f: cv2.imread(R + f, -1).astype(np.float32)
def kant(a, r):   # vit kant runt en form
    k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1)); return cv2.GaussianBlur(cv2.dilate(a, k), (0, 0), 1.2)
def over(fram, bak):
    a, b = fram[..., 3:] / 255, bak[..., 3:] / 255; ut = a + b * (1 - a)
    return np.dstack([(fram[..., :3] * a + bak[..., :3] * b * (1 - a)) / np.maximum(ut, 1e-4), ut * 255])
def vit(a): return np.dstack([np.full(a.shape + (3,), 255, np.float32), a])
def bez(d):   # [start, (c1, c2, p) …]
    p, ut = np.array(d[0], float), []
    for c in d[1:]:
        q = [np.array(x, float) for x in c]; t = np.linspace(0, 1, 40)[:, None]
        ut.append((1 - t) ** 3 * p + 3 * (1 - t) ** 2 * t * q[0] + 3 * (1 - t) * t * t * q[1] + t ** 3 * q[2]); p = q[2]
    return np.concatenate(ut)

# vingen: bara fjädrarna (kroppsbiten under dem bort), med samma mörka kant hela vägen runt
v = las('orn-abc/cut/orn-abc-vinge.png')
P = bez([(364, 470), ((364, 400), (410, 350), (490, 348)), ((520, 348), (545, 354), (556, 364)), ((640, 440), (730, 545), (806, 630)), ((816, 648), (800, 656), (786, 655)),
  ((770, 653), (758, 648), (749, 643)), ((750, 668), (738, 686), (712, 688)), ((680, 688), (640, 676), (603, 655)), ((600, 673), (588, 682), (560, 682)), ((500, 680), (420, 618), (389, 556)), ((371, 524), (364, 500), (364, 470))])
pts = [np.round(P * 16).astype(np.int32)]
m = np.zeros(v.shape[:2], np.uint8); cv2.fillPoly(m, pts, 255, cv2.LINE_AA, 4)
f = v[..., :3] * (v[..., 3:] / 255) + np.array([42, 82, 133], np.float32) * (1 - v[..., 3:] / 255)
l = np.zeros_like(m); cv2.polylines(l, pts, True, 255, 9, cv2.LINE_AA, 4); l = cv2.GaussianBlur(l.astype(np.float32), (0, 0), 0.8)[..., None] / 255 * 0.85
f = f * (1 - l) + np.array([24, 48, 88], np.float32) * l
ma = np.maximum(m, l[..., 0] * 255).astype(np.float32)
cv2.imwrite(UT + 'vinge.png', np.dstack([f, ma]).astype(np.uint8)); cv2.imwrite(UT + 'vinge-kant.png', vit(kant(ma, 17)).astype(np.uint8))

# kroppen utan ben, och benen för sig (förlängda uppåt bakom låren)
b = las('orn-abc/cut/orn-abc-body.png'); B, G, Rr, a = [b[..., i] for i in range(4)]
Y, X = np.mgrid[:1024, :1024]
farg = ((a > 200) & (np.minimum(np.minimum(B, G), Rr) < 215)).astype(np.uint8)
n, lab, st, _ = cv2.connectedComponentsWithStats(farg); farg = (lab == 1 + np.argmax(st[1:, 4])).astype(np.uint8)
farg = cv2.morphologyEx(farg, cv2.MORPH_CLOSE, np.ones((5, 5), np.uint8))
fyll = np.zeros_like(farg); cs, _ = cv2.findContours(farg, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE); cv2.drawContours(fyll, cs, -1, 1, -1)
gul = (X > 335) & (X < 545) & ((Y > 822) | ((Y > 812) & ((X < 432) | ((G > 95) & (Y > 818)))))
for namn, mask in (('kropp', fyll * ~gul), ('ben', fyll * gul)):
    mask = cv2.GaussianBlur(mask.astype(np.float32) * 255, (0, 0), 0.9)
    d = np.dstack([b[..., :3], mask])
    if namn == 'ben':
        n, lab, st, _ = cv2.connectedComponentsWithStats((mask > 90).astype(np.uint8))   # bara de två benen, inga flisor
        d[..., 3] *= cv2.dilate(np.isin(lab, 1 + np.argsort(-st[1:, 4])[:2]).astype(np.uint8), np.ones((5, 5), np.uint8))
        for x0, x1, yt in ((390, 428, 818), (476, 516, 828)): d[yt - 45:yt, x0:x1] = d[yt + 2, x0:x1]
    cv2.imwrite(UT + namn + '.png', over(d, vit(kant(d[..., 3], 24 if namn == 'kropp' else 16))))

# ön utan tuvan: ytterkanten följer öns ellips förbi tuvan, sanden fylls med en jämn ton av sanden runt om och samma korn
o = las('o-abc/cut/o-abc.png'); H, W = o.shape[:2]; Y, X = np.mgrid[:H, :W]
def topp(x, ton):   # översta raden där kolumnen är färg (ton) eller synlig (vit kant)
    k = np.nonzero((o[:, x, 3] > 128) & ((o[:, x, :3].min(1) < 235) if ton else True))[0]; return k[0]
xs = np.r_[108:180, 352:480]
yf, yv = [np.poly1d(np.polyfit(xs, [topp(x, t) for x in xs], 5)) for t in (True, False)]
x0, x1 = 158, 396; ny = o.copy()
dy = Y - yf(X).astype(np.float32)
# sandens ton: polynom i x och y ur sanden runt tuvan
inne = (dy > 16) & (Y < 412) & (X > 110) & (X < 560); tuva = np.zeros((H, W), np.uint8)
gron = (o[..., 3] > 128) & (o[..., 1] > o[..., 2] - 12); tuva[gron & (X > x0) & (X < x1) & (Y < 425)] = 1
tuva = cv2.dilate(cv2.morphologyEx(tuva, cv2.MORPH_CLOSE, np.ones((9, 9), np.uint8)), np.ones((13, 13), np.uint8)) > 0
ref = inne & ~tuva & (((X - 441) / 335.) ** 2 + ((Y - 370) / 95.) ** 2 < 1)
u, w = (X - 330) / 230., (Y - 340) / 80.; bas = np.stack([np.ones_like(u), u, w, u * u, u * w, w * w], -1)
prov = o[300:420, 420:580, :3]; korn = prov - cv2.GaussianBlur(prov, (0, 0), 6); korn = np.tile(np.concatenate([np.concatenate([korn, korn[:, ::-1]], 1), np.concatenate([korn[::-1], korn[::-1, ::-1]], 1)], 0), (3, 3, 1))[:H, :W]
sand = np.dstack([bas @ np.linalg.lstsq(bas[ref], o[ref][:, i], rcond=None)[0] for i in range(3)]) + korn
# överkantens tvärsnitt (vit kant, mörk linje, sand) ur kolumnerna till höger om tuvan, efter avståndet till kanten
prof = np.array([[np.median([o[int(round(yf(x))) + k, x, i] for x in range(356, 420)]) for i in range(3)] for k in range(0, 22)], np.float32)
fyllt = sand.copy(); k = np.clip(dy, 0, 21); i0 = np.floor(k).astype(int); fr = (k - i0)[..., None]
linje = prof[i0] * (1 - fr) + prof[np.minimum(i0 + 1, 21)] * fr; bl = np.clip((dy - 12) / 9, 0, 1)[..., None]; fyllt = linje * (1 - bl) + sand * bl
fyllt = np.where((dy < 0)[..., None], 255, fyllt); al = np.clip(Y - yv(X) + 0.5, 0, 1) * 255
gora = np.zeros((H, W), np.float32); gora[tuva] = 1; gora[(X > 176) & (X < 356) & (dy < 20)] = 1
gora = cv2.GaussianBlur(gora, (0, 0), 2.5); gora[(X > 184) & (X < 348) & (dy < 14)] = 1; g = np.clip(gora * 1.6, 0, 1)[..., None]
ny[..., :3] = o[..., :3] * (1 - g) + fyllt * g; ny[..., 3] = o[..., 3] * (1 - g[..., 0]) + al * g[..., 0]
cv2.imwrite(UT + 'o-utan-tuva.png', np.clip(ny, 0, 255).astype(np.uint8))
