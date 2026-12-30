#!/usr/bin/env python3
"""Klipper Polens lager (141) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png, polen.jpg och flod.jpg. Klippningen är 134:s (134/lager/klipp.py), som mäter avståndet till bottnens färg.
Namnen i varje klipp() står i den ordning sakernas mitt ligger från vänster i arket. Draken klipps av ../prov/lagan.py."""
import sys, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('L134', H.parents[1] / '134-bussen-till-london/lager/klipp.py'); M = importlib.util.module_from_spec(sp); sp.loader.exec_module(M); M.H, M.O, M.K.H, M.K.O = H, O, H, O
klipp, sidor = M.klipp, M.sidor; oppna = lambda n: Image.open(H / f'{n}.png').convert('RGBA'); ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def rosa(*namn):
    """bottnens rosa mellan grenar och strån: gluggar blir genomskinliga, små prickar får färgen bredvid"""
    for n in namn:
        a = np.asarray(oppna(n)).astype(float); v = a[..., :3]; inne = a[..., 3] > 0; m = inne & (v[..., 0] > v[..., 1] + 8) & (v[..., 0] > 165) & (v[..., 2] > 125); lab, k = nd.label(m); st = np.r_[0, nd.sum(m, lab, range(1, k + 1))]; glugg = nd.binary_dilation(st[lab] > 90, iterations=2)
        bort = nd.binary_dilation(m, iterations=3); _, (y, x) = nd.distance_transform_edt(bort | (a[..., 3] < 200), return_indices=True); a[bort, :3] = v[y, x][bort]; a[..., 3] *= 1 - np.clip(nd.gaussian_filter(glugg.astype(float), .9) * 1.3, 0, 1)
        Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H / f'{n}.png', optimize=True); print(n, 'rosa px', int(m.sum()))
@ark
def bakgrund(): sidor('1-bakgrund.jpeg').save(H / 'polen.jpg', quality=93)
@ark
def husrad(): klipp('2-husrad.jpeg', 16, ['husrad'], 5, 60)
@ark
def kiosk():
    """utan Flows svarta marklinje: allt under väggens fot skärs bort. Luckan är tom, kafémannen (130) och pierogin läggs in av scenen"""
    klipp('3-kiosk.jpeg', 22, ['kiosk'], 5); im = oppna('kiosk'); a = np.asarray(im).astype(int); rad = ((a[..., :3].max(2) < 95) & (a[..., 3] > 128)).sum(1); fot = int(np.argmax((rad > .55 * im.width) & (np.arange(len(rad)) > .8 * im.height)))
    im = im.crop((0, 0, im.width, fot - 4)); im = im.crop(im.getbbox()); im.save(H / 'kiosk.png', optimize=True); print('kiosk utan marklinje', im.size, 'foten', fot)
@ark
def ang(): klipp('4-ang.jpeg', 20, ['vallmo-remsa', 'gras-hogt', 'appeltrad', 'gras-lagt', 'buske'], 3, 120); rosa('vallmo-remsa', 'gras-hogt', 'gras-lagt', 'buske', 'appeltrad')
@ark
def hus(): klipp('5-malat-hus.jpeg', 14, ['malat-hus', 'grannhus'], 5, 10 ** 9)
@ark
def fonster():
    klipp('6-fonster.jpeg', 18, ['fonster-krans', 'lucka-v', 'lucka-h'], 4, 10 ** 9)
    f = H / 'fonster-krans.png'; a = np.asarray(Image.open(f)).copy(); v = a[..., :3].astype(int); t = nd.distance_transform_edt(np.pad(a[..., 3] > 200, 1))[1:-1, 1:-1]; blad = nd.gaussian_filter(nd.binary_dilation(nd.binary_opening((v.max(2) - v.min(2) > 45) & (t > 6), iterations=2), iterations=3).astype(float), 1)
    a[..., 3] = (a[..., 3] * np.maximum(np.clip((t - 12) / 36, 0, 1), np.clip(blad, 0, 1))).astype(np.uint8); Image.fromarray(a).save(f, optimize=True)          # väggen runt kransen tonas ut mot scenens vägg (#f9f5ea), bladen behålls hela

@ark
def gran(): klipp('7-granskog.jpeg', 18, ['gran-1', 'gran-2', 'gran-liten-1', 'ormbunke', 'granar-fjarran', 'gran-liten-2'], 4, 200); rosa('gran-1', 'gran-2', 'gran-liten-1', 'ormbunke', 'granar-fjarran', 'gran-liten-2')
@ark
def flod(): sidor('8-flod.jpeg').save(H / 'flod.jpg', quality=93)
@ark
def slott(): klipp('9-slott.jpeg', 16, ['slott', 'mur'], 4, 400)
@ark
def pierogi(): klipp('10-pierogi.jpeg', 26, ['pierogi-fat', 'pierogi-hel', 'pierogi-halv'], 4, 10 ** 9)
@ark
def tupp():
    """papperstuppen i lager ur EN bild, så att bitarna alltid passar: tupp.png (hel), tupp-bas.png (samma form i bara mörkt papper) och tupp-<farg>.png i samma ruta (kritans fyllning i 33, bitarna i 34)"""
    klipp('11-papperstupp.jpeg', 24, ['_silhuett', 'tupp'], 3, 200); (H / '_silhuett.png').unlink(); a = np.asarray(oppna('tupp')).astype(float); v = a[..., :3]; inne = a[..., 3] > 0
    glipa = nd.binary_dilation(inne & (v.min(2) > 165) & (np.mgrid[:a.shape[0], :a.shape[1]][1] > 560) & (v[..., 0] - v[..., 2] < 90) & (v[..., 0] > v[..., 2] + 12), iterations=2); a[..., 3] *= 1 - np.clip(nd.gaussian_filter(glipa.astype(float), .8) * 1.3, 0, 1); inne &= ~glipa; Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H / 'tupp.png', optimize=True)          # bottnens gula i gliporna mellan stjärtfjädrarna
    morkt = np.median(v[(v.sum(2) < 170) & (a[..., 3] > 250)], 0); bit = nd.binary_opening(inne & (np.linalg.norm(v - morkt, axis=2) > 70), iterations=2); r = np.random.default_rng(141); korn = nd.gaussian_filter(r.normal(0, 1, bit.shape), 1.)[..., None] * 9
    bas = a.copy(); m = nd.gaussian_filter(nd.binary_dilation(bit, iterations=5).astype(float), 1.5)[..., None]; bas[..., :3] = v * (1 - m) + (morkt + korn) * m; Image.fromarray(bas.clip(0, 255).astype(np.uint8)).save(H / 'tupp-bas.png', optimize=True)
    lab, n = nd.label(bit); k = 0
    for i, s in enumerate(nd.find_objects(lab), 1):
        yta = int((lab == i).sum())
        if yta < 1000: continue
        k += 1; b = a.copy(); b[..., 3] *= nd.gaussian_filter(nd.binary_dilation(lab == i, iterations=2).astype(float), .8); Image.fromarray(b.clip(0, 255).astype(np.uint8)).save(H / f'tupp-bit-{k:02}.png', optimize=True); print(f'tupp-bit-{k:02}', yta, 'mitt', [round((q.start + q.stop) / 2) for q in s[::-1]], 'färg', np.median(v[lab == i], 0).round())
@ark
def bo(): klipp('12-bo.jpeg', 18, ['bo-stolpe', 'bo-fram'], 3, 200)
@ark
def tag(): klipp('13-tag.jpeg', 18, ['tag'], 4, 400)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
