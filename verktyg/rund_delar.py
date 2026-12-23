"""Delar en ansiktslös rund figur (Flow, 1024 × 1024, framifrån) till riggens delar i cut-tunn/, som quokkans quinn_delar.py men för flera figurer.
  python3 verktyg/rund_delar.py ake|ella|orjan
Kroppen: konstens kant i polära mått; glappen där öron, armar, ben och svans sitter (glapp, punktpar på kanten) fylls med en mjuk kurva och kanten ritas om i samma krita.
Delarna: konstens yta utanför kroppen + lång rundad rot in under kroppen i egen färg. Armarna ritas i ett stycke, med -fram och -klapp (tonad rot).
Mulfläcken lyfts ut (-nos.png). Vit kant 6,5 px. Vridpunkterna skrivs i <figur>-rigg.json."""
import json, os, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
FIG = {
  'ake': dict(mapp='asnan-ake', ankare=[(245, 560), (770, 560)], glapp=[((352, 306), (440, 240)), ((588, 240), (674, 306)), ((262, 462), (246, 652)), ((752, 462), (766, 640)), ((374, 776), (484, 822)), ((552, 822), (668, 776)), ((696, 758), (738, 716))], kontur=(112, 92, 82), prov=(300, 480, 80), nos=(380, 640, 390, 560), arm=(560, 50, 24, 30), klov=None,
    delar={'ear-l': ((250, 440, 0, 300), (397, 270), (440, 350), 37, 34), 'ear-r': ((590, 780, 0, 300), (625, 270), (584, 350), 37, 34),
           'tail': ((690, 850, 725, 850), (712, 742), (650, 680), 11, 11), 'leg-l': ((370, 490, 780, 930), (431, 806), (440, 726), 41, 37), 'leg-r': ((550, 670, 780, 930), (610, 806), (602, 726), 41, 37)}),
  'ella': dict(mapp='algen-ella', ankare=[(245, 560), (770, 560), (347, 296), (672, 296)], glapp=[((285, 400), (432, 240)), ((572, 234), (742, 412)), ((262, 462), (246, 640)), ((752, 462), (766, 640)), ((374, 778), (484, 822)), ((552, 822), (660, 778))], kontur=(122, 58, 38), prov=(290, 480, 80), nos=(390, 630, 390, 545), arm=(560, 50, 24, 30), klov=(62, 40, 32),
    delar={'ear-l': ((225, 350, 250, 360), (330, 312), (400, 340), 30, 34), 'ear-r': ((670, 795, 250, 360), (690, 312), (620, 340), 30, 34),
           'horn-l': ((240, 420, 90, 285), (392, 262), (430, 330), 26, 26), 'horn-r': ((600, 780, 90, 285), (628, 262), (590, 330), 26, 26),
           'leg-l': ((380, 490, 780, 930), (434, 806), (442, 726), 38, 34), 'leg-r': ((550, 660, 780, 930), (604, 806), (598, 726), 38, 34)}),
  'orjan': dict(mapp='odlan-orjan', ankare=[(243, 560), (783, 560)], glapp=[((262, 450), (242, 640)), ((764, 450), (782, 625)), ((364, 772), (480, 818)), ((556, 818), (768, 662))], kontur=(98, 144, 70), prov=(300, 560, 40), nos=None, arm=(560, 50, 25, 31), klov=None,
    delar={'tail': ((655, 960, 670, 970), (712, 740), (610, 650), 78, 70), 'leg-l': ((290, 490, 780, 930), (423, 806), (434, 726), 43, 39), 'leg-r': ((550, 750, 780, 930), (618, 806), (606, 726), 43, 39)}),
}
namn = sys.argv[1]; C = FIG[namn]; N, UT = 6.5, 'cut-tunn'
os.chdir(os.path.join(os.path.dirname(__file__), '../assets/karaktarer', C['mapp'], 'premium')); os.makedirs(UT, exist_ok=True)
fa = np.asarray(Image.open(f'{namn}-faceless.png').convert('RGB')).astype(float)
yy, xx = np.mgrid[:1024, :1024].astype(float)
def storst(m): lab, n = nd.label(m); return lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1)))
krymp = lambda m, r: nd.distance_transform_edt(m) > r
vidga = lambda m, r: nd.distance_transform_edt(~m) <= r
F = nd.binary_fill_holes(storst(nd.binary_opening((np.ptp(fa, 2) > 20) | (fa.max(2) < 170), iterations=1)))
CX, CY = 512, 530; vink = lambda p: np.arctan2(p[1] - CY, p[0] - CX) % (2 * np.pi)
A = np.linspace(0, 2 * np.pi, 1440, endpoint=False); R = np.array([max(q for q in range(60, 500) if F[min(1023, int(CY + q * np.sin(a))), min(1023, int(CX + q * np.cos(a)))]) for a in A], float)
ok = np.ones(len(A), bool)
for p, q in C['glapp']:
    a, b = vink(p), vink(q); d = (b - a + np.pi) % (2 * np.pi) - np.pi; ok &= ((A - (a if d > 0 else b)) % (2 * np.pi)) > abs(d)
