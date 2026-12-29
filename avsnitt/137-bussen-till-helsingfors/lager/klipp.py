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
    # inga piroger i fönstret: maten syns bara där någon säljer den (Sannas krav 2, 28/12). Rutan får dörrens blå yta och ett vitt kors som husen bredvid, bänken blir tom
    im = oppna('litet-hus'); A = np.asarray(im).copy(); yta = A[720:1240, 1850:2150, :3]; x0, x1, y0, y1 = 406, 1509, 509, 1016
    A[y1:1100, 440:1470, :3] = A[1030:1031, 380:381, :3]; A[y0:y1, x0:x1, :3] = np.tile(np.concatenate([yta, yta[:, ::-1]], 1), (1, 2, 1))[:y1 - y0, :x1 - x0]
    A[y0:y1, 465:x0, :3] = A[y0:y1, x0 - 14:x0 - 13, :3]; g = Image.fromarray(A); d = ImageDraw.Draw(g)
    for x in (700, 958, 1216): d.rectangle([x - 21, y0, x + 21, y1], fill=(255, 255, 255, 255))
    d.rectangle([x0, 690, x1, 730], fill=(255, 255, 255, 255)); g.save(H / 'litet-hus.png')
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
    """bryggans ben och stege går ner i vattnet (Sanna 28/12): kapade vid ytan, med skugga och ringar runt. damm: med en vattenyta runt om, till fikapausen; stegen skymtar då under ytan.
    Måtten är mätta i ett urklipp som är 1697 brett (efter `badbrygga`s kortning)"""
    im = im.resize((1697, round(im.height * 1697 / im.width)), Image.LANCZOS); b, h = im.size; PX = 119 if damm else 30; W, HH = b + 2 * PX, 880 if damm else 625; z = 2; ut = Image.new('RGBA', (W * z, HH * z)); g = ImageDraw.Draw(ut)
    fram, bak = [(x, 565, 48) for x in (117, 618, 1089, 1590)], [(x, 442, 37) for x in (230, 726, 973, 1463)]; stege = [(1305, 590, 24), (1571, 590, 24)]
    A = np.asarray(im).copy(); xx, yy = np.meshgrid(np.arange(b), np.arange(h)); under = np.zeros_like(A)
    if damm:
        v = np.linspace(0, 2 * np.pi, 400); m = lambda q, e: np.sign(q) * abs(q) ** e; sjo = lambda k: [(z * W * (.5 + .488 * k[0] * m(np.cos(a), .55)), z * (620 + (240 + 6 * np.sin(9 * a)) * k[1] * m(np.sin(a), .62))) for a in v]
        g.polygon(sjo((1, 1)), fill=(166, 216, 234, 255)); g.polygon(sjo((.988, .97)), fill=(124, 190, 218, 255))
        u = (yy > 585) & (xx > 1260) & (xx < 1620); under[u] = A[u]; under[..., 3] = (under[..., 3] * .34 * np.clip((850 - yy) / 120, 0, 1)).astype('uint8'); lag = Image.new('RGBA', (W, HH)); lag.paste(Image.fromarray(under), (PX, 0)); ut.alpha_composite(lag.resize(ut.size, Image.LANCZOS))
        for x0, y, l in ((.10, 690, .13), (.30, 760, .20), (.42, 640, .11), (.55, 715, .13), (.60, 800, .12), (.17, 800, .10), (.90, 650, .05)): g.line([(z * W * (x0 + l * u), z * (y + 6 * np.sin(2 * np.pi * 1.5 * u))) for u in np.linspace(0, 1, 40)], fill=(222, 243, 249, 235), width=9 * z, joint='curve')
    stegen = ((xx > 1281) & (xx < 1329)) | ((xx > 1545) & (xx < 1597)) | ((xx > 1281) & (xx < 1597) & ((yy < 430) | ((yy > 510) & (yy < 562))))          # benet till höger står bakom stegen: stegen kapas efter sin egen vattenlinje
    for x, y, r in fram + bak: A[(abs(xx - x) < 1.6 * r) & ~stegen & (yy > y + .25 * r * np.sqrt(np.clip(1 - ((xx - x) / (1.05 * r)) ** 2, 0, 1)))] = 0
    A[yy > 592] = 0; ring = lambda x, y, r, w, f: g.ellipse([z * (PX + x - r), z * (y - .20 * r), z * (PX + x + r), z * (y + .20 * r)], outline=f, width=w * z)
    lag = Image.new('RGBA', ut.size); g = ImageDraw.Draw(lag)
    for x, y, r in bak + fram + stege: g.ellipse([z * (PX + x - 1.9 * r), z * (y - .32 * r), z * (PX + x + 1.9 * r), z * (y + .52 * r)], fill=(47, 110, 140, 90)); ring(x, y + .05 * r, 2.5 * r, 5, (232, 247, 251, 215))
    ut.alpha_composite(lag); ut = ut.resize((W, HH), Image.LANCZOS); ovan = Image.new('RGBA', ut.size); ovan.paste(Image.fromarray(A), (PX, 0)); ut.alpha_composite(ovan)
    return ut
