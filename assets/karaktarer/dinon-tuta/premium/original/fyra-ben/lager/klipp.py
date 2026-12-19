# Klipper Sannas lagrade pappersdocka (lager-sanna-1.png) i delar: huvud, kropp (med hals och taggar),
# två närmre ben, två bortre ben och svans. Gömda ytor fylls (cv2.inpaint) eller förlängs i delens färg.
import numpy as np, cv2, json
from PIL import Image
from scipy import ndimage
A = np.asarray(Image.open('lager-sanna-1.png').convert('RGB')).astype(np.uint8)
a = A.astype(int); H, W = a.shape[:2]; Y, X = np.mgrid[:H, :W]
r, g, b = a[..., 0], a[..., 1], a[..., 2]; sat = a.max(2) - a.min(2)
fig = ndimage.binary_fill_holes(sat > 25)
lab, n = ndimage.label(fig); s = ndimage.sum(fig, lab, range(1, n + 1)); fig = lab == (np.argmax(s) + 1)
mork = (g < 92) & (r - g > 60)

def rrekt(x0, x1, top, bot, rb=26):
    """ben: rund topp (halv ellips), raka sidor, rundade nedre hörn"""
    cx, rx = (x0 + x1) / 2, (x1 - x0) / 2; ry = rx * 0.62
    m = (X >= x0) & (X <= x1) & (Y >= top + ry) & (Y <= bot)
    m |= ((X - cx) / rx) ** 2 + ((Y - top - ry) / ry) ** 2 <= 1
    for hx in (x0 + rb, x1 - rb):
        hor = (np.abs(X - hx) >= 0) & (Y > bot - rb) & (((X < x0 + rb) & (hx == x0 + rb)) | ((X > x1 - rb) & (hx == x1 - rb)))
        m &= ~(hor & ((X - hx) ** 2 + (Y - (bot - rb)) ** 2 > rb ** 2))
    return m & fig

# huvudet: insidan (avgränsad av den mörka kanten) + kanten
inne = fig & ~ndimage.binary_dilation(mork, iterations=1)
il, _ = ndimage.label(inne); huvud_in = il == il[300, 700]
huvud = ndimage.binary_dilation(huvud_in, iterations=9) & fig & (Y < 490)
# närmre ben
bfram = rrekt(868, 1000, 772, 1000)
bbak = rrekt(1098, 1240, 748, 992)
# svansen: till höger om kroppens högra kant
svans = np.zeros_like(fig)
for y in range(590, 905):
    xs = np.nonzero(mork[y, 1180:1300])[0]
    if len(xs):
        kant = 1180 + xs.max()
        run = np.nonzero(~mork[y, kant:1300])[0]
        start = kant + (run[0] if len(run) else 0)
        svans[y, start:] = fig[y, start:]
svans &= (X > 1225)
svans = ndimage.binary_opening(svans, iterations=3); sl, sn = ndimage.label(svans); svans = sl == (np.argmax(ndimage.sum(svans, sl, range(1, sn + 1))) + 1)
svans = ndimage.binary_fill_holes(ndimage.binary_closing(svans, iterations=4)) & fig
# bortre ben (synliga delen under magen)
bort_f = fig & (X >= 745) & (X <= 866) & (Y >= 850) & ~bfram
bort_b = fig & (X >= 1028) & (X <= 1128) & (Y >= 906) & ~bbak & ~bfram
kropp = fig & ~huvud & ~bfram & ~bbak & ~svans & ~bort_f & ~bort_b
taggar_h = kropp & (Y < 430); kropp &= ~taggar_h
kl, kn = ndimage.label(ndimage.binary_opening(kropp, iterations=3)); kropp = kropp & (kl == (np.argmax(ndimage.sum(kropp, kl, range(1, kn + 1))) + 1))

def spara(namn, mask, bild=A):
    al = (ndimage.gaussian_filter(mask.astype(float), 0.7) * 255).astype(np.uint8)
    Image.fromarray(np.dstack([bild, al])).save(f'lager/{namn}.png')

