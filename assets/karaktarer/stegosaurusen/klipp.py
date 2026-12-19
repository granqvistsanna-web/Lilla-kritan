# Första dockan: klipper stegosaurusen ur Sannas helbild (original/hel-sanna-1.jpg, 1024²) i lager för docka.js,
# i samma ruta som bilden. Byts mot egna Flow-lager per del när de finns (prompter.md).
#   python3 klipp.py      (numpy, scipy, PIL, cv2)
# Kör sedan ben-rot.py: benens långa rötter i egen färg och de bortre benen (riggen stego-docka.js läser dem).
# Delar: kropp (utan plattor, huvud, svans och ben; magen lagad där de närmre benen låg), huvud (ögat och munnen bortmålade,
# de ritas i kod), svans, ben-nara-fram, ben-nara-bak (med rot upp bakom magen), platta-1 … platta-6 (rot ner bakom ryggen).
# Delarna delas längs bildens egna konturer (mörka linjer). Huvud och svans sitter med RUND LED: delen och kroppen delar en
# cirkel kring vridpunkten, så inget glipar och inget sticker ut när delen vrids.
import numpy as np, cv2, json
from PIL import Image
from scipy import ndimage
from scipy.interpolate import PchipInterpolator

A = np.asarray(Image.open('original/hel-sanna-1.jpg').convert('RGB')).astype(float)
H, W = A.shape[:2]; Y, X = np.mgrid[:H, :W]
ss = lambda v, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
storst = lambda m: (lambda l, n: l == np.argmax(ndimage.sum(m, l, range(1, n + 1))) + 1)(*ndimage.label(m))
fig = ndimage.binary_opening(storst(ndimage.binary_fill_holes((A.max(2) - A.min(2)) > 30)), iterations=1)

# ren ytterkant utan vit bård (som lager2/lyft.py)
m = ndimage.binary_dilation(fig, iterations=1); band = m & ~ndimage.binary_erosion(m, iterations=4)
vit = np.median(A[~ndimage.binary_dilation(m, iterations=40)], axis=0)
al = np.where(m, 1.0, 0.0); al[band] = np.clip((vit.min() - A.min(2)) / 95.0, 0, 1)[band]
al = ndimage.gaussian_filter(al, 0.35) * m
RGB = A.copy(); k = np.maximum(al, 1e-3)[..., None]; RGB[band] = np.clip((A[band] - (1 - k[band]) * vit) / k[band], 0, 255)

# ---- ytor mellan konturerna ----
linje = fig & (A[..., 0] < 222)
yl, yn = ndimage.label(fig & ~linje)
area = ndimage.sum(np.ones(yl.shape), yl, range(1, yn + 1)); mitt = ndimage.center_of_mass(np.ones(yl.shape), yl, range(1, yn + 1))
rg = ndimage.mean(A[..., 0] - A[..., 1], yl, range(1, yn + 1))
stora = [i + 1 for i in range(yn) if area[i] > 1500]
kroppK = yl == max(stora, key=lambda i: area[i - 1])                                   # kropp + huvud + svans + närmre ben
plattK = sorted([i for i in stora if rg[i - 1] < 55 and mitt[i - 1][0] < 540], key=lambda i: mitt[i - 1][1])   # gula ytor ovanför ryggen
bortK = [i for i in stora if rg[i - 1] >= 55 and area[i - 1] < 20000]                # bortre benen (egna ytor under magen)
assert len(plattK) == 6 and len(bortK) == 2, (len(plattK), len(bortK))
gul = linje & ((A[..., 0] - A[..., 1]) < 62)                                           # plattornas egen kontur (kroppens är rödare)
plattor = [ndimage.binary_fill_holes(ndimage.binary_dilation(yl == i, iterations=8) & ((yl == i) | gul)) for i in plattK]
PL = np.any(plattor, axis=0)
bort = np.any([ndimage.binary_dilation(yl == i, iterations=1) for i in bortK], axis=0)
utanP = fig & ~PL
utanP &= ndimage.binary_dilation(storst(ndimage.binary_opening(utanP, iterations=3)), iterations=4)   # utan plattkanternas rester
F = np.dstack([RGB, al * ndimage.gaussian_filter(utanP.astype(float), 0.6)])           # figuren utan plattor

