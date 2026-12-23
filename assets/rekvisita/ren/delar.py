# Renens delar ur cut/ren.png (Kritans ABC R, Sanna 2026-12-23: "improve motion for ren"). Kör i mappen; cut/ren.png är orörd.
# Var del finns två gånger: färgen utan vit kant (ren-<del>.png) och kanten för sig (ren-<del>-kant.png). Scenen lägger alla kanter
# underst och färgerna ovanpå, så att den vita kanten går runt hela renen och aldrig syns mellan delarna. Alla filer 836 × 865.
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage
a = np.asarray(Image.open('cut/ren.png').convert('RGBA')).astype(float); h, w = a.shape[:2]; KANT = 15
farg = ndimage.distance_transform_edt(np.pad(a[..., 3] > 128, 1))[1:-1, 1:-1] > KANT
farg &= ~((a[..., :3].min(2) > 226))                                    # vita glipor (hornen, mellan frambenen): kanten syns där i stället
farg = ndimage.binary_opening(farg, iterations=1)

def yta(pts, mjuk=0):
    m = Image.new('L', (w * 3, h * 3)); ImageDraw.Draw(m).polygon([(x * 3, y * 3) for x, y in pts], fill=255)
    m = m.resize((w, h), Image.LANCZOS); return np.asarray(m.filter(ImageFilter.GaussianBlur(mjuk)) if mjuk else m) / 255.
