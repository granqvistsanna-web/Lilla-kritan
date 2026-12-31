#!/usr/bin/env python3
"""Mäter detaljstrecken ur fikapausens tre bilder (huset på ben, den röda båten, stolpen), i den förminskade bildens pixlar:
python3 fika/detaljer.py  ->  fika/detaljer.json, som fika/bygg.py läser. Bredderna här ska vara samma som i bygg.py."""
import numpy as np, json, sys
from PIL import Image
from scipy import ndimage as nd
from pathlib import Path
L = Path(__file__).resolve().parents[1] / 'lager'
def las(n, bredd):
    im = Image.open(f'{L}/syd-{n}.png').convert('RGBA'); im = im.resize((bredd, round(im.height * bredd / im.width)), Image.LANCZOS); a = np.asarray(im).astype(float); return a, a[..., 3] > 128
def bana(p, slat=True):
    """mjuk kurva genom punkterna (Catmull-Rom som kubiska bitar)"""
    p = [np.array(q, float) for q in p]; d = f'M {p[0][0]:.0f} {p[0][1]:.0f}'
    for i in range(len(p) - 1):
        a, b, c, e = p[max(i - 1, 0)], p[i], p[i + 1], p[min(i + 2, len(p) - 1)]; c1 = b + (c - a) / 6; c2 = c - (e - b) / 6
        d += f' C {c1[0]:.0f} {c1[1]:.0f} {c2[0]:.0f} {c2[1]:.0f} {c[0]:.0f} {c[1]:.0f}'
    return d
def rundruta(x0, y0, x1, y1, r):
    k = 0.55 * r
    return (f'M {x0 + r:.0f} {y0:.0f} L {x1 - r:.0f} {y0:.0f} C {x1 - r + k:.0f} {y0:.0f} {x1:.0f} {y0 + r - k:.0f} {x1:.0f} {y0 + r:.0f} L {x1:.0f} {y1 - r:.0f} C {x1:.0f} {y1 - r + k:.0f} {x1 - r + k:.0f} {y1:.0f} {x1 - r:.0f} {y1:.0f} '
            f'L {x0 + r:.0f} {y1:.0f} C {x0 + r - k:.0f} {y1:.0f} {x0:.0f} {y1 - r + k:.0f} {x0:.0f} {y1 - r:.0f} L {x0:.0f} {y0 + r:.0f} C {x0:.0f} {y0 + r - k:.0f} {x0 + r - k:.0f} {y0:.0f} {x0 + r:.0f} {y0:.0f}')
def cirkel(cx, cy, r):
    k = 0.5523 * r; return f'M {cx:.0f} {cy - r:.0f} C {cx + k:.0f} {cy - r:.0f} {cx + r:.0f} {cy - k:.0f} {cx + r:.0f} {cy:.0f} C {cx + r:.0f} {cy + k:.0f} {cx + k:.0f} {cy + r:.0f} {cx:.0f} {cy + r:.0f} C {cx - k:.0f} {cy + r:.0f} {cx - r:.0f} {cy + k:.0f} {cx - r:.0f} {cy:.0f} C {cx - r:.0f} {cy - k:.0f} {cx - k:.0f} {cy - r:.0f} {cx:.0f} {cy - r:.0f}'
def bitar(m, minst):
    lab, n = nd.label(m); ut = []
    for i in range(1, n + 1):
        ys, xs = np.nonzero(lab == i)
        if len(ys) >= minst: ut.append((xs.min(), ys.min(), xs.max(), ys.max(), xs.mean(), ys.mean(), len(ys), lab == i))
    return sorted(ut, key=lambda b: b[4])
