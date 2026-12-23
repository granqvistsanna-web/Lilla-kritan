# Quinns delar till cut-tunn/ (delar.py och flackar.py klarade inte bilden: öronen kapades och fläckarna blev trasiga, se cut/).
# Kör i premium/. Allt tas ur quinn-faceless.png (konsten) och cut/quinn-body.png (kroppen utan delar), i samma krita:
# - öronen: konstens öra utanför kroppen, hela rundeln och innerörat ifyllda in under huvudet, plus en lång rot
# - svansen och benen: konstens färgyta utanför kroppen plus en rundad rot 80 px in under kroppen i samma krita
# - armarna: ritade i ett stycke (som Pims): rot r 24, hand r 31, 50° under vågrätt, med konstens bruna kontur; -fram och -klapp tonar roten
# - nosfläcken lyfts ut (quinn-nos.png) och kroppen under fylls med krita (quinn-body-tom.png); magen är kvar i kroppen
# Vit kant: 6,5 px (1 % av kroppen), som de andra i cut-tunn/.
import json, os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
UT, N, L = 'cut-tunn', 6.5, 80
os.makedirs(UT, exist_ok=True)
fa = np.asarray(Image.open('quinn-faceless.png').convert('RGB')).astype(float)
bo = np.asarray(Image.open('cut/quinn-body.png').convert('RGBA')).astype(float)
yy, xx = np.mgrid[:1024, :1024].astype(float)
storst = lambda m: (lambda lab, n: lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1))))(*nd.label(m))
farg = lambda rgb: nd.binary_fill_holes(storst(nd.binary_opening(rgb.max(2) - rgb.min(2) > 45, iterations=1)))
F, B = farg(fa), farg(bo[..., :3]) & (bo[..., 3] > 128)
print('faceless', np.nonzero(F.any(0))[0][[0, -1]], np.nonzero(F.any(1))[0][[0, -1]], 'kropp', np.nonzero(B.any(0))[0][[0, -1]], np.nonzero(B.any(1))[0][[0, -1]])
def kakel(rgb, x, y, s):   # speglad ren kritbit över hela rutan
    r = rgb[y:y + s, x:x + s]; r = np.concatenate([r, r[::-1]], 0); r = np.concatenate([r, r[:, ::-1]], 1)
    return np.tile(r, (1024 // (2 * s) + 2, 1024 // (2 * s) + 2, 1))[:1024, :1024]
def slat(rgb):   # utan bitens egna ljusskillnader, annars syns kaklingen
    return rgb - nd.gaussian_filter(rgb, (24, 24, 0)) + rgb.mean((0, 1))
TAN, INNER = slat(kakel(fa, 300, 470, 90)), slat(kakel(fa, 336, 196, 44))
KONTUR = np.array([184, 122, 68.])
inne = lambda m, n=0: np.clip(nd.distance_transform_edt(m) - n, 0, 1)
def spara(namn, m, rgb, kant=None):   # m: färgytan; vit kant N runt om, gånger kant (0–1) där den ska tonas
    d = nd.distance_transform_edt(~m); al = np.clip(N + 0.5 - d, 0, 1); k = nd.gaussian_filter(m.astype(float), 0.8)[..., None]
    if kant is not None: al = np.maximum(np.where(m, 1, 0), al * kant) if kant.ndim == 2 else al
    bild = np.where(m[..., None], rgb * k + 255 * (1 - k) if kant is None else rgb, 255)
    Image.fromarray(np.dstack([bild, al * 255]).clip(0, 255).astype(np.uint8)).save(f'{UT}/quinn-{namn}.png', optimize=True)
def kapsel(a, b, ra, rb):
    a, b = np.array(a, float), np.array(b, float); v = b - a; t = np.clip(((xx - a[0]) * v[0] + (yy - a[1]) * v[1]) / (v @ v), 0, 1)
    return np.hypot(xx - (a[0] + t * v[0]), yy - (a[1] + t * v[1])) - (ra + (rb - ra) * t)
def mjuk(under, over, m, r=3): k = np.clip(nd.distance_transform_edt(m) / r, 0, 1)[..., None]; return under * (1 - k) + over * k
D = {}
ute = F & ~nd.binary_dilation(B, iterations=4)
for n, cx, sx in (('ear-l', 358, 1), ('ear-r', 662, -1)):
    o = storst(ute & (yy < 300) & (np.hypot(xx - cx, yy - 218) < 90))
    hel = o | (np.hypot(xx - cx, yy - 219) < 70) | (kapsel((cx + sx * 18, 262), (cx + sx * 50, 345), 48, 40) < 0)
    rgb = TAN.copy(); oval = 1 - np.hypot((xx - cx - sx * 2) / 41, (yy - 224) / 44); k = np.clip(oval * 14, 0, 1)[..., None]
    rgb = rgb * (1 - k) + INNER * k
    spara(n, hel, mjuk(rgb, fa, nd.binary_erosion(o, iterations=2), 5)); D[n] = [cx + sx * 26, 262]
sv = storst(ute & (xx > 660) & (yy > 690))
bas = np.array([704., 752.]); inn = np.array([-.62, -.78])
rot = kapsel(bas + 14 * -inn, bas + L * inn, 40, 34) < 0
spara('tail', nd.binary_closing(sv | (rot & (nd.binary_dilation(B, iterations=5) | sv)), iterations=4), mjuk(TAN * 0.93, fa, sv, 8)); D['tail'] = [704, 752]
for n, c, r, x0, x1 in (('leg-l', 430, 38, 290, 480), ('leg-r', 612, 39, 560, 750)):   # benens mitt och halva bredd strax under kroppen, mätt i konsten
    b = storst(ute & (yy > 780) & (xx > x0) & (xx < x1)); topp = np.nonzero(b.any(1))[0][0]; nere = nd.binary_dilation(B, iterations=8) | (yy < 806)
    rot = kapsel((c, 806), (c + (512 - c) * 0.1, 806 - L), r, r * 0.92) < 0
    spara(n, nd.binary_closing(b | (rot & nere), iterations=3), mjuk(TAN, fa, b, 4)); D[n] = [round(c), 838]; print(n, 'topp', topp)
ARM = 96
for n, s in (('arm-l', -1), ('arm-r', 1)):
    rad = np.nonzero(B[572])[0]; p = np.array([rad[0] + 12 if s < 0 else rad[-1] - 12, 572.]); v = np.radians(50); u = np.array([s * np.cos(v), np.sin(v)])
    tl = ((xx - p[0]) * u[0] + (yy - p[1]) * u[1]) / (ARM + 31); D[n] = [int(p[0]), 572]
    for typ in ('', '-fram', '-klapp'):
        d = kapsel(p - u * (45 if not typ else 0), p + u * ARM, 24, 31); m = d < 0
        kon = np.clip((d + 7) / 2, 0, 1) * (1 if not typ else np.clip((tl - .3) / .25, 0, 1)); rgb = TAN * (1 - kon[..., None]) + KONTUR * kon[..., None]
        spara(n + typ, m, rgb, None if not typ else np.clip((tl - .35) / .2, 0, 1))
        if typ == '-klapp':
            im = np.array(Image.open(f'{UT}/quinn-{n}{typ}.png')).astype(float); im[..., 3] *= np.clip((tl - .12) / .2, 0, 1); Image.fromarray(im.astype(np.uint8)).save(f'{UT}/quinn-{n}{typ}.png')
# nosfläcken (ljus kräm mitt i ansiktet) och kroppen utan den
LJUS = lambda rgb: storst(nd.binary_closing((rgb.min(2) > 175) & (yy > 350) & (yy < 520) & (xx > 400) & (xx < 620), iterations=3))
nos = nd.binary_fill_holes(LJUS(fa)); print('nos', np.nonzero(nos.any(0))[0][[0, -1]], np.nonzero(nos.any(1))[0][[0, -1]])
a = np.clip(nd.gaussian_filter(nos.astype(float), 1.5), 0, 1); Image.fromarray(np.dstack([fa, a * 255]).astype(np.uint8)).save(f'{UT}/quinn-nos.png', optimize=True)
fyll = nd.gaussian_filter(nd.binary_dilation(nd.binary_fill_holes(LJUS(bo[..., :3])), iterations=14).astype(float), 5)[..., None]
tom = bo[..., :3] * (1 - fyll) + (TAN - TAN.mean((0, 1)) + bo[300:360, 330:400, :3].mean((0, 1)) * .5 + bo[500:530, 420:600, :3].mean((0, 1)) * .5) * fyll
spara('body-tom', B, tom); spara('body', B, bo[..., :3]); spara('faceless', F, fa)
json.dump({'storlek': 1024, 'kropp': f'{UT}/quinn-body.png', 'delar': {n: {'fil': f'{UT}/quinn-{n}.png', 'vridpunkt': p} for n, p in D.items()}}, open('quinn-rigg.json', 'w'), indent=2)
print(D)
