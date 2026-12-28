#!/usr/bin/env python3
"""Klipper Londons lager (134) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png, london.jpg och flod.jpg. Som 132/lager/klipp.py: K.lager (120/lager/klipp.py) mäter avståndet till bottnens färg.
Namnen i varje klipp() står i den ordning sakernas mitt ligger från vänster i arket."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def klipp(fil, tal, namn, kontur=6, hal=10 ** 9): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal); K.KONTUR = 9
oppna = lambda n: Image.open(H / f'{n}.png').convert('RGBA')
def matt(): return json.loads((H / 'matt.json').read_text())
def sidor(fil):
    """bakgrunden läggs spegelvänd bredvid sig själv: de yttersta 5 % jämnas ut i sidled"""
    J = np.asarray(Image.open(O / fil).convert('RGB')).astype(float)[8:-8, 60:-60]; b = J.shape[1]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; return Image.fromarray((J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w).clip(0, 255).astype(np.uint8))
@ark
def bakgrund(): sidor('1-bakgrund.jpeg').save(H / 'london.jpg', quality=93)
@ark
def flod():
    """vattnet (mellan träden och kajen) lite blåare än Flow gav"""
    a = np.asarray(sidor('9-flod.jpeg')).astype(float); rad = a.mean(1); d = np.abs(np.diff(rad.sum(1))); h = len(a); topp = round(.58 * h) + int(np.argmax(d[round(.58 * h):round(.62 * h)])) + 1; kaj = round(.72 * h) + int(np.argmax(d[round(.72 * h):round(.9 * h)])) + 1
    a[topp:kaj] += [-12, 4, 15]; print('floden', round(topp / h, 4), 'kajen', round(kaj / h, 4)); Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H / 'flod.jpg', quality=93)
@ark
def husrad(): klipp('2-husrad.jpeg', 16, ['husrad'], 6, 60)          # 60: kilen mellan två tak är botten
@ark
def fonster(): klipp('3-fonster.jpeg', 16, ['fonster'], 6)
@ark
def murar():
    """den platta stenen får en varm sandton, så att den syns mot murens gråa"""
    klipp('4-murar.jpeg', 18, ['flatsten', 'bar', 'stenmur', 'rod-mur', 'gras'], 6, 400)
    a = np.asarray(oppna('flatsten')).astype(float); a[..., :3] *= [1.12, 1.0, .82]; Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H / 'flatsten.png')
@ark
def buss():
    """den röda bussen, och dörrbladen för sig: rutan DORRAR i matt.json (del av bussens bredd och höjd), delad på mitten"""
    J = Image.open(O / '5-rod-buss.jpeg').convert('RGB'); ImageDraw.Draw(J).line([(128, 768), (113, 900), (111, 1000), (112, 1150)], fill=(193, 30, 36), width=17, joint='curve'); J.save(O / '5-rod-buss-stolpe.png')          # vindrutan har bottnens blå och är öppen framåt: en röd stolpe stänger den
    klipp('5-rod-buss-stolpe.png', 9, ['rod-buss'], 6); im = oppna('rod-buss'); x, y, b, h = matt()['DORRAR']; ruta = lambda x0, x1: im.crop((round(x0 * im.width), round(y * im.height), round(x1 * im.width), round((y + h) * im.height)))
    ruta(x, x + b / 2).save(H / 'dorr-v.png'); ruta(x + b / 2, x + b).save(H / 'dorr-h.png')
def gronska(im):
    """det rosa som blir kvar i smala springor mellan stråna får färgen bredvid"""
    a = np.asarray(im).copy(); v = a[..., :3].astype(int); m = nd.binary_dilation((v[..., 0] > 195) & (v[..., 0] > v[..., 1] + 4) & (v[..., 2] > 150), iterations=3); _, (y, x) = nd.distance_transform_edt(m | (a[..., 3] < 200), return_indices=True); a[m, :3] = a[y, x, :3][m]; return Image.fromarray(a)
@ark
def damm():
    """fiskens öga målas över med färgen bredvid: den är bara en liten fisk i näbben"""
    N = ['vass', 'damm', 'bank', 'vass-liten', 'fisk']; klipp('6-damm.jpeg', 18, N, 3, 60); vass = {n: oppna(n) for n in ('vass', 'vass-liten')}          # vassens tunna stjälkar tål inte den djupa kanten
    klipp('6-damm.jpeg', 18, N, 6, 400); [gronska(im).save(H / f'{n}.png') for n, im in vass.items()]; a = np.asarray(oppna('fisk')).copy(); l = a[..., :3].astype(int).sum(2); h, b = l.shape; oga = np.zeros((h, b), bool); oga[round(.3 * h):round(.65 * h), round(.06 * b):round(.3 * b)] = True
    m = nd.binary_dilation(oga & (l < 420), iterations=5); _, (y, x) = nd.distance_transform_edt(m, return_indices=True); a[m, :3] = nd.gaussian_filter(a[y, x, :3].astype(float), (4, 4, 0))[m]; a[..., :3] = np.clip((a[..., :3].astype(float) - 150) * 1.35 + (92, 150, 190), 0, 255) * .72 + (22, 34, 42); Image.fromarray(a).save(H / 'fisk.png')          # klarare blå, så att den lilla fisken syns mot trädet
@ark
def trad(): klipp('7-trad.jpeg', 18, ['trad', 'trad-ungt', 'moln', 'rosbuske', 'grind'], 5, 400)
@ark
def torn(): klipp('8-klocktorn.jpeg', 16, ['torn', 'urtavla'], 5, 60); oppna('urtavla').resize((1240, 1240), Image.LANCZOS).save(H / 'urtavla.png')          # exakt rund, visarna går runt mitten
@ark
def bro(): klipp('10-bro.jpeg', 18, ['bro'], 6, 400)
@ark
def narvagg():
    """väggen fortsätter 270 px utanför bilden i sidled och 200 i höjdled: kantens egna färger, och kornet från den tomma väggen till vänster"""
    a = np.asarray(Image.open(O / '14-klocka-nara.jpeg').convert('RGB').crop((40, 20, 2712, 1516))).astype(float); slat = nd.gaussian_filter(a, (6, 6, 0)); p = ((200, 200), (270, 270), (0, 0)); t = np.pad(slat, p, mode='edge'); t[:200] = nd.gaussian_filter1d(t[:200], 1, axis=1)
    ut = t + np.tile((a - slat)[300:1200, 20:220], (3, 17, 1))[:1896, :3212] * .8; ut[200:-200, 270:-270] = a; Image.fromarray(ut.clip(0, 255).astype(np.uint8)).save(H / 'narvagg.png')
def luft(n, im): ut = Image.new('RGBA', (im.width + 28, im.height + 28)); ut.paste(im, (14, 14)); ut.save(H / f'{n}.png')          # luft runt om: annars får kritans kontur knölar där bilden slutar
@ark
def fisken():
    """fisk och pommes på fatet, i ett stycke: dimman i fatets ljusa blå är kvar"""
    klipp('15-fisk-pommes.jpeg', 24, ['fisk-pommes', 'pommes'], 4); luft('fisk-pommes-fika', oppna('fisk-pommes'))
@ark
def rosen(): klipp('16-ros-lager.jpeg', 24, ['ros-2', 'ros-4', 'ros-3', 'ros-1'], 4)          # 1 gröna blad, 2 yttre blad, 3 mellersta, 4 hjärtat. Läggs ihop i stopp/klipp-london.py (ROS_LAGER i matt.json)
@ark
def telefonen():
    """telefonkiosken: hela bilden, och samma bild med rutorna utskurna (telefon-ram.png), så att pelikanen kan stå bakom spröjsen"""
    klipp('17-telefonkiosk.jpeg', 24, ['telefon'], 4); im = oppna('telefon'); luft('telefon-fika', im)
    a = np.asarray(im).astype(float); h, b = a.shape[:2]; glas = nd.binary_opening((a[..., 2] > a[..., 0] + 15) & (a[..., 3] > 200), iterations=4); lab, n = nd.label(glas); rutor = [s for i, s in enumerate(nd.find_objects(lab)) if (lab[s] == i + 1).sum() > 4000]
    print('rutor', len(rutor), 'glaset', min(r[1].start for r in rutor) + 14, min(r[0].start for r in rutor) + 14, max(r[1].stop for r in rutor) + 14, max(r[0].stop for r in rutor) + 14, 'av', b + 28, h + 28, 'färg', np.median(a[glas], 0)[:3])
    mask = np.zeros((h, b)); [mask.__setitem__(tuple(slice(max(0, q.start - 3), q.stop + 3) for q in r), 1) for r in rutor]; a[..., 3] *= 1 - nd.gaussian_filter(mask, 1.2); luft('telefon-ram', Image.fromarray(a.clip(0, 255).astype('uint8')))
@ark
def flygplan(): klipp('18-flygplan.jpeg', 16, ['flygplan'], 4)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
