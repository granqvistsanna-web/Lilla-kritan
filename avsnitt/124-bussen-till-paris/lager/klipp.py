#!/usr/bin/env python3
"""Klipper Paris lager (124) ur Flows vita botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och paris.jpg.
Klippningen är havets (120, lager/klipp.py: ingen kant, färgen i kanten tas inifrån), som i 123."""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
@ark
def bakgrund():
    """himlen och trädremsan ur Flow, marken en enda platt gatstensplats (trottoarkanten skulle hamna under bussen utifrån och bakom djuren inifrån).
    Bilden läggs spegelvänd bredvid sig själv: de yttersta 5 % jämnas ut i sidled, och gatstenarna ritas efteråt, inga nära skarven"""
    J = np.asarray(Image.open(O / '1-bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    y0 = round(h * .674)
    # Sanna 27/12 ("polish paris bg contrast", 1:39): karusellens gräddvita försvann mot den vitgula horisonten och den ljusgrå marken.
    # Himlen behåller sitt blå ner till horisonten (disets ton i paris.rs), trädranden blir ett tydligt band och marken varm, ljus sand ett steg djupare
    v = np.linspace(0, 1, y0)[:, None, None]; trad = nd.gaussian_filter(((J[:y0, :, 0] < 195) & (np.arange(y0)[:, None] > .6 * h)).astype(float), 1.)[..., None]
    wv = np.clip((v - .35) / .65, 0, 1) ** 1.3 * .7 * (1 - trad); J[:y0] = J[:y0] * (1 - wv) + np.array([200, 228, 242.]) * wv; J[:y0] = J[:y0] * (1 - trad) + J[:y0] * np.array([.84, .92, .88]) * trad
    u = np.linspace(0, 1, h - y0)[:, None, None]; mark = np.array([216, 205, 186.]) * (1 - u) + np.array([198, 187, 168.]) * u
    Z = 2; m = Image.new('L', (b * Z, (h - y0) * Z)); g = ImageDraw.Draw(m); rng = np.random.default_rng(11)
    for gx, gy, sk in ((150, .16, .5), (430, .3, .62), (760, .13, .48), (1060, .34, .66), (240, .62, .95), (640, .66, 1.), (980, .72, 1.05)):          # några få mjuka grupper av flata stenar, större mot oss
        for dx, dy, q in ((0, 0, 1.), (86, 3, .86), (40, 25, .95), (-46, 23, .8)):
            W_, H_ = 76 * sk * q, 20 * sk; cx, cy = gx + dx * sk, gy * (h - y0) + dy * sk; g.rounded_rectangle([(cx - W_ / 2) * Z, (cy - H_ / 2) * Z, (cx + W_ / 2) * Z, (cy + H_ / 2) * Z], .48 * H_ * Z, fill=int(150 + 105 * rng.random()))
    m = np.asarray(m.resize((b, h - y0), Image.LANCZOS).filter(ImageFilter.GaussianBlur(1.8))).astype(float)[..., None] / 255
    brus = nd.gaussian_filter(rng.standard_normal((h - y0, b)), 1.3); brus = (brus / brus.std())[..., None]
    mark = mark - m * 11 + brus * 1.4; J[y0:] = mark
    J[y0 - 3:y0 + 4] = nd.gaussian_filter1d(J[y0 - 3:y0 + 4], 1.2, axis=0)
    Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'paris.jpg', quality=93); print('paris.jpg', J.shape)
def bredare(namn, a, b, k):
    """drar ut den raka mitten av en bild (delar av bredden a–b) k gånger, så att kanterna, luckorna och karmen är oförändrade"""
    im = Image.open(H / f'{namn}.png'); w, h = im.size; x0, x1 = round(a * w), round(b * w); m = round((x1 - x0) * k); ut = Image.new('RGBA', (x0 + m + w - x1, h))
    ut.paste(im.crop((0, 0, x0, h)), (0, 0)); ut.paste(im.crop((x0, 0, x1, h)).resize((m, h), Image.LANCZOS), (x0, 0)); ut.paste(im.crop((x1, 0, w, h)), (x0 + m, 0)); ut.save(H / f'{namn}.png', optimize=True); print(namn, 'bredare', ut.size)
@ark
def husrad(): K.KONTUR = 7; K.lager('2-husrad.jpeg', 26, ['husrad'], hal=10 ** 9); K.KONTUR = 9
@ark
def fonster(): K.KONTUR = 7; K.lager('3-fonster.jpeg', 26, ['fonster', 'blomlada'], hal=10 ** 9); K.KONTUR = 9; (H / 'fonster-smalt.png').write_bytes((H / 'fonster.png').read_bytes()); bredare('fonster', .42, .58, 3.1)          # brädan ska rymma hela katten
@ark
def kafe():
    """bordet, stolarna och tallriken med croissanten; bordet får tallriken på sig"""
    K.KONTUR = 5; K.lager('4-kafe.jpeg', 17, ['bord', 'stol-1', 'stol-2', 'croissant-fat'], hal=240); K.KONTUR = 9
    b, c = (Image.open(H / f'{n}.png') for n in ('bord', 'croissant-fat')); c = c.resize((round(b.width * .56), round(c.height * b.width * .56 / c.width)), Image.LANCZOS); y = round(c.height * .94)
    ut = Image.new('RGBA', (b.width, b.height + y)); ut.alpha_composite(b, (0, y)); ut.alpha_composite(c, (round(b.width * .22), 0)); ut.save(H / 'kafebord.png', optimize=True); print('kafebord', ut.size)
@ark
def trad():
    """kastanjeträdet, parkträdet, häcken och gatlyktan"""
    K.KONTUR = 6; K.lager('5-trad.jpeg', 17, ['kastanjetrad', 'parktrad', 'hack', 'gatlykta'], hal=240); K.KONTUR = 9
@ark
def karusell():
    """taket, mittpelaren och golvet, uppifrån"""
    K.KONTUR = 7; K.lager('6-karusell.jpeg', 17, ['y', 'karusell-tak', 'karusell-pelare', 'karusell-golv'], hal=10 ** 9); K.KONTUR = 9
@ark
def hastar():
    """tre trähästar ur grön botten (de är för ljusa för vit). Färgen i kanten tas inifrån, och ett litet öga målas dit"""
    im = Image.open(O / '7-hastar.jpeg').convert('RGB'); J = np.asarray(im).astype(float); av = np.abs(nd.gaussian_filter(J, (1.5, 1.5, 0)) - np.median(J[:60].reshape(-1, 3), 0)).max(2)
    m = nd.binary_fill_holes(nd.binary_opening(av > 21, iterations=3)); lab, n = nd.label(m); st = nd.sum(m, lab, range(1, n + 1)); R_ = sorted((nd.find_objects(lab == i)[0][1].start, i) for i in 1 + np.argsort(-st)[:3])
    for j, (_, i) in enumerate(R_, 1):
        r = tuple(slice(q.start - 6, q.stop + 6) for q in nd.find_objects(lab == i)[0]); a = lab[r] == i; inne = nd.binary_erosion(a, iterations=5); _, (yy, xx) = nd.distance_transform_edt(~inne, return_indices=True); f = J[r][yy, xx]
        al = np.clip(nd.gaussian_filter(nd.binary_erosion(a, iterations=1).astype(float), 1.4) * 1.6 - .3, 0, 1) * 255; ut = Image.fromarray(np.dstack([f, al]).clip(0, 255).astype('uint8')); w, h = ut.size
        o = Image.new('RGBA', (w * 4, h * 4)); g = ImageDraw.Draw(o); x, y, q = OGA[0] * w * 4, OGA[1] * h * 4, .021 * h * 4; g.ellipse([x - q, y - 1.15 * q, x + q, y + 1.15 * q], fill=(66, 48, 40, 255)); g.ellipse([x - .55 * q, y - .75 * q, x + .05 * q, y - .1 * q], fill=(255, 255, 255, 235)); ut.alpha_composite(o.resize((w, h), Image.LANCZOS))
        ut.save(H / f'hast-{j}.png', optimize=True); print('hast', j, ut.size)
@ark
def fika():
    """fikapausens croissant, den stängda kastanjen, det öppna skalet och kastanjen. Skalets utsida dras mot den stängdas ljusare gulgröna"""
    K.KONTUR = 5; K.lager('9-fika.jpeg', 26, ['croissant', 'kastanj', 'kastanj-oppen', 'kastanj-not'], hal=10 ** 9); K.KONTUR = 9
    f = H / 'kastanj-oppen.png'; a = np.asarray(Image.open(f)).astype(float); m = nd.gaussian_filter(np.clip((a[..., :3].max(2) - a[..., 2] - 62) / 30, 0, 1), 1)[..., None]; l = a[..., :3].mean(2, keepdims=True)
    a[..., :3] = a[..., :3] * (1 - m) + np.clip(np.array([204, 200, 88.]) * (.62 + .38 * l / l[m[..., 0] > .5].mean() * 1.02), 0, 255) * m; Image.fromarray(a.clip(0, 255).astype('uint8')).save(f, optimize=True)
OGA = (.135, .20)
@ark
def torn():
    """hela tornet (2K). Bågen och glipan mellan benen är öppna"""
    K.KONTUR = 5; K.lager('8-torn.jpeg', 30, ['torn'], hal=1500); K.KONTUR = 9
@ark
def flodbat():
    """flodbåten, spegelvänd: Flow ritade den mot vänster, och den åker åt höger under bron i fikapausen"""
    K.KONTUR = 5; K.lager('10-flodbat.jpeg', 14, ['flodbat'], hal=10 ** 9); K.KONTUR = 9; f = H / 'flodbat.png'; Image.open(f).transpose(Image.FLIP_LEFT_RIGHT).save(f, optimize=True)
@ark
def basker():
    """baskern, vriden 17 grader medurs så att den ligger plant på bordet"""
    K.KONTUR = 13; K.lager('11-basker.jpeg', 26, ['basker'], hal=10 ** 9); K.KONTUR = 9; f = H / 'basker.png'; im = Image.open(f).rotate(-17, Image.BICUBIC, expand=True); im.crop(im.getchannel('A').point(lambda v: 255 * (v > 8)).getbbox()).save(f, optimize=True)
@ark
def bro(): K.KONTUR = 5; K.lager('12-bro.jpeg', 26, ['bro'], hal=10 ** 9); K.KONTUR = 9
@ark
def kafehus(): K.KONTUR = 5; K.lager('13-kafehus.jpeg', 26, ['kafehus'], hal=10 ** 9); K.KONTUR = 9
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
