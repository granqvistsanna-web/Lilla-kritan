#!/usr/bin/env python3
"""Klipper Tokyos lager (129) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png, tokyo.jpg och matt.json.
Klippningen är havets (120, lager/klipp.py: ingen kant, färgen i kanten tas inifrån), som i 124. Bottnen är vit, eller ljust grön, rosa eller blå där saken själv är ljus: K.lager mäter avståndet till bottnens färg."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def klipp(fil, tal, namn, kontur=6, hal=10 ** 9): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal); K.KONTUR = 9
@ark
def bakgrund():
    """himlen och trädremsan ur Flow, marken en enda platt grå gata (som 124). De yttersta 5 % jämnas ut i sidled, eftersom bilden läggs spegelvänd bredvid sig själv"""
    J = np.asarray(Image.open(O / '3-bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    y0 = round(h * .674); u = np.linspace(0, 1, h - y0)[:, None, None]; rng = np.random.default_rng(29); brus = nd.gaussian_filter(rng.standard_normal((h - y0, b)), 1.3); brus = (brus / brus.std())[..., None]
    J[y0:] = np.array([221, 220, 217.]) * (1 - u) + np.array([199, 200, 203.]) * u + brus * 1.5; J[y0 - 3:y0 + 4] = nd.gaussian_filter1d(J[y0 - 3:y0 + 4], 1.2, axis=0)
    Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'tokyo.jpg', quality=93); print('tokyo.jpg', J.shape)
@ark
def trad(): klipp('1-trad.jpeg', 24, ['korsbarstrad', 'korsbarstrad-litet'], 5, 900); avgrona('korsbarstrad'); avgrona('korsbarstrad-litet')
@ark
def kvist(): klipp('2-kvist-v1.jpeg', 24, ['y', 'kvist'], 5, 300); delar('2-kvist.jpeg', 24, ['kron-1', 'kron-2', 'kron-3', 'matta'], .66); [avgrona(n) for n in ('kvist', 'kron-1', 'kron-2', 'kron-3', 'matta')]
def avgrona(namn, gor=lambda a: a[..., 1] > a[..., 0] - 14):
    """den gröna bottnen som ligger kvar inne i det rosa: stora hål blir genomskinliga, prickar får färgen bredvid"""
    a = np.asarray(Image.open(H / f'{namn}.png').convert('RGBA')).copy(); g = nd.binary_dilation(gor(a.astype(int)) & (a[..., 3] > 0), iterations=2); m, n = nd.label(g)
    if not n: return
    stor = (nd.sum(g, m, range(n + 1)) > 260)[m] & g; i = nd.distance_transform_edt(g | (a[..., 3] < 128), return_indices=True)[1]; a[g, :3] = a[i[0][g], i[1][g], :3]
    a[..., 3] = np.where(stor, 0, a[..., 3]); a[..., 3] = np.where(nd.binary_dilation(stor, iterations=2), nd.gaussian_filter(a[..., 3].astype(float), 1), a[..., 3]); Image.fromarray(a).save(H / f'{namn}.png')
def avvita(*namn):
    """samma sak för vit botten, på saker som själva inte har något vitt"""
    for n in namn: avgrona(n, lambda a: a[..., :3].min(2) > 188)
def delar(fil, tal, namn, fran):
    """sakerna på arkets nedre del (från `fran` av höjden), vänster till höger"""
    J = Image.open(O / fil).convert('RGB'); J.crop((0, round(fran * J.height), *J.size)).save(O / '_del.png'); klipp('_del.png', tal, namn, 4); (O / '_del.png').unlink()
@ark
def husrad():
    klipp('4-husrad.jpeg', 24, ['husrad'], 7); a = np.asarray(Image.open(H / 'husrad.png')).copy(); r = a[1000:, 690:860].astype(int); g = nd.binary_dilation((r[..., 1] > r[..., 0] + 8) & (r[..., 1] > 130), iterations=4)
    y0 = np.nonzero(g.any(1))[0].min() + 1000; n = a.shape[0] - y0; a[y0:, 690:860][g[y0 - 1000:]] = a[y0 - n:y0, 690:860][g[y0 - 1000:]]; Image.fromarray(a).save(H / 'husrad.png')          # bottnen som syntes under grinden får grindens trä
@ark
def park(): klipp('5-park.jpeg', 17, ['buske', 'mur', 'buskar', 'gatlykta'], 6, 240); avvita('buske', 'buskar')
@ark
def damm():
    """de tre små bladen är en egen grupp: de klipps för sig, som en bild"""
    J = Image.open(O / '6-damm.jpeg').convert('RGB'); q = J.width / 815; r = tuple(round(v * q) for v in (262, 304, 514, 428)); K.KONTUR = 6
    g = Image.new('RGB', J.size, 'white'); g.paste(J.crop(r), r[:2]); g.save(O / '_del.png'); K.lager('_del.png', 17, ['blad-3'], hal=300, ihop=70); K.KONTUR = 6
    J.paste((255, 255, 255), r); J.save(O / '_del.png'); klipp('_del.png', 17, ['blad', 'bro', 'stenar', 'tall'], 6, 300); (O / '_del.png').unlink(); avvita('blad', 'blad-3', 'bro', 'tall')
@ark
def tag(): klipp('7-tag.jpeg', 20, ['y', 'tag-nos', 'tag-vagn'], 6)
@ark
def perrong(): klipp('8-perrong.jpeg', 20, ['y', 'perrongtak', 'perrong', 'banvall'], 6, 900)
@ark
def fonster():
    """fönstret och fatet med risbollen, och huset där de syns före fikapausen: husradens mittersta hus med dörren utbytt mot det öppna fönstret"""
    klipp('9-fonster.jpeg', 20, ['fonster', 'risfat'], 6); q = 2687 / 1600; A = lambda v: round((v - 20) * q); hus = Image.open(H / 'husrad.png').convert('RGBA').crop((A(612), 0, A(1033), 1087)); X = lambda v: A(v) - A(612)
    vagg = hus.crop((X(652), A(418), X(722), 1087)); [hus.paste(vagg if i % 2 == 0 else vagg.transpose(0), (X(718) + i * vagg.width - i, A(418))) for i in range(3)]; hus.paste(vagg.crop((0, 0, X(992) - X(718) - 3 * (vagg.width - 1), vagg.height)), (X(718) + 3 * (vagg.width - 1), A(418)))
    from PIL import ImageDraw, ImageFilter
    form = [(101, 6), (606, 6), (612, 32), (640, 88), (697, 178), (703, 204), (690, 219), (631, 222), (631, 531), (644, 536), (699, 628), (702, 652), (686, 666), (638, 668), (638, 1086), (65, 1086), (65, 668), (24, 667), (7, 655), (6, 634), (62, 540), (78, 531), (78, 222), (22, 222), (7, 212), (9, 190), (66, 96), (99, 34)]          # husets egen kant, läst i bilden: grannhusen utanför tas bort
    m = Image.new('L', hus.size); ImageDraw.Draw(m).polygon(form, fill=255); m = m.filter(ImageFilter.GaussianBlur(1.2)); hus.putalpha(Image.fromarray(np.minimum(np.asarray(m), np.asarray(hus)[..., 3])))
    b = round(300 * q); w = Image.open(H / 'fonster.png').convert('RGBA'); w = w.resize((b, round(b * w.height / w.width)), Image.LANCZOS); wx, wy = X(821) - b // 2, A(432); hus.alpha_composite(w, (wx, wy))
    r = Image.open(H / 'risfat.png').convert('RGBA'); rb = round(.47 * b); r = r.resize((rb, round(rb * r.height / r.width)), Image.LANCZOS); hus.alpha_composite(r, (wx + round(.06 * b), wy + round(.915 * w.height) - r.height)); hus.save(H / 'rishus.png', optimize=True); print('rishus', hus.size)
@ark
def gren(): klipp('10-gren.jpeg', 22, ['gren'], 5, 700); avgrona('gren')
@ark
def lyktor(): klipp('11-lyktor.jpeg', 26, ['rod-lykta', 'rod-lykta-oval'], 6, 300); avvita('rod-lykta', 'rod-lykta-oval')
@ark
def fika(): klipp('12-fika.jpeg', 22, ['risboll', 'tall-fika', 'bro-fika'], 5, 700); [avgrona(n, lambda a: (a[..., 2] > a[..., 0] + 6) & (a[..., 2] > 120)) for n in ('risboll', 'tall-fika', 'bro-fika')]
@ark
def krav():
    """28/12, Sannas fyra krav: kiosken, höghusen långt bort, solfjädern, risbollen på fat och den nya bron"""
    klipp('14-kiosk.jpeg', 24, ['kiosk'], 5); klipp('15-langhus.jpeg', 22, ['langhus'], 5); klipp('16-fika.jpeg', 24, ['solfjader', 'risboll'], 5, 250); klipp('17-bro.jpeg', 24, ['bro-fika'], 5, 250)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
