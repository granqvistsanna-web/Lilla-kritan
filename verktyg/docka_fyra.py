#!/usr/bin/env python3
"""Sätter ihop ett djur på fyra ben ur ett Flow-dockark: varje del ritad hel och för sig (kropp, huvud med hals,
öron, ben, svans, vinge), så att inget behöver klippas isär och lederna blir mjuka (075, Sanna 2026-12-06:
"the rigs look jagged and too hard to do, might need to rethink flow image").

  python3 verktyg/docka_fyra.py <mapp> <namn> --visa     numrerar bitarna på arket (bitar.jpg), i läsordning
  python3 verktyg/docka_fyra.py <mapp> <namn>            sätter ihop enligt <mapp>/docka-spec.json

docka-spec.json (px; 'fäste' i bitens egen ruta som andel 0–1 av dess bredd/höjd, 'plats' i riggens 1024-ruta):
  {"ark": "dockark.jpeg", "skala": 0.8, "kant": 10,
   "delar": {"body":  {"bit": 0, "plats": [470, 520]},                         kroppens mitt
             "huvud": {"bit": 1, "fäste": [0.2, 0.8], "plats": [700, 380]},     halsens ände → vridpunkt
             "ora-1": {"bit": 2, "fäste": [0.9, 0.6], "plats": [690, 230], "vrid": 20},
             "ben-1": {"bit": 5, "fäste": [0.5, 0.1], "plats": [330, 700]}, ...  ben-1 längst bak, udda = bortre
             "svans": {"bit": 9, "fäste": [0.5, 0.05], "plats": [150, 430]}},
   "oga": [x, y, r] eller [[x, y, r], [x, y, r]] (två ögon, ansiktet mot kameran), "mun": [x, y, bredd]}
'vrid' vrider biten (grader) innan den läggs. 'skala' per del: ett tal eller [bredd, höjd].
"mal": {"skala": 1, "plats": [tagningens mitt-x, nederkant]} lägger riggen i tagningens egna koordinater, så platser kan mätas direkt i tagningen. 'spegla': true vänder den. Skriver cut/<namn>-<del>.png,
<namn>-rigg.json (vridpunkt = plats) och prov.jpg (tagning 1, vilan med tagningens kontur i rött, två vridna lägen).
Målet: vilan ska se ut som tagning 1 (samma proportioner); passa 'skala', 'plats' och 'vrid' per del mot den röda konturen.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).parent))
import tunn_kant

mapp, namn = Path(sys.argv[1]), sys.argv[2]
S = json.load(open(mapp / 'docka-spec.json')) if (mapp / 'docka-spec.json').exists() else {}
ark = mapp / S.get('ark', 'dockark.jpeg')
(mapp / 'cut').mkdir(exist_ok=True)
# egen_kant tappar små bitar (öronen), så här räcker allt som inte är vitt; tunn_kant ritar om kanten per del
J = np.asarray(Image.open(ark).convert('RGB'))
m = ndimage.binary_fill_holes(ndimage.binary_closing(J.min(2) < 246, iterations=3))
A = np.dstack([J, m * 255]).astype(np.uint8)
# bitarna räknas på färgytan utan den vita kanten (kanterna kan nudda varandra), och får tillbaka sin kant efteråt
fyll = ndimage.binary_fill_holes(ndimage.binary_closing(J.min(2) < 226, iterations=2))
lab0, _ = ndimage.label(fyll)
_, (iy, ix) = ndimage.distance_transform_edt(lab0 == 0, return_indices=True)
lab = np.where(m & (ndimage.distance_transform_edt(lab0 == 0) < 14), lab0[iy, ix], 0)
rutor = [r for r in ndimage.find_objects(lab) if r is not None and (r[0].stop - r[0].start) * (r[1].stop - r[1].start) > 900]
rutor = sorted(rutor, key=lambda r: (r[0].start // 120, r[1].start))   # läsordning: rader om 120 px, vänster till höger
ids = [np.bincount(lab[r][lab[r] > 0]).argmax() for r in rutor]   # vanligaste etiketten i rutan (rutor kan överlappa)
hel = ndimage.find_objects(lab)   # hela etikettens ruta: 'bit' klipper alltid ut hela delen, även om rutan i listan är en smula av den

if '--visa' in sys.argv:
    im = Image.open(ark).convert('RGB'); d = ImageDraw.Draw(im); f = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 40)
    for i, r in enumerate(rutor):
        d.rectangle([r[1].start, r[0].start, r[1].stop, r[0].stop], outline=(255, 0, 0), width=3)
        d.text((r[1].start + 4, r[0].start + 2), str(i), fill=(255, 0, 0), font=f)
        forst = ids.index(ids[i])
        print(i, 'x', r[1].start, r[1].stop, 'y', r[0].start, r[0].stop, '' if forst == i else f'(samma del som {forst})')
    im.save(mapp / 'bitar.jpg', quality=85); sys.exit()

SK, N = S.get('skala', 1.0), S.get('kant', 10)
rigg, bilder = {}, {}
for d, v in S['delar'].items():
    i = ids[v['bit']]; r = hel[i - 1]
    bit = A[r].copy(); bit[lab[r] != i] = 0
    if 'x' in v:   # två delar i samma bit (hönans fötter nuddar): bara kolumnerna x0–x1 (arkets px)
        x0 = r[1].start; bit[:, :max(0, v['x'][0] - x0)] = 0; bit[:, v['x'][1] - x0:] = 0
        lb, n = ndimage.label(bit[..., 3] > 0)   # bara största biten, inte smulor runt foten
        if n > 1: bit[lb != np.bincount(lb[lb > 0]).argmax()] = 0
        ys, xs = np.nonzero(bit[..., 3]); bit = bit[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    if v.get('mork'): f_ = bit[..., :3].min(2) < 226; bit[f_, :3] = (bit[f_, :3] * v['mork']).astype(np.uint8)   # bortre ben lite mörkare (djup)
    im = Image.fromarray(bit)
    if v.get('spegla'): im = im.transpose(Image.FLIP_LEFT_RIGHT)
    w, h = im.size
    fx, fy = v.get('fäste', [0.5, 0.5]); fx, fy = fx * w, fy * h
    if v.get('vrid'):   # vrid kring fästet
        stor = Image.new('RGBA', (w * 3, h * 3)); stor.paste(im, (w, h))
        im = stor.rotate(v['vrid'], center=(w + fx, h + fy), resample=Image.BICUBIC); fx, fy = fx + w, fy + h
    sk = v.get('skala', 1); sx, sy = (SK * sk[0], SK * sk[1]) if isinstance(sk, list) else (SK * sk, SK * sk)   # per del, eller [bredd, höjd]
    im = im.resize((round(im.width * sx), round(im.height * sy)), Image.LANCZOS); fx, fy = fx * sx, fy * sy
    duk = Image.new('RGBA', (1024, 1024)); px, py = v['plats']
    duk.paste(im, (round(px - fx), round(py - fy)), im)
    a = np.asarray(duk).copy()
    lb, n = ndimage.label(ndimage.binary_opening(a[..., 3] > 128, iterations=2))   # smulor runt delen bort
    if n > 1: a[..., 3][lb != np.bincount(lb[lb > 0]).argmax()] = 0
    a[a[..., 3] == 0, :3] = 255   # tunn_kant läser färgen också
    rgb, al = tunn_kant.ny_alfa(a, N)
    lb, n = ndimage.label(al > 0.08)   # tunn_kant kan ge kant runt kritkorn utanför delen
    if n > 1: al = al * (lb == np.bincount(lb[lb > 0]).argmax())
    if d in ('huvud', 'vinge') and 'body' in bilder and not v.get('kant_runt'):   # huvudets och vingens vita kant syns inte där det ligger över kroppen (ingen kantlinje över halsen); "kant_runt": true behåller kanten hela vägen runt (grisen: rosa huvud mot rosa kropp, Sanna 2026-12-06)
        al = np.where(~tunn_kant.fyllning(a) & (bilder['body'][..., 3] > 128), 0, al)
    bilder[d] = np.dstack([rgb, (al * 255).astype(np.uint8)])
    Image.fromarray(bilder[d]).save(mapp / 'cut' / f'{namn}-{d}.png', optimize=True)
    if d != 'body': rigg[d] = {'fil': f'cut/{namn}-{d}.png', 'vridpunkt': [px, py]}

ben = sorted(k for k in rigg if k.startswith('ben'))
oron = sorted(k for k in rigg if k.startswith('ora'))
lager = ['svans'] * ('svans' in rigg) + [b for b in ben if int(b[4:]) % 2] + [b for b in ben if not int(b[4:]) % 2] \
        + ['body'] + ['vinge'] * ('vinge' in rigg) + oron + ['huvud']
json.dump({'storlek': 1024, 'kropp': f'cut/{namn}-body.png', 'lager': lager, 'delar': rigg,
           'oga': S.get('oga'), 'mun': S.get('mun')}, open(mapp / f'{namn}-rigg.json', 'w'), indent=2, ensure_ascii=False)


ogon = [] if not S.get('oga') else S['oga'] if isinstance(S['oga'][0], list) else [S['oga']]
def bygg(vinkel):
    ut = Image.new('RGBA', (1024, 1024), (205, 232, 168, 255))
    for k in lager:
        im = Image.fromarray(bilder[k]); g = vinkel.get(k, 0)
        if k.startswith('ora'): im = im.rotate(g, center=tuple(rigg[k]['vridpunkt']), resample=Image.BICUBIC); g = vinkel.get('huvud', 0); k2 = 'huvud'
        else: k2 = k
        if k.startswith('ben'):   # trekvart: benen lyfts (trampar), de svänger inte; toppen ska ligga kvar under magen
            if g: im = im.transform(im.size, Image.AFFINE, (1, 0, 0, 0, 1, g), resample=Image.BICUBIC)
        elif g and k2 in rigg: im = im.rotate(g, center=tuple(rigg[k2]['vridpunkt']), resample=Image.BICUBIC)
        ut.alpha_composite(im)
    for x, y, r in ogon:   # ett öga (från sidan) eller två (ansiktet mot kameran)
        h = rigg['huvud']['vridpunkt']; g = np.radians(vinkel.get('huvud', 0))
        dx, dy = x - h[0], y - h[1]; x, y = h[0] + dx * np.cos(g) + dy * np.sin(g), h[1] - dx * np.sin(g) + dy * np.cos(g)
        ImageDraw.Draw(ut).ellipse([x - r, y - r * 1.12, x + r, y + r * 1.12], fill=(43, 37, 35))
    return ut.convert('RGB')
# vridna lägen: huvudet ±8°, öron och svans viftar, diagonala benpar lyfta 28 px (ben-1 + ben-4, sedan ben-2 + ben-3)
VR = {'huvud': -8, 'ora-1': 12, 'ora-2': -12, 'svans': 15, 'vinge': 8, **{b: (28 if b in ('ben-1', 'ben-4') else 0) for b in ben}}
VR2 = {'huvud': 8, 'ora-1': -12, 'ora-2': 12, 'svans': -15, 'vinge': -6, **{b: (28 if b in ('ben-2', 'ben-3') else 0) for b in ben}}
# målet: tagning 1 (<namn>-fyra.jpeg) läggs in i riggens ruta (samma höjd och fötter som vilan, eller 'mal': {skala, plats}),
# och dess kontur ritas rött över vilan, så att delarna kan passas in tills riggen ser ut som tagningen
def mal():
    f = mapp / S.get('tagning', f'{namn}-fyra.jpeg')
    if not f.exists(): return None, None
    T = np.asarray(Image.open(f).convert('RGB')); tm = ndimage.binary_fill_holes(T.min(2) < 226)
    ys, xs = np.nonzero(tm); T, tm = T[ys.min():ys.max() + 1, xs.min():xs.max() + 1], tm[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
    vila = np.max([b[..., 3] > 128 for b in bilder.values()], 0)
    vy, vx = np.nonzero(vila)
    M = S.get('mal', {}); sk = M.get('skala', (vy.max() - vy.min()) / tm.shape[0])
    px, py = M.get('plats', [(vx.min() + vx.max()) / 2, vy.max()])   # tagningens nederkant mitt
    w, h = round(tm.shape[1] * sk), round(tm.shape[0] * sk)
    duk, dm = Image.new('RGB', (1024, 1024), (255, 255, 255)), Image.new('L', (1024, 1024))
    at = (round(px - w / 2), round(py - h))
    duk.paste(Image.fromarray(T).resize((w, h)), at); dm.paste(Image.fromarray((tm * 255).astype(np.uint8)).resize((w, h)), at)
    m_ = np.asarray(dm) > 128
    return duk, m_ & ~ndimage.binary_erosion(m_, iterations=4)
tagn, linje = mal()
paneler = [bygg({}), bygg(VR), bygg(VR2)]
if tagn is not None:
    v = np.asarray(paneler[0]).copy(); v[linje] = (220, 40, 40); paneler = [tagn, Image.fromarray(v)] + paneler[1:]
prov = Image.new('RGB', (1024 * len(paneler), 1024)); [prov.paste(p_, (i * 1024, 0)) for i, p_ in enumerate(paneler)]
prov.resize((512 * len(paneler), 512)).save(mapp / 'prov.jpg', quality=85)
print(json.dumps({'lager': lager, **{k: r['vridpunkt'] for k, r in rigg.items()}}, ensure_ascii=False))