# ---- magens underkant (kurvan cy): mätt där den syns, dragen mjukt bakom de närmre benen ----
kropp0 = ndimage.binary_dilation(kroppK, iterations=6) & utanP & ~bort
botten = np.array([np.nonzero(kropp0[:, x])[0].max() if kropp0[:, x].any() else 0 for x in range(W)])
BENF, BENB = (378, 492), (582, 742)                                                    # de närmre benens kolumner
xs = [x for x in range(258, 916, 4) if not (383 <= x <= 488 or 588 <= x <= 720)]
cy = PchipInterpolator(xs, ndimage.median_filter(botten, 5)[xs])(np.clip(np.arange(W), 258, 915))
topp = np.array([np.nonzero(utanP[:, x])[0].min() if utanP[:, x].any() else H for x in range(W)])

# ---- kroppen lagas där de närmre benen låg: i kurvans koordinater (höjd d över underkanten) speglas kroppen in från båda sidor ----
def prov(buf, xk, d):   # buf vid kolumn xk, höjden d över kurvan (förmultiplicerad RGBA)
    yk = np.interp(xk, np.arange(W), cy) - d
    return np.dstack([ndimage.map_coordinates(buf[..., c], [yk, xk], order=1, mode='nearest') for c in range(4)])
def laga(buf, xa, xb, Dx):
    pm = buf.copy(); pm[..., :3] *= pm[..., 3:]                                         # förmultiplicerad, alfa 0–1
    xr = np.arange(xa, xb + 1); D = int(max(Dx(xr))) + 2
    xg, dg = np.meshgrid(xr.astype(float), np.arange(-3, D).astype(float))
    def kalla(xk):
        v = prov(pm, xk, dg); hojd = np.interp(xk, np.arange(W), cy - topp)
        return v, (dg < hojd - 14) * 1.0                                               # inte källans egen ryggkontur
    (vl, gl), (vh, gh) = kalla(2 * xa - xg - 1), kalla(2 * xb - xg + 1)
    w = ss(xg, xa, xb); wl, wh = (1 - w) * gl * vl[..., 3] + 1e-6, w * gh * vh[..., 3] + 1e-6
    ny = (vl * wl[..., None] + vh * wh[..., None]) / (wl + wh)[..., None]
    t = ss(dg, Dx(xg) - 25, Dx(xg))                                                    # mjuk övergång till den riktiga kroppen upptill
    yt = np.round(np.interp(xg, np.arange(W), cy) - dg).astype(int); xi = xg.astype(int)
    gam = pm[yt, xi]; ut = ny * (1 - t[..., None]) + gam * t[..., None]
    ut[..., 3] = np.where(dg < -1.5, 0, ut[..., 3] * ss(dg, -1.5, 0.5))                # underkanten: mjuk kant vid kurvan
    pm[yt, xi] = ut
    pm[..., :3] /= np.maximum(pm[..., 3:], 1e-3); return pm
Fn = F.copy()
Fn = laga(Fn, *BENF, lambda x: 85 + 0 * x)
Fn = laga(Fn, *BENB, lambda x: np.interp(x, [582, 625, 742], [150, 150, 75]))
overK = Y <= cy[None, :] + 0.5                                                          # ovanför magens underkant
kroppA = Fn[..., 3] * (Y <= cy[None, :] + np.where((X >= BENF[0]) & (X <= BENF[1]) | (X >= BENB[0]) & (X <= BENB[1]), 2, 0.5))

# ---- runda leder: huvud och svans ----
HUVUD, SVANS = (306, 556, 68), (770, 582, 60)                                          # vridpunkt och ledens radie
def led(c, sida):   # sida = -1: delen ligger till vänster om leden, +1: till höger. Ger (delens alfa, kroppens gräns).
    r = np.hypot(X - c[0], Y - c[1]); ute = (X - c[0]) * sida > 0
    return np.where(ute, 1.0, 1 - ss(r, c[2] - 18, c[2] - 2)), ~ute | (r <= c[2] - 5)
