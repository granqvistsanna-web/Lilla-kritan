#!/usr/bin/env python3
"""Klipper Brasilias lager (131) ur Flows släta botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och brasilia.jpg.
Klippningen är havets (120, lager/klipp.py: ingen kant, färgen i kanten tas inifrån), som i 124 och 128."""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
VAL = {'bakgrund': 2, 'trad': 2, 'fonster': 2}          # arkets valda variant, om det inte är v1
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def fil(n): return f'{n}-v{VAL.get(n, 1)}.jpeg'
def lager(n, namn, tal=20, kontur=6, hal=10 ** 9, **q): K.KONTUR = kontur; K.lager(fil(n), tal, namn, hal=hal, **q); K.KONTUR = 9
@ark
def bakgrund():
    """himlen, trädranden och den röda jorden. Jorden börjar på seriens horisont (.674). Bilden läggs spegelvänd bredvid sig själv, så de yttersta 5 % jämnas ut i sidled"""
    J = np.asarray(Image.open(O / fil('bakgrund')).convert('RGB')).astype(float); h, b = J.shape[:2]; rod = (J[..., 0] > J[..., 2] + 45).mean(1); y = int(np.nonzero(rod > .8)[0].min()); print('jorden börjar', round(y / h, 3))
    topp = max(0, -int(-(y - .674 * h) // .326)); nere = min(h, round(topp + (y - topp) / .674)); assert nere <= h, (nere, h); k = 1154 / (nere - topp)
    im = Image.fromarray(J.astype('uint8')).crop((0, topp, b, nere)); w = round((nere - topp) * 1640 / 923); im = im.crop(((b - w) // 2, 0, (b - w) // 2 + w, nere - topp)) if w <= b else im; J = np.asarray(im.resize((2050, 1154), Image.LANCZOS)).astype(float)
    b = J.shape[1]; x = np.arange(b); kk = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0)); w = np.clip(1 - np.minimum(x, b - 1 - x) / kk, 0, 1)[None, :, None] ** 1.5
    J = J * (1 - w) + (nd.gaussian_filter1d(J, kk * .5, axis=1, mode='reflect') + korn * .8) * w; Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'brasilia.jpg', quality=94); print('brasilia.jpg', J.shape)
@ark
def husrad():
    """Flow ritade tre våningar: bottenvåningen klipps bort, så att husen är låga och de vita segelpelarna når marken. Två dörrar flyttas upp i nedersta raden. Måtten i en 950 px bred bild"""
    im = Image.open(O / fil('husrad')).convert('RGB'); q = im.width / 950; r = lambda *v: tuple(round(k * q) for k in v); botten = im.getpixel((8, 8))
    for x0, x1, till in ((92, 145, 119.5), (514, 571, 544)):
        d = im.crop(r(x0, 402, x1, 487)); k = .88; d = d.resize((round(d.width * k), round(d.height * k)), Image.LANCZOS); y = round(384 * q) - d.height; b = d.width // 2; x = round(till * q); im.paste(im.crop(r(x0, 387, x1, 401)).resize((2 * b, round(82 * q))), (x - b, round(302 * q))); im.paste(d, (x - b, y))
    im.paste(botten, r(0, 383, 950, 530 * 2)); im.save(O / 'husrad-lag.png'); K.KONTUR = 7; K.lager('husrad-lag.png', 26, ['husrad'], hal=10 ** 9); K.KONTUR = 9
@ark
def trad(): lager('trad', ['mangotrad', 'gultrad', 'savtrad', 'buske'], 30, hal=300)
@ark
def tukantrad():
    """frukten längst ut på kvisten tas bort: tukanen plockar den, och den ritas i kod på samma plats (GREN_FRUKT: x, y och radie i andelar av bildens bredd och höjd). GREN_FOT: grenens överkant där tukanen står"""
    lager('tukantrad', ['tukantrad', 'mur', 'lovruska', 'gren'], 26, hal=300); a = np.asarray(Image.open(H / 'gren.png')).copy(); h, b = a.shape[:2]; rod = (a[..., 0].astype(int) > a[..., 1] + 95) & (a[..., 3] > 60)
    L, n = nd.label(nd.binary_opening(rod, iterations=3)); C = sorted(((c[0], c[1], i + 1) for i, c in enumerate(nd.center_of_mass(L > 0, L, range(1, n + 1))) if (L == i + 1).sum() > 200)); y, x, i = min(C[:2], key=lambda c: c[1]); r = float(np.sqrt((L == i).sum() / np.pi))
    yy, xx = np.mgrid[:h, :b]; a[np.hypot(yy - y, xx - x) < r + 9] = 0; g = Image.fromarray(a); g.save(H / 'gren.png', optimize=True); fx = round(.42 * b); fot = int(np.nonzero(a[:, fx, 3] > 128)[0][0]); print('GREN_FRUKT', [round(float(x) / b, 4), round(float(y) / h, 4), round(2 * r / b, 4)], 'GREN_FOT', round((fot + 5) / h, 4), g.size, len(C))
@ark
def fonster(): lager('fonster', ['fonster', 'korg'], 24, 6)
@ark
def katedral(): lager('katedral', ['katedral'], 22, 4, hal=700)
@ark
def bro():
    """bågen höjs 1,6 gånger, så att den läses som ett hopp: ytterkanten höjs, tjockleken är kvar på mitten och växer ut mot fötterna, som fortfarande är raka nertill"""
    lager('bro', ['y', 'bage', 'dack', 'moln-1', 'moln-3', 'moln-2'], 22, 4, hal=700); hoj = 1.6
    a = np.asarray(Image.open(H / 'bage.png').convert('RGBA')).astype(float); a[..., :3] *= a[..., 3:] / 255; h, b = a.shape[:2]; H2 = round(h * hoj); ut = np.zeros((H2, b, 4)); y = np.arange(H2)
    topp = np.array([np.nonzero(a[:, x, 3] > 128)[0][0] if (a[:, x, 3] > 128).any() else h - 1 for x in range(b)], float); topp = nd.gaussian_filter1d(topp, 3)
    for x in range(b):
        u = min(1, abs(x - b / 2) / (b / 2) / .86); t = 1 + (hoj - 1) * u * u * (3 - 2 * u); kalla = topp[x] + (y - (H2 - (h - topp[x]) * hoj)) / t
        for c in range(4): ut[:, x, c] = np.interp(kalla, np.arange(h), a[:, x, c], left=0, right=0 if t < hoj else a[-1, x, c])
    al = ut[..., 3:]; ut[..., :3] = np.where(al > 0, ut[..., :3] * 255 / np.maximum(al, 1), 0); Image.fromarray(ut.clip(0, 255).astype('uint8')).save(H / 'bage.png', optimize=True); print('bage höjd', b, H2)
@ark
def strand(): lager('strand', ['palm', 'gras-lag', 'palm-lag', 'vass', 'gras-hog', 'vasstra'], 28, 5, hal=300)
@ark
def fika():
    """brödet och mangon ur variant 2. Arkets sjö används inte sedan 28/12, se sjo()"""
    VAL['fika'] = 2; lager('fika', ['ostbrod-fika', 'mango-fika', 'sjo-v2'], 22, 5, hal=700); (H / 'sjo-v2.png').unlink()
@ark
def sjo(): lager('sjo', ['sjo-fika'], 22, 4, hal=300)          # Sanna 28/12: en finare sjö med strand och vass, utan bågar
@ark
def boll(): VAL['boll'] = 2; lager('boll', ['boll-fika'], 22, 4, hal=10 ** 9)          # Sanna 28/12: fotbollen i stället för mangon
@ark
def kiosk(): lager('kiosk', ['kiosk'], 22, 4, hal=10 ** 9)          # Sanna 28/12: kiosken där kafékvinnan säljer ostbröden
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
