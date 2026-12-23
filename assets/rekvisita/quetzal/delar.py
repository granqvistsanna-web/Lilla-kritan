# Quetzalens delar ur cut/quetzal.png (Kritans ABC Q, Sanna 2026-12-23: "better animation of bird"). Kör i mappen; cut/quetzal.png är orörd.
# Var del finns två gånger: färgen utan vit kant (quetzal-<del>.png) och kanten för sig (-kant). Scenen lägger alla kanter underst, så att
# den vita kanten går runt hela fågeln och aldrig syns mellan delarna. Stjärten är fyra bitar i en kedja (s0 … s3), så att den böjer sig mjukt.
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage
a = np.asarray(Image.open('cut/quetzal.png').convert('RGBA')).astype(float); h, w = a.shape[:2]; KANT = 15
farg = ndimage.distance_transform_edt(np.pad(a[..., 3] > 128, 1))[1:-1, 1:-1] > KANT
farg = ndimage.binary_opening(farg & (a[..., :3].min(2) < 215), iterations=1)
yy, xx = np.mgrid[:h, :w].astype(float)
def yta(pts, mjuk=0):
    m = Image.new('L', (w * 3, h * 3)); ImageDraw.Draw(m).polygon([(x * 3, y * 3) for x, y in pts], fill=255)
    m = m.resize((w, h), Image.LANCZOS); return np.asarray(m.filter(ImageFilter.GaussianBlur(mjuk)) if mjuk else m) / 255.
def kapsel(x0, y0, x1, y1, r):
    vx, vy = x1 - x0, y1 - y0; t = np.clip(((xx - x0) * vx + (yy - y0) * vy) / (vx * vx + vy * vy), 0, 1); return np.clip(r + .5 - np.hypot(xx - x0 - t * vx, yy - y0 - t * vy), 0, 1)
def lagg(under, over, m):
    ut = under.copy(); A = m + under[..., 3] / 255 * (1 - m); ut[..., :3] = np.where(A[..., None] > 0, (over * m[..., None] + under[..., :3] * (under[..., 3] / 255 * (1 - m))[..., None]) / np.maximum(A, 1e-6)[..., None], 0); ut[..., 3] = A * 255; return ut
r = a[130:285, 210:320, :3]; r = np.concatenate([r, r[::-1]]); r = np.concatenate([r, r[:, ::-1]], 1); GRON = np.tile(r, (h // r.shape[0] + 1, w // r.shape[1] + 1, 1))[:h, :w]
bas = a.copy(); bas[..., 3] = ndimage.gaussian_filter(farg.astype(float), .7) * 255
def ur(m): b = bas.copy(); b[..., 3] *= m; return b
TOM = np.zeros_like(a); delar = {}
STJART = [(470, 508), (452, 531), (430, 550), (409, 566), (380, 640), (400, 822), (810, 822), (810, 560), (600, 560)]
VINGE = [(262, 330), (250, 350), (244, 385), (247, 415), (256, 443), (272, 464), (290, 476), (304, 480), (318, 476), (329, 465), (337, 474), (352, 490), (368, 499), (382, 500), (393, 493), (398, 480), (408, 485), (425, 488), (438, 480), (445, 466), (443, 445), (434, 415), (418, 385), (398, 358), (382, 338), (365, 300), (290, 300)]
vm = yta(VINGE, .6)
delar['vinge'] = ur(vm * np.clip((yy - 306) / 36, 0, 1))
# bortre vingen: samma, lite mörkare, med rund rot (ligger bakom kroppen)
b = lagg(TOM, GRON, kapsel(310, 335, 340, 360, 58) * (yy < 400)); b = lagg(b, a[..., :3], vm * np.clip((yy - 330) / 30, 0, 1)); b[..., :3] *= .84; delar['vinge-bort'] = b
# benen, med rot upp i kroppen i egen färg
for n, x0, x1, (px, py), rgb in (('ben1', 150, 229, (209, 604), a[625:640, 206:212, :3].mean((0, 1))), ('ben2', 240, 340, (296, 612), a[625:640, 295:301, :3].mean((0, 1)))):
    m = (xx > x0) & (xx < x1) & (yy > 607) & ((yy > 628) | (np.abs(xx - px - 1) < 11)); delar[n] = lagg(lagg(TOM, np.ones((h, w, 3)) * rgb, kapsel(px - 3, py - 45, px + 2, py + 12, 7)), a[..., :3], bas[..., 3] / 255 * m)
# stjärten: hel med lång rot i egen grön, sedan fyra bitar längs mitten som går omlott
s = lagg(TOM, GRON, kapsel(438, 548, 385, 470, 31)); b = ur(yta(STJART)); s = lagg(s, b[..., :3], b[..., 3] / 255)
MITT = np.array([(385, 470), (438, 548), (475, 622), (525, 700), (600, 752), (690, 768), (790, 745)], float)
avst = [np.hypot(xx - x, yy - y) for x, y in MITT]
t = np.zeros((h, w)); bast = np.full((h, w), 1e9)                          # hur långt ut längs stjärten varje punkt ligger (0 … 6)
for i in range(len(MITT) - 1):
    p, v = MITT[i], MITT[i + 1] - MITT[i]; u = np.clip(((xx - p[0]) * v[0] + (yy - p[1]) * v[1]) / (v @ v), 0, 1); d = np.hypot(xx - p[0] - u * v[0], yy - p[1] - u * v[1]); m = d < bast; bast[m] = d[m]; t[m] = i + u[m]
for i, (x, y) in enumerate(((0, 2.25), (2, 3.25), (3, 4.25), (4, 9))): d = s.copy(); d[..., 3] *= (t >= x) & (t < y); delar[f's{i}'] = d
# huvudet: ur bilden ner till halsen, tonar in i kroppen
gr = yy - (292 - (xx - 85) * .19); HU = np.clip((18 - gr) / 34, 0, 1); delar['huvud'] = ur(HU)
# kroppen: utan vinge, ben och stjärt, med en rund hals en bit in under huvudet
k = ur((1 - yta(STJART)) * (yy < 608)); luck = np.asarray(Image.fromarray(((yta(VINGE) > .02) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(21)).filter(ImageFilter.GaussianBlur(5))) / 255.
gr2 = np.clip((a[..., 1] - a[..., 0]) / 40, 0, 1)                           # inte över den röda magen
gron = a.copy(); gron[..., :3] = GRON; fyll = np.maximum(luck * gr2, yta(VINGE)); k[..., :3] = GRON * fyll[..., None] + k[..., :3] * (1 - fyll[..., None])
hals = np.hypot((xx - 232) / 128, (yy - 300) / 105) < 1; k[..., 3] *= (gr > -48) | hals; delar['kropp'] = k
# vingens mjuka skugga på magen, som i bilden; tonas bort när vingen öppnas
sk = a.copy(); ring = np.clip(luck * 1.0, 0, 1) * (1 - yta(VINGE)); sk[..., 3] = ring * gr2 * (bas[..., 3]); delar['skugga'] = sk

for n, b in delar.items():
    Image.fromarray(b.clip(0, 255).astype(np.uint8)).save(f'cut/quetzal-{n}.png', optimize=True)
    if n == 'skugga': continue
    d = ndimage.distance_transform_edt(b[..., 3] < 128); kant = np.dstack([np.full((h, w, 3), 255.), np.clip(KANT + 1 - d, 0, 1) * 255])
    Image.fromarray(kant.astype(np.uint8)).save(f'cut/quetzal-{n}-kant.png', optimize=True)
