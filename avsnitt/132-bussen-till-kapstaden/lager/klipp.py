#!/usr/bin/env python3
"""Klipper Kapstadens lager (132) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png och kapstaden.jpg. Som 129/lager/klipp.py.
Bottnen är ljust rosa, blå eller grön där saken själv är ljus: K.lager (120/lager/klipp.py) mäter avståndet till bottnens färg."""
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
oppna = lambda n: Image.open(H / f'{n}.png').convert('RGBA')
def sval(n):
    a = np.asarray(oppna(n)).astype(float); l = a[..., :3] @ [.3, .59, .11]; f = (a[..., :3] - l[..., None]) * .3; a[..., :3] = (255 - (255 - l[..., None]) * .9) + f + [-4, 1, 2]; Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H / f'{n}.png')
@ark
def berg(): klipp('1-berg.jpeg', 20, ['berg'], 6)
@ark
def moln(): klipp('2-moln.jpeg', 20, ['molnbank', 'molnduk-2', 'molnduk-1'], 6)          # K.lager läser arket från vänster: den lilla duken kommer före den stora
@ark
def bakgrund():
    """himlen, havet och sanden ur Flow. De yttersta 5 % jämnas ut i sidled, eftersom bilden läggs spegelvänd bredvid sig själv"""
    J = np.asarray(Image.open(O / '3-bakgrund.jpeg').convert('RGB')).astype(float)[8:-8, 60:-60]; h, b = J.shape[:2]; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    # horisonten och vattenlinjen flyttas till HORISONT och STRAND i matt.json (av 923): himlen sträcks och havet trycks ihop lite, var remsa för sig
    M = json.loads((H / 'matt.json').read_text()); rad = J.mean(1); hor = 1 + int(np.argmax(np.abs(np.diff(rad.sum(1)))[:round(.6 * h)])); vatten = next(y for y in range(hor + 40, h) if rad[y, 0] > 225 and rad[y:y + 60, 2].max() < rad[y, 2] + 1 and rad[y, 0] - rad[y, 2] > 18)
    print('horisont', round(hor / h * 923), 'vattenlinje', round(vatten / h * 923)); grans = [(0, hor, 0, round(M['HORISONT'] / 923 * h)), (hor, vatten, round(M['HORISONT'] / 923 * h), round(M['STRAND'] / 923 * h)), (vatten, h, round(M['STRAND'] / 923 * h), h)]; J = Image.fromarray(J.clip(0, 255).astype('uint8')); ut = Image.new('RGB', (b, h))
    for a0, a1, c0, c1 in grans: ut.paste(J.resize((b, c1 - c0), Image.LANCZOS, box=(0, a0, b, a1)), (0, c0))
    ut.save(H / 'kapstaden.jpg', quality=93); print('kapstaden.jpg', ut.size)
@ark
def laga(): klipp('4-laga-hus.jpeg', 16, ['laga-1', 'laga-skorpor', 'laga-3'], 6)
@ark
def buskar():
    klipp('5-buskar.jpeg', 20, ['gras-1', 'buske', 'gras-2', 'buske-liten'], 6, 400)          # från vänster
    # busken utan blommor (slutet, där den stora blomman ställs i den): blommorna målas över med bladmassans gröna, och det som sticker utanför tas bort
    a = np.asarray(oppna('buske-liten')).astype(float); full = a[..., 3] > 128; rosa = full & (a[..., 0] > a[..., 1] + 12); rosa = nd.binary_dilation(rosa, iterations=5); gron = nd.binary_opening(full & ~rosa, iterations=6); h, b = full.shape
    y, x = np.mgrid[:h, :b]; kropp = gron.copy()
    for cx, cy, r in ((.235, .43, .19), (.36, .24, .15), (.66, .25, .15), (.785, .43, .18)): kropp |= (x - cx * b) ** 2 + (y - cy * h) ** 2 < (r * b) ** 2          # nya rundade bladmassor där blommorna satt
    kropp = nd.binary_fill_holes(kropp)
    rgb = np.where((kropp & (rosa | ~full))[..., None], np.median(a[:round(.45 * h)][gron[:round(.45 * h)]][:, :3], 0) + nd.gaussian_filter(np.random.default_rng(1).normal(0, 5, (h, b)), 1)[..., None], a[..., :3]); alfa = nd.gaussian_filter(kropp.astype(float), 1.2) * 255
    im = Image.fromarray(np.dstack([rgb, alfa]).clip(0, 255).astype(np.uint8)); im = im.crop(im.getchannel('A').point(lambda v: 255 * (v > 8)).getbbox()); im.save(H / 'buske-gron.png'); print('buske-gron', im.size)