@ark
def brygga(): klipp('brygga.jpeg', 14, ['y', 'brygga', 'oarna'], kontur=5, hal=900); (H / 'brygga.png').unlink()          # bara öarna används, bryggan är `badbrygga`
@ark
def badbrygga():
    """Flows brygga är 2,5 gånger så bred som hög: två plankor och benet i mitten tas bort, så att den blir större i fikapausen"""
    klipp('badbrygga.jpeg', 14, ['badbrygga'], kontur=5, hal=900); A = np.asarray(oppna('badbrygga')).astype(float); d = np.sqrt(((A[..., :3] - np.array([251, 214, 214])) ** 2).sum(-1)); A[..., 3] *= np.clip((d - 34) / 22, 0, 1)          # bottnens rosa i stegens öglor och mellan stegpinnarna
    r = oppna('badbrygga').getchannel('A'); A[:, :round(.2 * r.width), 3] = np.asarray(r)[:, :round(.2 * r.width)]          # repet är ljust: rörs inte
    m = A[..., 3] > 120; op = nd.binary_dilation(nd.binary_opening(m, np.ones((13, 13))), iterations=2); op[:, :round(.7 * r.width)] = True; A[..., 3] = np.where(op, A[..., 3], 0); im = Image.fromarray(A.astype('uint8')); k = im.width / 2242; a, c = round(838 * k), round(1383 * k); V, HO = np.asarray(im.crop((0, 0, a, im.height))).astype(float), np.asarray(im.crop((c, 0, im.width, im.height))).astype(float)
    # skarven mitt på en planka tonas över 60 px
    n = 60; w = np.linspace(0, 1, n)[None, :, None]; fog = V[:, -n:] * (1 - w) + np.asarray(im.crop((c - n, 0, c, im.height))).astype(float) * w; ut = Image.fromarray(np.concatenate([V[:, :-n], fog, HO], 1).clip(0, 255).astype('uint8')); ut.save(H / 'badbrygga.png')
    i_vatten(ut, False).save(H / 'brygga-i-vatten.png'); i_vatten(ut, True).save(H / 'bryggan-fika.png')
@ark
def bastu(): klipp('bastu.jpeg', 14, ['bastun-fika'], kontur=5)
@ark
def pirog(): klipp('pirog.jpeg', 14, ['pirogen-fika'])
def matt():
    """klippans ovankant, färger och de andra bildernas mått -> matt.json (klipp-helsingfors.py läser den)"""
    m = json.loads((H / 'matt.json').read_text()); A = np.asarray(oppna('klippa')); a = A[..., 3] > 128; h, b = a.shape; x = np.linspace(.004 * b, .996 * b, 25).round().astype(int); topp = nd.gaussian_filter1d(a.argmax(0).astype(float), 6)
    m['PROFIL'] = [round(float(topp[i] / h), 4) for i in x]; f = lambda y0, y1: '#%02X%02X%02X' % tuple(int(v) for v in np.median(A[int(y0 * h):int(y1 * h)][a[int(y0 * h):int(y1 * h)]][:, :3], axis=0)); m['KLIPPA_O'], m['KLIPPA_N'] = f(.1, .4), f(.85, 1)
    (H / 'matt.json').write_text(json.dumps(m, indent=1)); print(m)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