hA, kH = led(HUVUD, -1); sA, kS = led(SVANS, 1)
huvudA = F[..., 3] * hA * (overK | (X < 262)); svansA = F[..., 3] * sA * overK * (X > SVANS[0] - SVANS[2])
kroppA = kroppA * kH * kS * (X > HUVUD[0] - HUVUD[2]) * (X < SVANS[0] + SVANS[2])

# ---- ansiktet bort ur huvudet (ögat och munnen ritas i kod; kinden och näsborren står kvar) ----
OGA = (198, 519, 11, 16)
inre = ndimage.binary_erosion(fig, iterations=9) & (X > 110) & (X < 222) & (Y > 480) & (Y < 605)
mork = inre & (((A.max(2) < 140) & (np.hypot(X - OGA[0], Y - OGA[1]) < 30)) | (linje & (Y > 556)))   # ögat och munnens linje
bort8 = ndimage.binary_dilation(ndimage.binary_fill_holes(mork), iterations=5).astype(np.uint8) * 255
huvudRGB = cv2.inpaint(RGB.astype(np.uint8), bort8, 6, cv2.INPAINT_TELEA).astype(float)
korn = ndimage.gaussian_filter(np.random.RandomState(1).randn(H, W), 0.8) * 5.0         # lite kritkorn över det lagade
huvudRGB = np.where(bort8[..., None] > 0, np.clip(huvudRGB + korn[..., None], 0, 255), RGB)

# ---- benen: det närmre benet under magen + roten ovanför (bildens egna pixlar, göms bakom kroppen) ----
dK, dB = ndimage.distance_transform_edt(~kroppK), ndimage.distance_transform_edt(~np.any([yl == i for i in bortK], axis=0))
egen = (dK <= 7) & (dK <= dB + 4)                                                       # det närmre benets yta och kontur, inte det bortre benets
def ben(x0, x1, rot):
    return F[..., 3] * ((X >= x0) & (X <= x1) & egen) * ss(Y, cy[None, :] - rot, cy[None, :] - rot + 14)
# ---- plattorna: rot 34 px in bakom ryggen i plattans egen färg ----
def platta(i):
    p = plattor[i]; idx = ndimage.distance_transform_edt(yl != plattK[i], return_distances=False, return_indices=True)
    rot = ndimage.binary_dilation(p, iterations=34) & utanP & ~p
    rgb = np.where(rot[..., None], RGB[idx[0], idx[1]], RGB)
    a = np.maximum(al * ndimage.gaussian_filter(p.astype(float), 0.6), ndimage.gaussian_filter(rot.astype(float), 1.2) * rot)
    fot = ndimage.binary_dilation(p, iterations=3) & utanP; fy, fx = np.nonzero(fot)
    return rgb, a, [round(float(fx.mean())), round(float(fy.mean()))]

def spara(namn, rgb, a):
    Image.fromarray(np.dstack([np.clip(rgb, 0, 255), np.clip(a, 0, 1) * 255]).astype(np.uint8)).save(namn + '.png')
    ys, xs_ = np.nonzero(a > 0.03); return [int(xs_.min()), int(ys.min()), int(xs_.max()), int(ys.max())]
ut = {'storlek': [W, H], 'huvud': HUVUD, 'svans': SVANS, 'oga': OGA, 'ruta': {}, 'plattfot': []}
ut['ruta']['kropp'] = spara('kropp', Fn[..., :3], kroppA)
ut['ruta']['huvud'] = spara('huvud', huvudRGB, huvudA)
ut['ruta']['svans'] = spara('svans', RGB, svansA)
ut['ruta']['ben-nara-fram'] = spara('ben-nara-fram', RGB, ben(383, 489, 70))
ut['ruta']['ben-nara-bak'] = spara('ben-nara-bak', RGB, ben(588, 731, 85))
for i in range(6):
    rgb, a, fot = platta(i); ut['ruta'][f'platta-{i + 1}'] = spara(f'platta-{i + 1}', rgb, a); ut['plattfot'].append(fot)
ut['mage'] = [[x, round(float(cy[x]), 1)] for x in range(250, 880, 10)]
json.dump(ut, open('lager.json', 'w'), indent=1); print(json.dumps(ut))