@ark
def fyr(): klipp('6-fyr.jpeg', 16, ['fyr', 'bat'], 6, 500)
@ark
def dyn():
    """nederkanten tonar ut i sandens egen färg, så att dynen växer upp ur stranden"""
    klipp('7-dyn.jpeg', 18, ['dyn', 'dyn-lag'], 6); sand = np.array([int(json.loads((H / 'matt.json').read_text())['SAND_N'][i:i + 2], 16) for i in (1, 3, 5)])          # från vänster
    for n in ('dyn-lag', 'dyn'):
        a = np.asarray(oppna(n)).astype(float); h = a.shape[0]; u = np.clip((np.arange(h) / h - .5) / .47, 0, 1); u = (u * u * (3 - 2 * u))[:, None, None]; a[..., :3] = a[..., :3] * (1 - u) + sand * u; a[..., 3:] *= np.clip((h - 1 - np.arange(h)) / (.07 * h), 0, 1)[:, None, None]
        Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H / f'{n}.png')
@ark
def stenar():
    """svalare och ljusare grå än Flow gav, så att den bruna klippgrävlingen skiljer sig från stenarna"""
    klipp('8-stenar.jpeg', 18, ['sittsten', 'stenhog', 'rund-sten', 'smastenar'], 6)          # från vänster
    for n in ('sittsten', 'stenhog', 'rund-sten', 'smastenar'): sval(n)
@ark
def platta():
    """husraden, och samma hus stora och nära: de två högsta, klippta innanför väggarna och ställda vägg i vägg. Taken hamnar ovanför fönstret"""
    klipp('9-platta-hus.jpeg', 16, ['platta-hus'], 6)
    im = oppna('platta-hus'); im = im.crop((0, 0, im.width, im.height - 6)); vagg = {2: (536, 797), 4: (1160, 1511)}; ut = Image.new('RGBA', (sum(vagg[n][1] - vagg[n][0] for n in (2, 4, 2, 4, 2)), im.height)); x = 0
    for n in (2, 4, 2, 4, 2): b = im.crop((vagg[n][0], 0, vagg[n][1], im.height)); ut.paste(b, (x, 0), b); x += b.width
    ut.save(H / 'hoga-hus.png'); print('hoga-hus', ut.size)
@ark
def fika():
    """fikapausens saker. Solens strålar sitter lösa från solen, därför ihop=16. Den varma stenen och solen snett ovanför blir en bild"""
    K.KONTUR = 5; K.lager('10-fika.jpeg', 20, ['blomman-knopp', 'skorpan-fika', 'stenen-platt', 'blomman-fika', 'solen'], hal=10 ** 9, ihop=16); K.KONTUR = 9          # efter mitten, från vänster
    sval('stenen-platt'); st, sol = oppna('stenen-platt'), oppna('solen')          # samma grå som stenarna i stopp 3
    # åtta strålar i stället för tolv, så att kritan hinner rita dem alla: skivan för sig och den översta strålen vriden åtta gånger
    a = np.asarray(sol).copy(); lab, _ = nd.label(a[..., 3] > 100); skiva = lab[sol.height // 2, sol.width // 2]; cy, cx = nd.center_of_mass(lab == skiva); topp = min((i for i in range(1, lab.max() + 1) if i != skiva), key=lambda i: nd.center_of_mass(lab == i)[0]); r = round(max(cx, cy)) + 6
    def del_(i): q = a.copy(); q[..., 3] = q[..., 3] * nd.binary_dilation(lab == i, iterations=3); ut = Image.new('RGBA', (2 * r, 2 * r)); ut.paste(Image.fromarray(q), (round(r - cx), round(r - cy))); return ut
    sol = del_(skiva); strale = del_(topp)
    for n in range(8): sol.alpha_composite(strale.rotate(45 * n, Image.BICUBIC))
    sol = sol.resize((330, round(330 * sol.height / sol.width)), Image.LANCZOS); ner = sol.height - 40; ut = Image.new('RGBA', (st.width, ner + st.height)); ut.alpha_composite(st, (0, ner)); ut.alpha_composite(sol, (0, 0)); ut.save(H / 'stenen-fika.png'); print('stenen-fika', ut.size, 'stenens överkant', round(ner / ut.height, 3))
    for n in ('skorpan-fika', 'blomman-fika', 'stenen-fika'): im = oppna(n); ut = Image.new('RGBA', (im.width + 28, im.height + 28)); ut.paste(im, (14, 14)); ut.save(H / f'{n}.png')          # luft runt om: annars får kritans kontur knölar där bilden slutar
def luft(n, l=14):
    im = oppna(n); im = im.crop(im.getchannel('A').point(lambda v: 255 * (v > 8)).getbbox()); ut = Image.new('RGBA', (im.width + 2 * l, im.height + 2 * l)); ut.paste(im, (l, l)); ut.save(H / f'{n}.png'); return ut
@ark
def protea():
    """fikapausens blomma sedan 28/12 (Sanna: "too simple"): Sydafrikas stora protea från sidan. protea-krans är bara kronbladen, lite mörkare: de vecklas ut bakom när blomman öppnar sig"""
    klipp('11-protea.jpeg', 20, ['protea-fika'], 4, 400); im = luft('protea-fika'); a = np.asarray(im).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]
    rosa = nd.binary_opening((a[..., 3] > 128) & (r > g + 25), iterations=3); lab, n = nd.label(rosa); rosa = nd.binary_fill_holes(lab == 1 + np.argmax(nd.sum(rosa, lab, range(1, n + 1))))
    a[..., :3] *= .9; a[..., 3] = np.minimum(a[..., 3], nd.gaussian_filter(rosa.astype(float), 1.4) * 255); Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H / 'protea-krans.png'); print('protea', im.size)