# kroppen: fyll under de närmre benen (inom kroppen, ovanför magens underkant) och under hakan
fyll = ((bfram | bbak) & (Y < 884))
K = cv2.inpaint(A, (fyll * 255).astype(np.uint8), 9, cv2.INPAINT_TELEA)
# halsen fortsätter under huvudet: kolumnerna på rad 508 dras upp till rad 370
hals_k = np.zeros_like(fig)
for x in np.nonzero(kropp[508])[0]:
    if 690 < x < 900: hals_k[370:508, x] = True; K[370:508, x] = K[508, x]
hals_k &= fig
spara('kropp', kropp | fyll | hals_k, K)
# huvudet utan ansikte: ansiktszonen får en jämn yta (andragradsyta anpassad till huvudets färg) + papperskorn från pannan
hel = ndimage.binary_fill_holes(huvud_in)
inne14 = ndimage.binary_erosion(hel, iterations=14)
zon = inne14 & (Y > 258)
avvik = np.abs(a - cv2.medianBlur(A, 61).astype(int)).max(2)
fit = inne14 & (avvik < 10)
yy, xx = Y[fit] / 100.0, X[fit] / 100.0
M = np.stack([np.ones_like(xx), xx, yy, xx * xx, yy * yy, xx * yy], 1)
yz, xz = Y[zon] / 100.0, X[zon] / 100.0
Mz = np.stack([np.ones_like(xz), xz, yz, xz * xz, yz * yz, xz * yz], 1)
Hb = A.copy().astype(float)
lapp = a[205:255, 680:860].astype(float); lapp = lapp - cv2.GaussianBlur(lapp, (0, 0), 4)
lapp = np.concatenate([lapp, lapp[:, ::-1]], 1); lapp = np.concatenate([lapp, lapp[::-1]], 0)
brus = np.random.default_rng(7).normal(size=(H, W))
brus = 0.6 * ndimage.gaussian_filter(brus, (0.7, 5)) / ndimage.gaussian_filter(brus, (0.7, 5)).std() + 0.4 * ndimage.gaussian_filter(brus, 1) / ndimage.gaussian_filter(brus, 1).std()
korn = 0.55 * brus[..., None] * lapp.reshape(-1, 3).std(0)[None, None, :]
for c in range(3):
    k, *_ = np.linalg.lstsq(M, a[..., c][fit].astype(float), rcond=None)
    Hb[..., c][zon] = Mz @ k + korn[..., c][zon]
# mjuk övergång vid zonens kant
w = ndimage.gaussian_filter(zon.astype(float), 3)[..., None]
Hb = np.clip(Hb * w + a * (1 - w), 0, 255).astype(np.uint8)
drag_info = []
spara('huvud', huvud | taggar_h, Hb)
spara('huvud-ansikte', huvud)
spara('ben-fram', bfram); spara('ben-bak', bbak)
# bortre ben och svans: förläng roten i delens egen färg (gömd bakom kroppen)
def rot(mask, riktning, langd):
    B = A.copy(); m = mask.copy()
    if riktning == 'upp':
        ys = np.nonzero(mask.any(1))[0]; y0 = ys.min() + 4
        for y in range(y0 - langd, y0): m[y] = mask[y0]; B[y] = A[y0]
    else:  # vänster
        for y in np.nonzero(mask.any(1))[0]:
            xs = np.nonzero(mask[y])[0]; x0 = xs.min() + 4
            m[y, x0 - langd:x0] = True; B[y, x0 - langd:x0] = A[y, x0]
    return m, B
for namn, mask in [('bort-fram', bort_f), ('bort-bak', bort_b)]:
    m, B = rot(mask, 'upp', 70); spara(namn, m, B)
m, B = rot(svans, 'vanster', 60); m = ndimage.binary_dilation(m, iterations=6) & (fig | m); spara('svans', m, B)
json.dump({'drag': drag_info}, open('lager/matt.json', 'w'))
# kontroll: delarna i färg ovanpå bilden
ov = a.copy().astype(float)
for mask, c in [(huvud, (0, 120, 255)), (bfram, (255, 200, 0)), (bbak, (0, 200, 0)), (svans, (160, 0, 200)), (bort_f, (0, 200, 200)), (bort_b, (200, 100, 0))]:
    ov[mask] = ov[mask] * 0.45 + np.array(c) * 0.55
Image.fromarray(ov.astype(np.uint8)).crop((500, 100, 1480, 1020)).resize((735, 690)).save('lager/kontroll.png')
print(drag_info)