def krita(x0, y0, x1, y1, ton=1.):                                       # ren kritstruktur ur bilden, speglad och upprepad
    r = a[y0:y1, x0:x1, :3]; r = np.concatenate([r, r[::-1]]); r = np.concatenate([r, r[:, ::-1]], 1)
    return np.tile(r, (h // r.shape[0] + 1, w // r.shape[1] + 1, 1))[:h, :w] * ton
BRUN, GRADD, MORK = krita(480, 400, 720, 560), krita(225, 505, 325, 560), krita(285, 690, 340, 740)
def lagg(under, over, m):                                                # over (rgb) ovanpå under (rgba) där m
    ut = under.copy(); A = m + under[..., 3] / 255 * (1 - m); ut[..., :3] = np.where(A[..., None] > 0, (over * m[..., None] + under[..., :3] * (under[..., 3] / 255 * (1 - m))[..., None]) / np.maximum(A, 1e-6)[..., None], 0); ut[..., 3] = A * 255; return ut
def linje(bild, pts, bredd, rgb):
    m = Image.new('L', (w * 3, h * 3)); ImageDraw.Draw(m).line([(x * 3, y * 3) for x, y in pts], fill=255, width=bredd * 3, joint='curve')
    m = np.asarray(m.resize((w, h), Image.LANCZOS)) / 255. * np.clip(np.random.default_rng(3).normal(.9, .12, (h, w)), .5, 1); return lagg(bild, np.ones((h, w, 3)) * rgb, m)
def kurva(pts, n=14):                                                    # mjuk kurva genom punkterna
    from scipy.interpolate import splprep, splev
    t, _ = splprep(np.array(pts, float).T, s=0, k=min(3, len(pts) - 1)); return list(zip(*splev(np.linspace(0, 1, n * len(pts)), t)))
bas = a.copy(); bas[..., 3] = ndimage.gaussian_filter(farg.astype(float), .7) * 255
def ur(m): b = bas.copy(); b[..., 3] *= m; return b
TOM = np.zeros_like(a); LIN, LINC = np.array([128., 64, 30]), np.array([208., 192, 158])

HUVUD = [(0, 0), (500, 0), (500, 262), (405, 268), (398, 285), (398, 318), (393, 336), (387, 357), (376, 383), (360, 407), (340, 428), (318, 443), (295, 453), (268, 462), (240, 469), (213, 474), (203, 482), (0, 520)]
SVANS = [(738, 376), (746, 386), (760, 405), (772, 428), (780, 447), (830, 445), (830, 320), (765, 320)]
BF = [(336, 612), (346, 640), (351, 662), (354, 690), (355, 735), (352, 770), (348, 850), (440, 850), (456, 700), (451, 690), (450, 646), (450, 530), (336, 530)]
BB = [(602, 520), (607, 590), (611, 622), (624, 650), (640, 675), (660, 695), (677, 707), (687, 735), (684, 765), (678, 795), (665, 845), (755, 845), (810, 690), (810, 520)]
FF = [(228, 622), (256, 628), (272, 640), (290, 655), (318, 670), (346, 681), (350, 690), (350, 740), (345, 790), (335, 835), (240, 835), (240, 750)]
FB = [(562, 684), (600, 668), (626, 654), (640, 677), (660, 698), (674, 712), (678, 745), (664, 790), (655, 835), (580, 835), (588, 775), (598, 730)]
yy = np.mgrid[:h, :w][0].astype(float)
delar = {}
# de bortre benen, bakom kroppen: lång rot i egen mörkare brun
for n, P, rot in (('ff', FF, [(280, 560), (345, 560), (345, 700), (290, 700), (278, 650)]), ('fb', FB, [(585, 575), (680, 575), (680, 670), (660, 700), (610, 720), (596, 712), (572, 690), (556, 684), (556, 640)])):
    b = lagg(TOM, MORK, yta(rot, 1)); bit = ur(ndimage.maximum_filter(yta(P), 11) * (a[..., 2] < 140)); delar[n] = lagg(b, bit[..., :3], bit[..., 3] / 255)
# de närmre benen, framför kroppen: roten tonar in i kroppens brun
for n, P, y0, y1 in (('bf', BF, 590, 640), ('bb', BB, 535, 610)): delar[n] = ur(yta(P) * np.clip((yy - y0) / (y1 - y0), 0, 1))
sv = lagg(TOM, BRUN, yta([(738, 376), (765, 400), (780, 447), (740, 470), (700, 430), (705, 385)], 1)); b = ur(yta(SVANS)); delar['svans'] = lagg(sv, b[..., :3], b[..., 3] / 255)
# bortre örat bakom huvudet, närmre örat framför
ORA1 = [(30, 130), (105, 135), (125, 165), (143, 190), (126, 203), (108, 224), (97, 238), (30, 250)]
o = lagg(TOM, BRUN, yta([(125, 178), (150, 195), (150, 240), (100, 240), (85, 215)], 1)); b = ur(yta(ORA1)); delar['ora-bort'] = lagg(o, b[..., :3], b[..., 3] / 255)
ORA2 = [(342, 226), (352, 205), (372, 180), (395, 155), (500, 150), (500, 262), (395, 272), (372, 268), (356, 250)]
xx = np.mgrid[:h, :w][1].astype(float); delar['ora'] = ur(yta(ORA2) * np.clip((xx * .8 - yy * .6 - 133) / 22, 0, 1))
# huvudet utan öron: skallens kant dras om där närmre örat satt
hu = ur(yta(HUVUD) * (1 - yta(ORA1)) * (1 - yta(ORA2)))
skalle = kurva([(345, 196), (365, 215), (380, 238), (388, 262), (391, 290)])
hu = lagg(hu, BRUN, yta(skalle + [(340, 300), (330, 215)], .7) * ndimage.maximum_filter(yta(ORA2), 9)); delar['huvud'] = linje(hu, skalle[:-4], 8, LIN)
# kroppen: kragen fortsätter in under huvudet, och magen och bakdelen är hela där benen satt
vid = lambda P, n: ndimage.maximum_filter(yta(P), n)
xx = np.mgrid[:h, :w][1].astype(float)
k = ur((1 - vid(HUVUD, 9)) * (1 - yta(SVANS)) * (1 - vid(BF, 3) * (yy > 625)) * (1 - vid(BB, 5) * (yy > np.where(xx < 650, 578, 612))) * (1 - vid(FF, 5)) * (1 - vid(FB, 5)) * (yy < 700))
lab, n_ = ndimage.label(k[..., 3] > 100); st = ndimage.sum(np.ones((h, w)), lab, range(1, n_ + 1)); k[..., 3] *= ndimage.maximum_filter(np.isin(lab, 1 + np.flatnonzero(st > 1500)), 3)   # inga flisor efter benen
under = lagg(TOM, GRADD, yta(kurva([(402, 326), (340, 318), (262, 370), (212, 440), (204, 490)]) + [(300, 520), (400, 420)], .7))
BAK = kurva([(784, 540), (778, 575), (764, 614), (735, 652), (690, 671), (620, 660)])
under = lagg(under, BRUN, yta([(338, 612), (460, 600), (460, 668), (345, 668)], .7)); under = lagg(under, BRUN, yta([(572, 540)] + BAK, .7))
under = lagg(under, GRADD, yta([(322, 640), (400, 655), (462, 648), (462, 690), (345, 682)], .7)); under = linje(under, [(340, 676), (400, 686), (460, 686)], 9, LINC); under = linje(under, BAK, 8, LIN)
delar['kropp'] = lagg(under, k[..., :3], k[..., 3] / 255)

for n, b in delar.items():
    Image.fromarray(b.clip(0, 255).astype(np.uint8)).save(f'cut/ren-{n}.png', optimize=True)
    d = ndimage.distance_transform_edt(b[..., 3] < 128); kant = np.dstack([np.full((h, w, 3), 255.), np.clip(KANT + 1 - d, 0, 1) * 255])
    if n in ('bf', 'bb'): kant[..., 3] *= yy > 600                        # rottoningen ger ingen kant
    Image.fromarray(kant.astype(np.uint8)).save(f'cut/ren-{n}-kant.png', optimize=True)
