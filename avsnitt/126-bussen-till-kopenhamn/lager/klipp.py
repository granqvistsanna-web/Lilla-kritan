#!/usr/bin/env python3
"""Klipper Köpenhamns lager (126) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och kopenhamn.jpg.
Klippningen är havets (120, lager/klipp.py: ingen kant, färgen i kanten tas inifrån), som i 124."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}
def utan_vitt(im):
    """boet: det vita som fastnat mellan kvistarna blir genomskinligt"""
    a = np.asarray(im).copy(); w = np.clip((a[..., 2].astype(float) - 160) / 60, 0, 1); a[..., 3] = (a[..., 3] * (1 - w)).astype(np.uint8); a[w > 0, :3] = (226, 178, 88); return Image.fromarray(a)
def ark(f): ARK[f.__name__] = f; return f
def ut(fil, tal, namn, hal=10 ** 9, kontur=6, ihop=7): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal, ihop=ihop); K.KONTUR = 9
@ark
def bakgrund():
    """himlen, trädremsan och vattnet ur Flow. Bilden läggs spegelvänd bredvid sig själv: de yttersta 5 % jämnas ut i sidled"""
    J = np.asarray(Image.open(O / '1-bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; b = J.shape[1]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    lag = nd.gaussian_filter1d(J, b / 12, axis=1, mode='reflect'); u = np.clip((np.minimum(x, b - 1 - x) / b - .3) / -.3, 0, 1)[None, :, None]; J = J - u * (lag - lag.mean(1, keepdims=True))          # mörkare hörn jämnas mot radens mitt
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'kopenhamn.jpg', quality=93); print('kopenhamn.jpg', J.shape)
@ark
def tegelhus(): ut('2-tegelhus.jpeg', 26, ['tegelhus'], kontur=7)
@ark
def blandhus(): ut('11-blandhus.jpeg', 26, ['blandhus'], kontur=7)          # de blandade husen med de gula (Sanna 27/12)
@ark
def fatwiener(): ut('12-fat-wiener.jpeg', 22, ['fat-wiener'], kontur=4)          # fatet med tre wienerbröd i bageriets fönster (Sanna 27/12)
@ark
def kafekvinna():
    """armen för sig, den ligger bakom kroppen (Sanna 27/12: en kvinna som vinkar i fönstret). Vänstra ögat får samma glans som det högra"""
    ut('13-kafekvinna.jpeg', 22, ['kafekvinna', 'kafekvinna-arm'], kontur=3); a = np.asarray(Image.open(H / 'kafekvinna.png')).astype(float).copy(); y, x = np.mgrid[:a.shape[0], :a.shape[1]]
    v = np.clip(1.6 * (1 - np.hypot((x - 372) / 6, (y - 461) / 7.5)) + .3, 0, 1)[..., None]; a[..., :3] = a[..., :3] * (1 - v) + np.array((247, 243, 240)) * v; Image.fromarray(a.astype('uint8')).save(H / 'kafekvinna.png', optimize=True)
ARMBAGE = (127, 520, 103)          # armbågens mitt och armens halva bredd där, i kafekvinna-arm.png (235 × 934)
@ark
def armen():
    """armen delad i armbågen ur sina egna pixlar (Sanna 27/12: "add elbows rig to her"). Båda bitarna går förbi leden med en rund ände, som får samma mörka kantlinje som ärmen.
    -underarm (med handen) ligger ovanpå -overarm, och -overarm-fyll är överarmens inre utan linje: den läggs överst och gömmer underarmens linje inne i leden, så att bara ytterkonturen syns"""
    a = np.asarray(Image.open(H / 'kafekvinna-arm.png')).astype(float); y, x = np.mgrid[:a.shape[0], :a.shape[1]]; cx, cy, r = ARMBAGE; d = np.hypot(x - cx, y - cy); mjuk = lambda q: np.clip(q / 1.6 + .5, 0, 1)
    korn = nd.gaussian_filter(np.random.default_rng(126).normal(size=a.shape[:2]), 1.5); korn = korn / korn.std() * 1.3; linje = np.clip((d + korn - (r - 14)) / 4 + .5, 0, 1)
    for namn, sida in (('underarm', y < cy), ('overarm', y >= cy)):
        b = a.copy(); v = (linje * ~sida)[..., None]; rgb = a[..., :3] * (1 - v) + (np.array((137, 160, 132)) + (a[..., :3] - nd.gaussian_filter(a[..., :3], (6, 6, 0))) * .6) * v; b[..., :3] = rgb; b[..., 3] *= np.where(sida, 1, mjuk(r - d))
        i = np.s_[:cy + r + 3] if namn == 'underarm' else np.s_[cy - r - 3:]; Image.fromarray(b[i].clip(0, 255).astype('uint8')).save(H / f'kafekvinna-{namn}.png', optimize=True)
        if namn == 'overarm': f = a.copy(); inne = nd.distance_transform_edt(b[..., 3] > 128); f[..., 3] = 255 * np.clip((inne - 14) / 5, 0, 1); Image.fromarray(f[i].astype('uint8')).save(H / 'kafekvinna-overarm-fyll.png', optimize=True)
@ark
def bageri():
    """huset utan Flows marklinje: allt under väggens fot skärs bort. Fönstret är tomt: fatet och kafékvinnan läggs in av koden (kopenhamn.rs, `kiosken`)"""
    J = np.asarray(Image.open(O / '14-kiosk.jpeg').convert('RGB')).copy(); J[round(J.shape[0] * .924):] = 255; Image.fromarray(J).save(O / '14-kiosk-ren.png'); ut('14-kiosk-ren.png', 26, ['bageri'], kontur=7)
@ark
def gras(): ut('4-gras.jpeg', 22, ['y', 'grasremsa', 'tuva-blom', 'tuva'], hal=500, kontur=5)
@ark
def cyklar():
    """lådcykeln utan framhjul och blommor (ladcykel-kropp), blommorna för sig, hjulet, och de fem cyklarna i egna färger"""
    ut('5-cyklar.jpeg', 24, ['ladcykel', 'cykel', 'hjul'], hal=60, kontur=4); oppna = lambda n: np.asarray(Image.open(H / f'{n}.png').convert('RGBA')).astype(float)
    spara = lambda a, n: Image.fromarray(a.clip(0, 255).astype('uint8')).save(H / f'{n}.png', optimize=True); a = oppna('ladcykel'); y, x = np.mgrid[:a.shape[0], :a.shape[1]]; mx, mn = a[..., :3].max(2), a[..., :3].min(2); m = (mx - mn) / np.maximum(mx, 1); A = a[..., 3] > 100
    r = np.hypot(x - FRAM[0], y - FRAM[1]); inne = (r < FRAM[2] + 26) & (y > 560); ram = nd.binary_opening(A & (m > .2) & (a[..., 2] > a[..., 0] + 28), iterations=9); ram = nd.binary_dilation(ram, iterations=2) | (r < 27)          # ekrarna är smalare än gaffeln och stänkskärmen
    bl = (x > 962) & (y < 300) | (x > 962) & (y < 372) & A & ((a[..., 1] > a[..., 0]) | (a[..., 2] > .62 * a[..., 0]) | (a[..., 0] > 236)); bl = nd.binary_opening(bl & A, iterations=1); hal = nd.binary_fill_holes(nd.binary_closing(np.pad(bl, 9), iterations=7))[9:-9, 9:-9] & (y < 312)
    b = a.copy(); vit = hal & ((~bl) | (mn > 226)); b[vit, :3] = (112, 146, 96); b[..., 3] = 255 * np.clip(nd.gaussian_filter((bl | hal).astype(float), 1.) * 1.6 - .3, 0, 1); q = np.s_[:376, 955:]; spara(b[q], 'lad-blommor')
    k = a.copy(); k[..., 3] *= ~((x > 962) & (y < 296)); k[..., 3] *= np.where(inne, nd.gaussian_filter(ram.astype(float), .8), 1); spara(utan_pedal(k, x, y, m), 'ladcykel-kropp')
    c = oppna('cykel'); rod = np.clip((c[..., 0] - c[..., 1:3].max(2)) / 90, 0, 1) * (c[..., 2] < .6 * c[..., 0]) * (np.abs(c[..., 1] - c[..., 2]) < 26); lj = c[..., :3].max(2, keepdims=True) / 200
    for i, f in enumerate(((200, 62, 48), (236, 178, 66), (92, 148, 104), (86, 132, 178), (222, 132, 150))):
        d = c.copy(); d[..., :3] = c[..., :3] * (1 - rod[..., None]) + np.array(f) * lj * rod[..., None]; spara(d, f'cykel-{i + 1}')
def utan_pedal(k, x, y, m):          # bakhjulet och veven tas bort ur cykeln: scenen ritar dem själv, så att de kan snurra (Sanna 29/12)
    r = np.hypot(x - BAK[0], y - BAK[1]); inne = (r < BAK[2] + 14) & (y > 560); ram = nd.binary_opening((k[..., 3] > 100) & (m > .2) & (k[..., 2] > k[..., 0] + 28), iterations=8); lab, n = nd.label(ram); ram = nd.binary_dilation(lab == 1 + int(np.argmax(nd.sum(ram, lab, range(1, n + 1)))), iterations=3) & (k[..., 3] > 0)
    k = k.copy(); k[..., 3] *= np.where(inne, np.clip(nd.gaussian_filter(ram.astype(float), .9), 0, 1), 1)
    (vx, vy), (px, py) = VEV; u = np.clip(((x - vx) * (px - vx) + (y - vy) * (py - vy)) / ((px - vx) ** 2 + (py - vy) ** 2), 0, 1); d = np.hypot(x - vx - u * (px - vx), y - vy - u * (py - vy)); vev = (d < 19) | (np.abs(x - px) < 58) & (np.abs(y - py) < 24)
    ut = vev & (y - 998.5 > (x - 701.7) * -.5)          # nedanför kedjeskyddets kant: genomskinligt
    lagning = np.roll(k, 46, 1); w = nd.gaussian_filter((vev & ~ut).astype(float), 2.5)[..., None] * ~ut[..., None]; k[..., :3] = k[..., :3] * (1 - w) + lagning[..., :3] * w; w = nd.binary_dilation(vev & ~ut, iterations=2) & ~ut; k[w, :3] = np.where(vev[w][:, None], lagning[w][:, :3], k[w, :3]); k[..., 3] *= 1 - nd.gaussian_filter(ut.astype(float), .8); return k
BAK = (291.4, 904.2, 290)          # bakhjulet
VEV = ((671.7, 913.3), (730, 1035.7))          # vevens mitt och pedalens
FRAM = (1202, 906, 290)          # lådcykelns framhjul i ladcykel.png: mitten och radien
@ark
def vass():
    """boet ur variant A (bredare strån), resten ur B"""
    ut('6-bo.jpeg', 22, ['vass-hog', 'vass-lag', 'bo', 'hack', 'gatlykta'], hal=400, kontur=5); b = utan_vitt(Image.open(H / 'bo.png').convert('RGBA')); ut('6-vass.jpeg', 22, ['vass-hog', 'vass-lag', 'bo', 'hack', 'gatlykta'], hal=400, kontur=5); b.save(H / 'bo.png')
@ark
def bro():
    """brohalvan, tornet, och bommen delad i arm (färgen) och stolpe (det grå)"""
    ut('7-bro.jpeg', 24, ['y', 'broklaff', 'brotorn', 'bom'], hal=300, kontur=5); im = Image.open(H / 'bom.png'); a = np.asarray(im).astype(float); r, b = a[..., 0], a[..., 2]; hh, ww = a.shape[:2]; x = np.arange(ww)
    gra = nd.binary_opening((r < 150) & (np.abs(r - b) < 45) & (a[..., 3] > 60), iterations=3); lab, n = nd.label(gra); gra = nd.binary_dilation(lab == 1 + np.argmax(nd.sum(gra, lab, range(1, n + 1))), iterations=3); stolpe = a.copy(); stolpe[..., 3] *= nd.gaussian_filter(gra.astype(float), .8); arm = a.copy(); x0, x1 = np.nonzero(gra.any(0))[0][[0, -1]]
    rad = nd.binary_erosion(~gra & (a[..., 3] > 200), iterations=4); y0, y1 = np.nonzero((a[..., 3] > 100)[:, x0 - 20])[0][[0, -1]]; arm[y1 + 6:] = 0; arm[gra] = 0; f = a[y0:y1 + 1, x0 - 22:x0 - 12].mean(1); arm[y0:y1 + 1, x0 - 6:x1 - 6] = f[:, None]; arm[:, x1 - 6:] = 0; mitt = (y0 + y1) / 2
    for v, k in ((arm, 'bom-arm'), (stolpe, 'bom-stolpe')): Image.fromarray(v.clip(0, 255).astype('uint8')).save(H / f'{k}.png', optimize=True)
    matt('listor', BOM_VRID=[(x0 + x1) / 2 / ww, mitt / hh]); matt('tal', BRO_YTA=.47)          # körbanans mitt i brohalvans höjd, avläst på bilden
def matt(typ, **k): f = H / 'matt.json'; j = json.loads(f.read_text()) if f.exists() else dict(tal={}, listor={}); j[typ] = {**j[typ], **k}; f.write_text(json.dumps(j, indent=1) + '\n')
@ark
def batar(): ut('8-batar.jpeg', 24, ['segelbat', 'traebat'], hal=300, kontur=5)
@ark
def kanalbat(): ut('15-kanalbat.jpeg', 24, ['kanalbat'], hal=300, kontur=5)
@ark
def fargade(): ut('9-fargade.jpeg', 26, ['fargade'], kontur=7)
@ark
def fika(): ut('10-fika.jpeg', 22, ['wienerbrod', 'prastkrage', 'fat'], hal=900, kontur=5)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
