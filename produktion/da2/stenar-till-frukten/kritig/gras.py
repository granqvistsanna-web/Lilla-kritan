# Kritgräs till kritprovet, en kopia av akvarell/gras.py (Sanna 21/12: "add in edits frm akvarell video invl the little crayon grass"). Ur akvarellprovet (Sanna 21/12, feedback 0:09: "make tree more blended with some small crayon grass strokes at bottom,
# and also some crayon detail strokes at grass all over, not overdone").
#  - palmens fot: små tuvor i vaxkrita och en svag grön lavyr över stammens nederkant, i palm.png och palm-utan-klase.png (samma pixlar)
#  - tuvor till ängen: gras-1..6.png, kort som står på marken och vänder sig mot kameran (index.html, &akvarell och &kritig)
# Kritan: strån som smala, lätt böjda drag; papperets tänder bryter draget (fast brus), så det ser ut som krita, inte tusch.
# Anropas sist i bygg.py (palmen skrivs om där), eller ensam: python3 kritig/gras.py
import json, os
import numpy as np
from PIL import Image
from scipy import ndimage
HAR = os.path.dirname(os.path.abspath(__file__))
P = lambda f: os.path.join(HAR, f)
FARGER = [(122, 134, 78), (140, 150, 88), (98, 112, 64), (168, 172, 104)]   # den brunare ängens olivgröna (ANG_MAL i bygg.py), mörkare och en ljusare

def tander(h, w, seed):   # papperets tänder: fast brus, grovt + fint
    r = np.random.default_rng(seed)
    g = ndimage.gaussian_filter(r.random((h, w)), 1.1) * 0.6 + ndimage.gaussian_filter(r.random((h, w)), 0.5) * 0.4
    g = (g - g.min()) / (g.max() - g.min() + 1e-9)
    return np.clip((g - 0.22) / 0.4, 0, 1)

def tuva(rgba, bx, by, hojd, r, n=None, farg=None):   # strån ur en punkt (bx, by = foten), i bildens pixlar
    H, W = rgba.shape[:2]; n = n or r.integers(5, 9)
    for i in range(n):
        f = np.array(farg or FARGER[r.integers(len(FARGER))], float) / 255
        lut = (i - (n - 1) / 2) * 0.13 + r.normal(0, 0.08)          # lutning åt sidan
        L = hojd * r.uniform(0.5, 1.0); bred = max(1.4, hojd * r.uniform(0.022, 0.032)); x0 = bx + r.normal(0, hojd * 0.12)
        pts = [(x0 + lut * L * s + 0.25 * lut * L * s * s, by - L * s) for s in np.linspace(0, 1, 90)]
        xs, ys = [p[0] for p in pts], [p[1] for p in pts]   # bara rutan runt strået
        X0, X1, Y0, Y1 = max(0, int(min(xs) - bred - 3)), min(W, int(max(xs) + bred + 4)), max(0, int(min(ys) - bred - 3)), min(H, int(max(ys) + bred + 4))
        if X1 <= X0 or Y1 <= Y0: continue
        yy, xx = np.mgrid[Y0:Y1, X0:X1]; m = np.zeros(yy.shape)
        for k, (px, py) in enumerate(pts):
            rad = bred * (1 - 0.6 * k / len(pts))               # smalnar mot toppen
            m = np.maximum(m, np.clip(1 - (np.sqrt((xx - px) ** 2 + (yy - py) ** 2) - rad) / 1.2, 0, 1))
        a = m * r.uniform(0.6, 0.85); v = rgba[Y0:Y1, X0:X1]
        v[..., :3] = v[..., :3] * (1 - a[..., None]) + f * a[..., None]
        v[..., 3] = np.maximum(v[..., 3], a)

def krita(rgba, seed):   # papperets tänder bryter dragen (bara där det finns krita)
    t = tander(*rgba.shape[:2], seed); rgba[..., 3] *= 0.35 + 0.65 * t

# tuvorna till ängen
r = np.random.default_rng(7)
for i in range(6):
    W, H = 220, 150; g = np.zeros((H, W, 4))
    for j in range(r.integers(2, 4)): tuva(g, W / 2 + r.normal(0, 30), H - 8, H * r.uniform(0.55, 0.85), r)
    krita(g, 100 + i)
    Image.fromarray((np.clip(g, 0, 1) * 255).astype(np.uint8)).save(P(f'gras-{i + 1}.png'))

# palmens fot: tuvor längs stammens nederkant, en svag grön lavyr som tonar in stammen i gräset
M = json.load(open(P('matt.json'))); fx, fy = M['palm']['fot']
for fil in ['palm.png', 'palm-utan-klase.png']:
    ren = P(fil.replace('.png', '-utan-gras.png'))   # palmen utan gräs (bygg.py tar bort den när den skriver nya palmer), så att skriptet kan köras om
    if not os.path.exists(ren): Image.open(P(fil)).save(ren)
    im = np.asarray(Image.open(ren).convert('RGBA')).astype(float) / 255; H, W = im.shape[:2]
    rader = [np.nonzero(im[y, :, 3] > 0.5)[0] for y in range(H - 140, H)]; rad = max(rader, key=len)   # stammens fot: den bredaste raden längst ner
    x0, x1 = rad.min(), rad.max(); sb = x1 - x0
    yy, xx = np.mgrid[:H, :W]
    lav = np.clip(1 - ((xx - (x0 + x1) / 2) / (sb * 0.95)) ** 2 - ((yy - H) / (sb * 0.42)) ** 2, 0, 1) ** 1.5 * 0.55
    lav = ndimage.gaussian_filter(lav, 6) * (im[..., 3] > 0.5)
    im[..., :3] = im[..., :3] * (1 - lav[..., None]) + np.array([160, 168, 108]) / 255 * lav[..., None]
    g = np.zeros_like(im); r = np.random.default_rng(3)
    for k in range(11):
        bx = x0 - sb * 0.25 + (sb * 1.5) * k / 10 + r.normal(0, sb * 0.04)
        if 0 < bx < W: tuva(g, bx, H - 2 - r.uniform(0, 14), sb * r.uniform(0.18, 0.3), r)
    krita(g, 9)
    a = g[..., 3:]; im[..., :3] = im[..., :3] * (1 - a) + g[..., :3] * a; im[..., 3] = np.maximum(im[..., 3], g[..., 3])
    Image.fromarray((np.clip(im, 0, 1) * 255).astype(np.uint8)).save(P(fil))
print('gras-1..6.png, palmens fot i palm.png och palm-utan-klase.png')
