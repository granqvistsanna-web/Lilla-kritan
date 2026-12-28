#!/usr/bin/env python3
"""Klipper Helsingfors lager (137) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och helsingfors.jpg. Som 132/lager/klipp.py: K.lager (120/lager/klipp.py) mäter avståndet till bottnens färg."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def klipp(fil, tal, namn, kontur=6, hal=10 ** 9, **q): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal, **q); K.KONTUR = 9
oppna = lambda n: Image.open(H / f'{n}.png').convert('RGBA')
@ark
def bakgrund():
    """himlen och havet. De yttersta 5 % jämnas ut i sidled, eftersom bilden läggs spegelvänd bredvid sig själv, och horisonten flyttas till HORISONT i matt.json (av 923)"""
    J = np.asarray(Image.open(O / 'bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    lag = nd.gaussian_filter(J, (6, b / 12, 0), mode='reflect'); J = J - .85 * (lag - lag.mean(1, keepdims=True))          # ljusets båge jämnas ut i sidled: bilden upprepas
    rad = nd.gaussian_filter1d(J.mean(1), 2, axis=0); a, c = round(.45 * h), round(.85 * h); hor = a + 1 + int(np.argmax(np.abs(np.diff(rad[a:c], axis=0)).sum(1))); ny = round(json.loads((H / 'matt.json').read_text())['HORISONT'] / 923 * h); print('horisont', round(hor / h * 923))
    J = Image.fromarray(J.clip(0, 255).astype('uint8')); ut = Image.new('RGB', (b, h))
    for a0, a1, c0, c1 in ((0, hor, 0, ny), (hor, h, ny, h)): ut.paste(J.resize((b, c1 - c0), Image.LANCZOS, box=(0, a0, b, a1)), (0, c0))
    ut.save(H / 'helsingfors.jpg', quality=93); print('helsingfors.jpg', ut.size)
@ark
def husrad(): klipp('husrad.jpeg', 16, ['husrad'])
@ark
def hus():
    im = Image.open(O / 'litet-hus.jpeg').convert('RGB'); b, h = im.size; im.paste(im.getpixel((b // 2, 20)), (0, round(.8915 * h), b, h)); im.save(O / 'litet-hus-ren.png')          # Flow ritade mark under huset
    klipp('litet-hus-ren.png', 16, ['litet-hus']); (O / 'litet-hus-ren.png').unlink()
@ark
def kyrka(): klipp('kyrka.jpeg', 14, ['kyrka'], kontur=4, hal=2000)
@ark
def trappa():
    klipp('trappa.jpeg', 16, ['trappa']); im = oppna('trappa'); im.crop((0, 0, im.width, round(.75 * im.height))).resize((round(1.5 * im.width), round(.75 * im.height)), Image.LANCZOS).save(H / 'trappa.png')          # de översta stegen, bredare: trappan är bredare än kyrkan
@ark
def isbrytare():
    """skorstenen görs högre: bakom hustaken ska bara den synas, inte bryggan. Mitten av den dras ut, toppen flyttas upp"""
    klipp('isbrytare.jpeg', 16, ['isbrytare']); im = oppna('isbrytare'); b, h = im.size; k = b / 1092; x0, x1 = round(774 * k), round(890 * k); a, c = round(62 * k), round(235 * k); upp = round(130 * k)
    ut = Image.new('RGBA', (b, h + upp)); ut.paste(im, (0, upp)); ut.paste((0, 0, 0, 0), (x0, 0, x1, c + upp)); ut.paste(im.crop((x0, 0, x1, a)), (x0, 0)); ut.paste(im.crop((x0, a, x1, c)).resize((x1 - x0, c - a + upp), Image.LANCZOS), (x0, a)); ut.save(H / 'isbrytare.png')
@ark
def klippor():
    """arket har två rader: klippan ensam överst, de fyra andra under. K.lager sorterar i sidled, så klippan döps efter storleken"""
    for fil, storst in (('klippor-a.jpeg', True), ('klippor.jpeg', False)):          # den långa klippan ur variant 1, de små ur variant 2
        klipp(fil, 14, ['k1', 'k2', 'k3', 'k4', 'k5']); n = sorted((f'k{i}' for i in range(1, 6)), key=lambda n: -oppna(n).width); print({m: oppna(m).size for m in n})
        if storst:
            A = np.asarray(oppna(n[0])).astype(float); A[..., :3] *= np.array([196, 185, 177]) / A[A[..., 3] > 200][:, :3].mean(0); Image.fromarray(A.clip(0, 255).astype('uint8')).save(H / 'klippa.png')          # samma varma grå som stenarna, inte rosa
        else:
            hog = lambda m: oppna(m).height / oppna(m).width; r = sorted(n[1:], key=hog)          # lägst i förhållande till bredden först
            for m, ny in zip(r, ('remsa', 'stenar', 'klipplag', 'kulle')): oppna(m).save(H / f'{ny}.png')
    for i in range(1, 6): (H / f'k{i}.png').unlink()
@ark
def bjorkar():
    klipp('bjorkar.jpeg', 14, ['bjork', 'bjork-2', 'bjork-par', 'vass', 'vass-2', 'tuva'], kontur=3, hal=900)          # smala stjälkar: ingen krympning. Himlen mellan stammar och strån är hål
def i_vatten(im, damm):
    """bryggans ben går ner i vattnet (Sanna 28/12): kapade vid ytan, med skugga och ringar runt. damm: med en vattenyta under, till fikapausen. De främre benen möter vattnet längre fram än de bortre"""
    b, h = im.size; PX, PY = (round(.07 * b), round(.30 * h)) if damm else (round(.02 * b), 0); W, HH = b + 2 * PX, h + PY; z = 2; ut = Image.new('RGBA', (W * z, HH * z)); g = ImageDraw.Draw(ut)
    fram, bak = [(x * b, .90 * h, .024 * b) for x in (.0525, .275, .5025, .728, .9475)], [(x * b, .645 * h, .018 * b) for x in (.103, .323, .677, .895)]
    if damm:
        v = np.linspace(0, 2 * np.pi, 400); m = lambda q, e: np.sign(q) * abs(q) ** e; sjo = lambda k: [(z * W * (.5 + .488 * k[0] * m(np.cos(a), .55)), z * h * (.895 + (.31 + .012 * np.sin(9 * a)) * k[1] * m(np.sin(a), .62))) for a in v]
        g.polygon(sjo((1, 1)), fill=(166, 216, 234, 255)); g.polygon(sjo((.988, .95)), fill=(124, 190, 218, 255))
        for x0, y, l in ((.12, .80, .15), (.36, 1.04, .20), (.60, .79, .10), (.68, 1.08, .17), (.84, .96, .09), (.07, 1.02, .12)): g.line([(z * W * (x0 + l * u), z * h * (y + .012 * np.sin(2 * np.pi * 1.5 * u))) for u in np.linspace(0, 1, 40)], fill=(222, 243, 249, 235), width=9 * z, joint='curve')
    A = np.asarray(im).copy(); xx, yy = np.meshgrid(np.arange(b), np.arange(h))
    for x, y, r in fram + bak: A[(abs(xx - x) < 1.6 * r) & (yy > y + .25 * r * np.sqrt(np.clip(1 - ((xx - x) / (1.05 * r)) ** 2, 0, 1)))] = 0
    ring = lambda x, y, r, w, f: g.ellipse([z * (PX + x - r), z * (y - .20 * r), z * (PX + x + r), z * (y + .20 * r)], outline=f, width=w * z)
    lag = Image.new('RGBA', ut.size); g = ImageDraw.Draw(lag)
    for x, y, r in bak + fram: g.ellipse([z * (PX + x - 1.9 * r), z * (y - .32 * r), z * (PX + x + 1.9 * r), z * (y + .52 * r)], fill=(47, 110, 140, 90)); ring(x, y + .05 * r, 2.5 * r, 5, (232, 247, 251, 215))
    ut.alpha_composite(lag); ut = ut.resize((W, HH), Image.LANCZOS); ut.alpha_composite(Image.fromarray(A), (PX, 0))
    return ut
@ark
def brygga(): klipp('brygga.jpeg', 14, ['y', 'brygga', 'oarna'], kontur=5, hal=900); i_vatten(oppna('brygga'), False).save(H / 'brygga-i-vatten.png')
@ark
def fika():
    """björken och bryggan i pausens närbilder: samma bilder"""
    oppna('bjork').save(H / 'bjorken-fika.png'); i_vatten(oppna('brygga'), True).save(H / 'bryggan-fika.png')
@ark
def pirog(): klipp('pirog.jpeg', 14, ['pirogen-fika'])
def matt():
    """klippans ovankant, färger och de andra bildernas mått -> matt.json (klipp-helsingfors.py läser den)"""
    m = json.loads((H / 'matt.json').read_text()); A = np.asarray(oppna('klippa')); a = A[..., 3] > 128; h, b = a.shape; x = np.linspace(.004 * b, .996 * b, 25).round().astype(int); topp = nd.gaussian_filter1d(a.argmax(0).astype(float), 6)
    m['PROFIL'] = [round(float(topp[i] / h), 4) for i in x]; f = lambda y0, y1: '#%02X%02X%02X' % tuple(int(v) for v in np.median(A[int(y0 * h):int(y1 * h)][a[int(y0 * h):int(y1 * h)]][:, :3], axis=0)); m['KLIPPA_O'], m['KLIPPA_N'] = f(.1, .4), f(.85, 1)
    (H / 'matt.json').write_text(json.dumps(m, indent=1)); print(m)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
