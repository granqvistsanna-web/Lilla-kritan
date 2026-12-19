# Första dockan: klipper flygödlan ur Sannas helbild (original/hel-sanna-2.jpg, 1024²) i lager för docka.js,
# i samma ruta som bilden. Byts mot egna Flow-lager per del när de finns (prompter.md).
#   python3 klipp.py      (numpy, scipy, PIL, cv2)
# Delar: kropp (med fötter och svans), huvud (kam och övernäbb, ögat bortmålat: det ritas i kod), kake (undernäbben, kan öppnas),
# vinge (den närmre; den bortre är samma vinge spegelvänd och mörkare i docka.js tills den har ett eget lager).
# Delarna delas längs bildens egna konturer plus fyra snitt där ingen kontur finns (hals, axel, rygg, käke).
# Huvud och vinge sitter med RUND LED: delen och kroppen delar en cirkel kring vridpunkten, så inget glipar när delen vrids.
import numpy as np, cv2, json
from PIL import Image
from scipy import ndimage

A = np.asarray(Image.open('original/hel-sanna-2.jpg').convert('RGB')).astype(float)
H, W = A.shape[:2]; Y, X = np.mgrid[:H, :W]
ss = lambda v, a, b: (lambda t: t * t * (3 - 2 * t))(np.clip((v - a) / (b - a), 0, 1))
storst = lambda m: (lambda l, n: l == np.argmax(ndimage.sum(m, l, range(1, n + 1))) + 1)(*ndimage.label(m))
fig = ndimage.binary_opening(storst(ndimage.binary_fill_holes((A.max(2) - A.min(2)) > 30)), iterations=1)
m = ndimage.binary_dilation(fig, iterations=1); band = m & ~ndimage.binary_erosion(m, iterations=4)   # ren ytterkant (som lager2/lyft.py)
vit = np.median(A[~ndimage.binary_dilation(m, iterations=40)], axis=0)
al = np.where(m, 1.0, 0.0); al[band] = np.clip((vit.min() - A.min(2)) / 95.0, 0, 1)[band]
al = ndimage.gaussian_filter(al, 0.35) * m
RGB = A.copy(); k = np.maximum(al, 1e-3)[..., None]; RGB[band] = np.clip((A[band] - (1 - k[band]) * vit) / k[band], 0, 255)

# ---- ytor mellan konturerna, plus snitten ----
HALS, AXEL = [(500, 498), (408, 548)], [(505, 505), (548, 558)]
SNITT = [HALS, AXEL, [(548, 558), (605, 572), (662, 602)], [(367, 487), (412, 548)]]   # hals, axel, ryggen under vingen, käken
linje = fig & (A[..., 0] < 215); sp = np.zeros((H, W), np.uint8)
for s in SNITT: cv2.polylines(sp, [np.array(s)], False, 1, 3)
yl, yn = ndimage.label(fig & ~linje & (sp == 0))
FRO = {'huvud': [(440, 380)], 'kake': [(300, 528)], 'kropp': [(480, 640), (565, 752)], 'vinge': [(760, 430)], 'bort': [(208, 400), (369, 568)]}
karna = {n: np.any([yl == yl[y, x] for x, y in pts], axis=0) for n, pts in FRO.items()}
for n, pts in FRO.items(): assert all(yl[y, x] > 0 for x, y in pts), n
avst = {n: ndimage.distance_transform_edt(~k_) for n, k_ in karna.items()}
narmast = np.argmin(np.stack(list(avst.values())), axis=0); namn = list(karna)
def del_(n, kant=7):   # delens yta + konturerna intill (delade med grannen), aldrig in i en annan dels yta
    andra = np.any([karna[o] for o in karna if o != n], axis=0)
    return fig & ~andra & ((narmast == namn.index(n)) | (avst[n] <= kant))
D = {n: del_(n) for n in ['huvud', 'kake', 'kropp', 'vinge']}

# ---- runda leder ----
mittp = lambda s: ((s[0][0] + s[1][0]) / 2, (s[0][1] + s[1][1]) / 2)
LED = {'huvud': (*mittp(HALS), 58), 'vinge': (*mittp(AXEL), 40)}
def led(egen, c):   # delen: sin yta + kroppens yta inom cirkeln (tonas ut mot cirkelns kant); kroppen: + delens yta inom cirkeln
    r = np.hypot(X - c[0], Y - c[1])
    return np.maximum(egen * 1.0, D['kropp'] * (1 - ss(r, c[2] - 16, c[2] - 2))), egen & (r <= c[2] - 5)
mjuk = lambda m_: ndimage.gaussian_filter(m_ * 1.0, 0.6)
huvudA, hK = led(D['huvud'] | D['kake'], LED['huvud']); vingeA, vK = led(D['vinge'], LED['vinge'])
huvudA = huvudA * ~(karna['kake'] & ~D['huvud'])                                      # undernäbben är en egen del
kakeA = D['kake'] | (ndimage.binary_dilation(D['kake'], iterations=12) & D['huvud'] & (X > 330))   # roten in under kinden
kroppA = D['kropp'] | hK | vK

# ---- ögat bort (ritas i kod); kinden, näsborren och näbbens linje står kvar ----
OGA = (396, 439, 17, 24)
mork = ndimage.binary_erosion(fig, iterations=9) & (A.max(2) < 150) & (np.hypot(X - OGA[0], Y - OGA[1]) < 40)
bort8 = ndimage.binary_dilation(ndimage.binary_fill_holes(mork), iterations=5).astype(np.uint8) * 255
lagad = cv2.inpaint(RGB.astype(np.uint8), bort8, 6, cv2.INPAINT_TELEA).astype(float)
korn = ndimage.gaussian_filter(np.random.RandomState(1).randn(H, W), 0.8) * 5.0
huvudRGB = np.where(bort8[..., None] > 0, np.clip(lagad + korn[..., None], 0, 255), RGB)

def spara(n, rgb, a):
    a = al * mjuk(a); Image.fromarray(np.dstack([np.clip(rgb, 0, 255), np.clip(a, 0, 1) * 255]).astype(np.uint8)).save(n + '.png')
    ys, xs = np.nonzero(a > 0.03); return [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]
ut = {'storlek': [W, H], 'led': LED, 'oga': OGA, 'ruta': {}}
for n, rgb, a in [('kropp', RGB, kroppA), ('huvud', huvudRGB, huvudA), ('kake', RGB, kakeA), ('vinge', RGB, vingeA)]: ut['ruta'][n] = spara(n, rgb, a)
json.dump(ut, open('lager.json', 'w'), indent=1); print(json.dumps(ut))