@ark
def strand():
    """fikapausens strand (Sanna 28/12, i stället för den varma stenen): runda granitblock, havet och sanden. Stenarna får samma svala grå som i stopp 3"""
    klipp('12-strand.jpeg', 16, ['strand-fika'], 5); im = luft('strand-fika'); a = np.asarray(im).astype(float); r, b = a[..., 0], a[..., 2]; l = a[..., :3] @ [.3, .59, .11]
    sten = nd.binary_fill_holes(nd.binary_opening((a[..., 3] > 60) & (l < 200) & (np.ptp(a[..., :3], 2) < 45) & (r > b - 4), iterations=4)); w = nd.gaussian_filter(sten.astype(float), 1.5)[..., None]
    gra = (255 - (255 - l[..., None]) * .9) + (a[..., :3] - l[..., None]) * .3 + [-4, 1, 2]; a[..., :3] = a[..., :3] * (1 - w) + gra * w
    a[:293, 600:2160, 3] *= w[:293, 600:2160, 0]          # havets överkant rak och utan ljus rand
    Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H / 'strand-fika.png'); print('strand', im.size)
@ark
def pingvin():
    """pingvinen som badar: kropp, huvud och vinge utan vit kant. Halsens nederkant tonar ut, så att ingen linje syns mot kroppen"""
    klipp('13-pingvin.jpeg', 20, ['pingvin-kropp', 'pingvin-huvud', 'pingvin-vinge'], 3)
    a = np.asarray(oppna('pingvin-huvud')).astype(float); h = a.shape[0]; a[..., 3] *= np.clip((h * .985 - np.arange(h)) / (.10 * h), 0, 1)[:, None]; Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H / 'pingvin-huvud.png')
@ark
def kaka():
    """den flätade kakan (koeksister, Sanna 28/12) i fikapausen och i kiosken: lite tjockare än Flow ritade den. Fatet läggs under i stopp/klipp-kapstaden.py"""
    klipp('14-kaka.jpeg', 20, ['kaka-fika'], 4); im = oppna('kaka-fika'); im.resize((1500, round(1500 * im.height / im.width * 1.392)), Image.LANCZOS).save(H / 'kaka-fika.png'); print('kaka', Image.open(H / 'kaka-fika.png').size)
@ark
def kiosk():
    """kiosken där kafépersonen säljer kakan. Marklinjen klipps bort. kiosk-markis är markisen för sig: den ligger framför personen"""
    a = np.asarray(Image.open(O / '15-kiosk.jpeg').convert('RGB')).copy(); a[1414:] = np.median(a[:200, :200], (0, 1)); f = O / 'kiosk-tmp.png'; Image.fromarray(a).save(f); klipp(f.name, 16, ['kiosk'], 5); f.unlink()
    im = oppna('kiosk'); a = np.asarray(im).copy(); y, x = np.mgrid[:im.height, :im.width]; r, g, b = [a[..., i].astype(int) for i in range(3)]; ljus = (r + g + b > 330) & (a[..., 3] > 128)
    topp = next(i for i in range(im.height) if b[i, im.width // 4] - r[i, im.width // 4] > 40 and a[i, im.width // 4, 3] > 200); m = ljus & (y > topp) & (y < topp + 212); lab, n = nd.label(m); m = lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1)))
    a[..., 3] = np.minimum(a[..., 3], nd.gaussian_filter(m.astype(float), 1) * 255); Image.fromarray(a).save(H / 'kiosk-markis.png'); print('kiosk', im.size, 'markis', topp)
@ark
def stad():
    """raden med låga hus i glada färger (Sanna 28/12): ändarna klipps raka, så att raderna kan stå vägg i vägg"""
    klipp('16-stad.jpeg', 16, ['stad'], 5); im = oppna('stad'); im = im.crop((24, 0, im.width - 27, im.height - 6)); im.save(H / 'stad.png'); print('stad', im.size)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