UT = {}
# ---- huset: snökanten, bandet och de fyra fönstren
a, al = las('hus', 1000); r, g, b = a[..., 0], a[..., 1], a[..., 2]; H, W = al.shape
vit = al & (b > 185) & (r > 150) & (np.mgrid[:H, :W][0] < 0.33 * H); orange = al & (r > 200) & (b < 140) & (g > 110) & (g < 200); gul = al & (r > 220) & (g > 220) & (b < 200) & (b > 110)
fonster = [q for q in bitar(nd.binary_opening(gul, iterations=2), 800) if q[1] > 0.2 * H and q[3] < 0.6 * H]
print('hus', (W, H), 'fönster', [(q[0], q[1], q[2], q[3]) for q in fonster])
d = [rundruta(q[0] - 4, q[1] - 4, q[2] + 4, q[3] + 4, 0.3 * (q[2] - q[0])) for q in fonster]
snow = nd.binary_opening(vit, iterations=3); lab, n = nd.label(snow); stor = lab == 1 + np.argmax(nd.sum(snow, lab, range(1, n + 1)))
xs = np.arange(W); har = stor.any(0); under = np.where(har, H - 1 - np.argmax(stor[::-1], 0), 0); x0, x1 = np.nonzero(har)[0][[0, -1]]
px = np.linspace(x0 + 40, x1 - 40, 9).astype(int); under = nd.gaussian_filter1d(under.astype(float), 8); d.insert(0, bana([(x, under[x]) for x in px]))
mork = al & (r > 200) & (g < 140) & (b < 90); mb = nd.binary_opening(mork, iterations=3); ys, xs_ = np.nonzero(mb & (np.mgrid[:H, :W][0] > 0.4 * H) & (np.mgrid[:H, :W][0] < 0.62 * H))
yband = np.percentile(ys, 4); kropp = np.nonzero(al[int(yband)])[0]; d.insert(1, f'M {kropp[0] + 14} {yband:.0f} L {kropp[-1] - 14} {yband:.0f}'); print('band y', yband, 'snö under', under[px].round())
UT['hus'] = d
# ---- båten: relingen (hyttens fot), randen, fönstren, skorstenens band
a, al = las('bat', 1050); r, g, b = a[..., 0], a[..., 1], a[..., 2]; H, W = al.shape; Y, X = np.mgrid[:H, :W]
rod = al & (r > 170) & (g < 110) & (b < 110); vit = al & (r > 200) & (g > 200) & (b > 200); bla = al & (b > 180) & (r < 170); gulm = al & (r > 200) & (g > 150) & (b < 120)
fon = [q for q in bitar(nd.binary_opening(bla, iterations=2), 300)]; print('båt', (W, H), 'fönster', [(round(q[4]), round(q[5]), q[2] - q[0]) for q in fon])
d = [cirkel(q[4], q[5], 0.5 * ((q[2] - q[0]) + (q[3] - q[1])) / 2 + 3) for q in fon]
hytt = nd.binary_opening(vit & (Y < 0.62 * H), iterations=3); lab, n = nd.label(hytt); hytt = lab == 1 + np.argmax(nd.sum(hytt, lab, range(1, n + 1)))
har = hytt.any(0); fotl = np.where(har, H - 1 - np.argmax(hytt[::-1], 0), 0).astype(float); hx = np.nonzero(har)[0]; fotl = nd.gaussian_filter1d(fotl, 5)
px = np.linspace(hx[0] + 6, hx[-1] - 6, 7).astype(int); reling = bana([(x, fotl[x]) for x in px]); print('hyttens fot', [(x, round(fotl[x])) for x in px])
rand = nd.binary_opening(vit & (Y > 0.5 * H), iterations=2); lab, n = nd.label(rand); rand = lab == 1 + np.argmax(nd.sum(rand, lab, range(1, n + 1))); har = rand.any(0); rx = np.nonzero(har)[0]
mitt = np.array([np.nonzero(rand[:, x])[0].mean() if har[x] else 0 for x in range(W)]); px = np.linspace(rx[0] + 8, rx[-1] - 8, 6).astype(int); randen = bana([(x, mitt[x]) for x in px])
sk = nd.binary_opening(gulm, iterations=3); ys, xs_ = np.nonzero(sk); sx0, sx1, sy0 = xs_.min(), xs_.max(), ys.min(); yb = sy0 + 0.23 * (ys.max() - sy0); rad = np.nonzero(sk[int(yb)])[0]; band = f'M {rad[0] + 3} {yb:.0f} L {rad[-1] - 3} {yb:.0f}'
# hyttens framkant och tak ligger i ytterkonturen; skorstenens fot mot hytten är en egen linje
UT['bat'] = [reling, randen, *d, band]
# ---- stolpen: kulans underkant, ränderna, snöhögens topp, blänket
a, al = las('stolpe', 600); r, g, b = a[..., 0], a[..., 1], a[..., 2]; H, W = al.shape; Y, X = np.mgrid[:H, :W]
bredd = al.sum(1); kula_y = np.nonzero(bredd > 0.6 * bredd.max())[0]; ky0, ky1 = kula_y[0], kula_y[np.nonzero(np.diff(kula_y) > 3)[0][0]] if (np.diff(kula_y) > 3).any() else kula_y[-1]
smal = np.nonzero((bredd < 0.45 * bredd[:ky1].max()) & (np.arange(H) > ky0 + 50))[0]; hals = smal[0]; rad = np.nonzero(al[hals + 12])[0]; sx0, sx1 = rad[0], rad[-1]; cx = (sx0 + sx1) / 2
rodp = al & (r > 170) & (g < 120) & (b < 120) & (X > sx0 - 2) & (X < sx1 + 2); hog_y = np.nonzero((bredd > 1.6 * (sx1 - sx0)) & (np.arange(H) > hals + 60))[0][0]
print('stolpe', (W, H), 'hals', hals, 'stolpe x', sx0, sx1, 'högens topp', hog_y, 'kulan', ky0, ky1)
kr = (np.nonzero(al[(ky0 + hals) // 2])[0]); kcx, kcy, krad = (kr[0] + kr[-1]) / 2, (ky0 + hals) / 2, (kr[-1] - kr[0]) / 2
d = [f'M {sx0 - 2:.0f} {hals + 3:.0f} C {sx0 + 20:.0f} {hals + 16:.0f} {sx1 - 20:.0f} {hals + 16:.0f} {sx1 + 2:.0f} {hals + 3:.0f}']
band = bitar(nd.binary_opening(rodp & (Y > hals + 4) & (Y < hog_y + 30), iterations=2), 400); band = sorted(band, key=lambda q: q[5]); print('röda band', [(q[0], q[1], q[2], q[3]) for q in band])
for q in band:
    m = q[7]; kol = np.nonzero(m.any(0))[0]; v, h = kol[:max(3, len(kol) // 6)], kol[-max(3, len(kol) // 6):]
    for kant in (0, 1):      # övre och undre kanten av varje rött band
        f = (lambda x: np.nonzero(m[:, x])[0][0]) if kant == 0 else (lambda x: np.nonzero(m[:, x])[0][-1])
        ya, yb_ = np.mean([f(x) for x in v]), np.mean([f(x) for x in h])
        if hals + 10 < min(ya, yb_) and max(ya, yb_) < hog_y - 4: d.append(f'M {sx0 + 3:.0f} {ya:.0f} L {sx1 - 3:.0f} {yb_:.0f}')
hog = np.nonzero(al[hog_y + 30])[0]; d.append(f'M {sx0 - 26:.0f} {hog_y + 22:.0f} C {sx0 - 6:.0f} {hog_y + 2:.0f} {sx1 + 6:.0f} {hog_y + 2:.0f} {sx1 + 26:.0f} {hog_y + 22:.0f}')
# blänket: en båge nere till höger i kulan och en liten uppe till vänster
import math
bage = lambda a0, a1, rr: bana([(kcx + rr * krad * math.cos(math.radians(v)), kcy + rr * krad * math.sin(math.radians(v))) for v in np.linspace(a0, a1, 5)])
d += [bage(15, 80, 0.72), bage(200, 245, 0.74)]
UT['stolpe'] = d; print('kulan', round(kcx), round(kcy), round(krad))
json.dump(UT, open(Path(__file__).with_name('detaljer.json'), 'w'), indent=1); print({k: len(v) for k, v in UT.items()})