for p in C['ankare']: i = int(round(vink(p) / (2 * np.pi) * len(A))) % len(A); R[i] = np.hypot(p[0] - CX, p[1] - CY); ok[i] = True   # kroppens egen kant, syns innanför delen
A3, R3 = np.concatenate([A - 2 * np.pi, A, A + 2 * np.pi]), np.tile(R, 3); ok3 = np.tile(ok, 3)
from scipy.interpolate import PchipInterpolator
i = np.nonzero(ok3)[0]
glatt = PchipInterpolator(A3[i], R3[i])(A3); glatt = np.where(nd.binary_dilation(~ok3, iterations=10), nd.gaussian_filter1d(glatt, 9), glatt)
B = np.hypot(xx - CX, yy - CY) <= np.interp(np.arctan2(yy - CY, xx - CX) % (2 * np.pi), A3, glatt)
def kapsel(a, b, ra, rb):
    a, b = np.array(a, float), np.array(b, float); v = b - a; t = np.clip(((xx - a[0]) * v[0] + (yy - a[1]) * v[1]) / (v @ v), 0, 1)
    return np.hypot(xx - (a[0] + t * v[0]), yy - (a[1] + t * v[1])) - (ra + (rb - ra) * t)
x, y, s = C['prov']; r = fa[y:y + s, x:x + s]; r = r - nd.gaussian_filter(r, (24, 24, 0)) + r.mean((0, 1))
r = np.concatenate([r, r[::-1]], 0); r = np.concatenate([r, r[:, ::-1]], 1); TAN = np.tile(r, (1024 // (2 * s) + 2,) * 2 + (1,))[:1024, :1024]
KON = np.array(C['kontur'], float)
def mjuk(under, over, m, r=3): k = np.clip(nd.distance_transform_edt(m) / r, 0, 1)[..., None]; return under * (1 - k) + over * k
def konturerad(rgb, m, var=None, b=6): k = np.clip((b - nd.distance_transform_edt(m)) / 2, 0, 1) * (1 if var is None else var); return rgb * (1 - k[..., None]) + KON * k[..., None]
def spara(fil, m, rgb, kant=None):
    d = nd.distance_transform_edt(~m); al = np.clip(N + .5 - d, 0, 1); k = nd.gaussian_filter(m.astype(float), .8)[..., None]
    if kant is not None: al = np.where(m, 1, al * kant)
    bild = np.where(m[..., None], rgb * k + 255 * (1 - k) if kant is None else rgb, 255)
    Image.fromarray(np.dstack([bild, al * 255]).clip(0, 255).astype(np.uint8)).save(f'{UT}/{namn}-{fil}.png', optimize=True)
# kroppens kant: inom 12 px från en del ritas den om (krita + kontur)
ute = F & ~vidga(B, 3); glipa = B & ~krymp(F, 5); nara = nd.gaussian_filter(vidga(nd.binary_opening(ute, iterations=3) | (B & ~krymp(F, 1)), 16).astype(float), 3)
if namn == 'ake': nara *= ~((xx > 445) & (xx < 580) & (yy < 300))   # luggen är konstens
band = np.clip((15 - nd.distance_transform_edt(B)) / 5, 0, 1) * nara
kropp = mjuk(np.broadcast_to(KON, fa.shape), np.where(glipa[..., None] & (nara > .5)[..., None], TAN, fa), B, 2)
kropp = kropp * (1 - band[..., None]) + konturerad(TAN, B) * band[..., None]
D = {}
for n, ((x0, x1, y0, y1), led, inat, ra, rb) in C['delar'].items():
    ruta = (xx >= x0) & (xx < x1) & (yy >= y0) & (yy < y1); djup = 1 if n[:3] == 'ear' else 7   # utom öronen: kroppens kontur följer inte med
    if n == 'leg-r' and namn == 'orjan': ruta &= ~((xx > 660) & (yy < 852))   # svansen
    o = storst(F & ~vidga(B, djup) & ruta)
    if n == 'tail' and namn == 'orjan': o = storst(vidga(krymp(o, 8), 8))
    rot = (kapsel(led, inat, ra, rb) < 0) & (vidga(B, djup + 1) | o)
    hel = nd.binary_closing(o | rot, iterations=6)
    farg = TAN if n[:4] != 'horn' else np.broadcast_to(fa[180:200, 290:310].mean((0, 1)), fa.shape)
    art = krymp(F & ruta & ~krymp(B, 14), 0)   # konsten får gå 14 px in under kroppens kant
    spara(n, hel, mjuk(farg, fa, storst(o | (hel & art & (n[:3] == 'ear'))), 5)); D[n] = list(led)
AY, L, r0, r1 = C['arm']
for n, s in (('arm-l', -1), ('arm-r', 1)):
    rad = np.nonzero(B[AY])[0]; p = np.array([rad[0] + 12 if s < 0 else rad[-1] - 12, AY], float); v = np.radians(50); u = np.array([s * np.cos(v), np.sin(v)])
    tl = ((xx - p[0]) * u[0] + (yy - p[1]) * u[1]) / (96 + r1); D[n] = [int(p[0]), AY]
    for typ in ('', '-fram', '-klapp'):
        d = kapsel(p - u * (45 if not typ else 0), p + u * 96, r0, r1); m = d < 0
        rgb = TAN
        if C['klov']: k = np.clip((tl - .80) * 60, 0, 1)[..., None]; rgb = rgb * (1 - k) + (np.array(C['klov']) + (TAN - TAN.mean((0, 1)))) * k
        rgb = konturerad(rgb, m, 1 if not typ else np.clip((tl - .3) / .25, 0, 1))
        spara(n + typ, m, rgb, None if not typ else np.clip((tl - .35) / .2, 0, 1))
        if typ == '-klapp':
            f = f'{UT}/{namn}-{n}{typ}.png'; im = np.array(Image.open(f)).astype(float); im[..., 3] *= np.clip((tl - .12) / .2, 0, 1); Image.fromarray(im.astype(np.uint8)).save(f)
tom = kropp
if C['nos']:
    x0, x1, y0, y1 = C['nos']; ljus = np.linalg.norm(fa - TAN.mean((0, 1)), axis=2) > 45
    nos = nd.binary_fill_holes(storst(nd.binary_closing(ljus & (xx > x0) & (xx < x1) & (yy > y0) & (yy < y1), iterations=3)))
    print('nos', np.nonzero(nos.any(0))[0][[0, -1]], np.nonzero(nos.any(1))[0][[0, -1]])
    a = np.clip(nd.gaussian_filter(nos.astype(float), 1.5), 0, 1); Image.fromarray(np.dstack([fa, a * 255]).astype(np.uint8)).save(f'{UT}/{namn}-nos.png', optimize=True)
    f = nd.gaussian_filter(vidga(nos, 12).astype(float), 4)[..., None]; tom = kropp * (1 - f) + TAN * f
spara('body-tom', B, tom); spara('body', B, kropp); spara('faceless', F, fa)
json.dump({'storlek': 1024, 'kropp': f'{UT}/{namn}-body.png', 'delar': {n: {'fil': f'{UT}/{namn}-{n}.png', 'vridpunkt': p} for n, p in D.items()}}, open(f'{namn}-rigg.json', 'w'), indent=2)
print(namn, 'figur', *[np.nonzero(F.any(i))[0][[0, -1]] for i in (0, 1)], 'kropp', *[np.nonzero(B.any(i))[0][[0, -1]] for i in (0, 1)], D)
