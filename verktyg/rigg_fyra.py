#!/usr/bin/env python3
"""Riggar ett djur på fyra ben (från sidan, vänt åt höger) ur EN bild: huvud med hals, öron, ben, svans (och vinge).

Delarna klipps med linjer och polygoner i <mapp>/delar-spec.json (bildens px, 1024-rutan), så att allt kommer
ur samma bild och fläckar och färger stämmer (Flow-redigeringar ritar om djuret, 075 2026-12-06):

  {"bild": "ko-fyra.jpeg", "kant": 10, "rot": 80, "lapp": [x0, y0, x1, y1],        lapp: ren kroppsfärg att laga hål med
   "huvud": {"hals": [[x1, y1], [x2, y2]], "vrid": [x, y], "tona": 45, "lapp": [...]},   huvudet = sidan till höger om halslinjen
   "ben-1": {"poly": [[x, y], ...], "vrid": [x, y]}, ...                                 ben-1 längst bak; udda = bortre (bakom)
   "svans": {"poly": [...], "vrid": [x, y]},
   "ora-1": {"poly": [...], "vrid": [x, y]},                                            öron sitter på huvudet
   "vinge": {"poly": [...], "vrid": [x, y], "inne": true}}                              inne: ligger på kroppen, kroppen lagas under

Ben, svans och öron får en rundad rot i sin egen färg ROT px in bakom kroppen/huvudet (långa rötter), och
vit kant med tunn_kant (KANT px). Huvudet har kant runt allt utom halsen, där det tonas ut över kroppen
(TONA px), så att huvudet kan nicka och sänkas mot maten utan skarv. Hål som delarna lämnar i kroppen
och huvudet lagas med kritstruktur ur 'lapp'. Skriver cut/<namn>-<del>.png, <namn>-rigg.json och prov.jpg.

  python3 verktyg/rigg_fyra.py assets/rekvisita/ko-fyra ko
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).parent))
import egen_kant, tunn_kant

mapp, namn = Path(sys.argv[1]), sys.argv[2]
S = json.load(open(mapp / 'delar-spec.json'))
N, ROT = S.get('kant', 10), S.get('rot', 80)
(mapp / 'cut').mkdir(exist_ok=True)
egen_kant.klipp(mapp / S['bild'], mapp / 'cut' / f'{namn}-hel.png')
A = np.asarray(Image.open(mapp / 'cut' / f'{namn}-hel.png').convert('RGBA')).astype(np.float32)
fyll = tunn_kant.fyllning(A.astype(np.uint8))
yy, xx = np.mgrid[:1024, :1024]


def poly(p):
    im = Image.new('L', (1024, 1024)); ImageDraw.Draw(im).polygon([tuple(q) for q in p], fill=1)
    return np.asarray(im) > 0


def laga(rgb, hal, ruta):
    """Fyll hålet med kritstruktur ur rutan, färgjusterad mot hålets omgivning, mjuk kant."""
    x0, y0, x1, y1 = ruta; T = A[y0:y1, x0:x1, :3]; h, w = T.shape[:2]
    if not hal.any(): return rgb
    ring = ndimage.binary_dilation(hal, iterations=8) & ~hal & (fyll_kvar if 'fyll_kvar' in globals() else fyll)
    tex = T[(yy + 37 * (xx // w)) % h, xx % w]   # förskjut raderna per kolumnblock, så att rutan inte syns som ett rutnät
    if ring.any(): tex = tex - T.reshape(-1, 3).mean(0) + rgb[ring].mean(0)
    vikt = ndimage.gaussian_filter(ndimage.binary_dilation(hal, iterations=3).astype(float), 3)[..., None]
    return rgb * (1 - vikt) + tex * vikt


def med_kant(rgb, m, n=N):
    r, al = tunn_kant.ny_alfa(np.dstack([rgb, m * 255]).astype(np.uint8), n)
    return np.dstack([r, al * 255]).astype(np.float32)


def rot(m, vrid, mot, r_min=12):
    """Rundad rot (kapsel) från vridpunkten mot 'mot', lika bred som delen vid vridpunkten."""
    px, py = vrid; dx, dy = mot[0] - px, mot[1] - py; L = np.hypot(dx, dy) or 1; ux, uy = dx / L, dy / L
    nara = m & (np.hypot(xx - px, yy - py) < 45)
    r = max(r_min, np.sqrt(nara.sum() / np.pi) * 0.85)
    t = np.clip((xx - px) * ux + (yy - py) * uy, -r, ROT)
    kaps = np.hypot(xx - (px + t * ux), yy - (py + t * uy)) < r
    farg = np.median(A[nara | (m & (np.hypot(xx - px, yy - py) < 90))][:, :3], 0)
    return kaps, farg


# huvudet: allt till höger om halslinjen (riktningen P1 → P2, huvudet på den sidan där kryssprodukten < 0)
H = S['huvud']; (x1, y1), (x2, y2) = H['hals']
L = np.hypot(x2 - x1, y2 - y1)
d_hals = ((x2 - x1) * (yy - y1) - (y2 - y1) * (xx - x1)) / L   # < 0 på huvudsidan, > 0 på kroppssidan (px)
langs = ((xx - x1) * (x2 - x1) + (yy - y1) * (y2 - y1)) / L    # läget längs linjen
inom = (langs > -60) & (langs < L + 60)
huvudsida = fyll & (d_hals < 0) & inom
lab, n = ndimage.label(huvudsida)
if n > 1: huvudsida = lab == (1 + np.argmax(ndimage.sum(huvudsida, lab, range(1, n + 1))))

delar = {k: v for k, v in S.items() if k.startswith(('ben', 'svans', 'ora', 'vinge'))}
def delmask(v):
    m = fyll & poly(v['poly'])
    if 'flod' in v:   # örat eller svansen ligger över kroppen: bara det som hänger ihop med fröet innanför delens mörka kontur
        lum = A[..., :3].min(2); inne = m & (lum > v.get('lum', 150)) & (lum < 232)
        lab, _ = ndimage.label(inne); x, y = v['flod']; m = ndimage.binary_dilation(lab == lab[y, x], iterations=6) & m
    return m
dm = {k: delmask(v) for k, v in delar.items()}
for k in dm:
    if not k.startswith('ora') and not delar[k].get('inne'): dm[k] &= ~huvudsida
kropp_fyll = fyll & ~huvudsida
for k, m in dm.items():
    if not k.startswith('ora'): kropp_fyll &= ~m
huvud_fyll = huvudsida.copy()
for k, m in dm.items():
    if k.startswith('ora'): huvud_fyll &= ~m; kropp_fyll &= ~m

# kroppen: hålen (där en del låg över kroppen) lagas, sedan ny kant
kropp_form = ndimage.binary_fill_holes(ndimage.binary_closing(kropp_fyll, iterations=18)) & ~huvudsida
for k, v in delar.items():
    if v.get('inne'): kropp_form |= dm[k]
for k, m in dm.items():   # benens och svansens område hör inte till kroppen (stängningen kan dra in dem)
    if not delar[k].get('inne') and not k.startswith('ora'): kropp_form &= ~(m & ~ndimage.binary_dilation(kropp_fyll, iterations=2))
fyll_kvar = kropp_fyll
hal = kropp_form & ~kropp_fyll
for k, v in delar.items():
    if v.get('inne'): hal |= dm[k]
krgb = laga(A[..., :3].copy(), hal, S['lapp'])
KROPP = med_kant(krgb, kropp_form)
# där ben och svans är avklippta får kroppen ingen vit kant utan en mjuk kant, så att delen bakom fortsätter utan skarv
for k, m in dm.items():
    if delar[k].get('inne') or k.startswith('ora'): continue
    nara = ndimage.binary_dilation(m, iterations=N + 3)
    KROPP[ndimage.binary_dilation(m, iterations=1) & ~kropp_form, 3] = 0
    dist = ndimage.distance_transform_edt(~m)
    mjuk = nara & kropp_form & (dist < 10)
    KROPP[mjuk, 3] = np.minimum(KROPP[mjuk, 3], 255 * np.clip(dist[mjuk] / 10, 0, 1))
# vid halsen: ingen vit kant, kroppen fortsätter HALS px in under huvudet (bildens egna pixlar) och tonas ut,
# så att det som syns när huvudet nickar är kroppsfärg, inte en vit kant eller ett hål
HALS = H.get('hals_in', 40)
inunder = fyll & (d_hals <= 0) & (d_hals > -HALS) & inom & ndimage.binary_dilation(kropp_form, iterations=HALS + 4)
KROPP[(d_hals < 0) & inom & ~inunder, 3] = 0
KROPP[inunder, :3] = A[inunder, :3]; KROPP[inunder, 3] = 255 * np.clip((d_hals[inunder] + HALS) / 15, 0, 1)
cy, cx = ndimage.center_of_mass(kropp_form)

# huvudet: lagat där öronen satt, kant runt om, men vid halsen tonas det ut över kroppen
huvud_form = ndimage.binary_fill_holes(ndimage.binary_closing(huvud_fyll, iterations=12)) & (d_hals < 0)
fyll_kvar = huvud_fyll
hrgb = laga(A[..., :3].copy(), huvud_form & ~huvud_fyll, H.get('lapp', S['lapp']))
HUVUD = med_kant(hrgb, huvud_form)
TONA = H.get('tona', 45)
band = fyll & (d_hals > -N - 2) & (d_hals < TONA) & inom & ndimage.binary_dilation(huvud_form, iterations=TONA + N + 4)
ramp = np.clip(1 - d_hals / TONA, 0, 1)
HUVUD[band, :3] = A[band, :3]; HUVUD[band, 3] = 255 * ramp[band]
hy, hx = ndimage.center_of_mass(huvud_form)

rigg = {'huvud': {'fil': f'cut/{namn}-huvud.png', 'vridpunkt': H['vrid']}}
bilder = {'body': KROPP, 'huvud': HUVUD}
for k, v in delar.items():
    m = dm[k]
    if v.get('inne'):   # vingen: ingen vit kant (den ligger på kroppen), mjuk kant i alfa
        al = ndimage.gaussian_filter(ndimage.binary_dilation(m, iterations=1).astype(float), 1.2)
        im = A.copy(); im[..., 3] = 255 * al
    else:
        mot = (hx, hy) if k.startswith('ora') else (cx, cy)
        kaps, farg = rot(m, v['vrid'], mot)
        rgb = A[..., :3].copy(); ny = kaps & ~m; rgb[ny] = farg
        im = med_kant(rgb, m | kaps)
        if k.startswith('ora') or 'flod' in v:   # över kroppen eller huvudet: ingen vit kant där, bara delens egen kontur (mjuk alfa)
            over = ndimage.binary_erosion(fyll, iterations=2) & ~m
            im[over, 3] = 0
            ny_al = ndimage.gaussian_filter(m.astype(float), 1.0) * 255
            inne = ndimage.binary_dilation(m, iterations=N + 2) & fyll
            im[inne, 3] = np.where(m[inne] | kaps[inne], np.maximum(ny_al[inne], 255 * kaps[inne]), 0)
    bilder[k] = im; rigg[k] = {'fil': f'cut/{namn}-{k}.png', 'vridpunkt': v['vrid']}
for k, im in bilder.items():
    Image.fromarray(im.clip(0, 255).astype(np.uint8)).save(mapp / 'cut' / f'{namn}-{k}.png', optimize=True)

ben = sorted(k for k in rigg if k.startswith('ben'))
oron = sorted(k for k in rigg if k.startswith('ora'))
lager = ['svans'] * ('svans' in rigg) + [b for b in ben if int(b[4:]) % 2] + [b for b in ben if not int(b[4:]) % 2] \
        + ['body'] + ['vinge'] * ('vinge' in rigg) + oron + ['huvud']
json.dump({'storlek': 1024, 'kropp': f'cut/{namn}-body.png', 'lager': lager, 'delar': rigg,
           'oga': S.get('oga'), 'mun': S.get('mun')}, open(mapp / f'{namn}-rigg.json', 'w'), indent=2, ensure_ascii=False)

# prov: vilan, och samma med delarna vridna (huvudet ner, öron, svans, benen i steg), sida vid sida
def bygg(vinkel):
    ut = Image.new('RGBA', (1024, 1024), (205, 232, 168, 255))
    for k in lager:
        im = Image.fromarray(bilder[k].clip(0, 255).astype(np.uint8))
        g = vinkel.get(k, 0)
        if k in ('ora-1', 'ora-2') and 'huvud' in vinkel:   # öronen följer huvudet
            im = im.rotate(g, center=tuple(rigg[k]['vridpunkt']), resample=Image.BICUBIC)
            im = im.rotate(vinkel['huvud'], center=tuple(H['vrid']), resample=Image.BICUBIC)
        elif g: im = im.rotate(g, center=tuple(rigg[k]['vridpunkt']), resample=Image.BICUBIC)
        ut.alpha_composite(im)
    return ut.convert('RGB')
VR = {'huvud': -14, 'ora-1': 8, 'ora-2': -8, 'svans': 14, 'vinge': 6, **{b: (14 if int(b[4:]) % 2 else -14) for b in ben}}
VR2 = {'huvud': 10, 'ora-1': -8, 'ora-2': 8, 'svans': -14, 'vinge': -4, **{b: (-14 if int(b[4:]) % 2 else 14) for b in ben}}
prov = Image.new('RGB', (3072, 1024)); [prov.paste(bygg(v), (i * 1024, 0)) for i, v in enumerate(({}, VR, VR2))]
prov.resize((1536, 512)).save(mapp / 'prov.jpg', quality=85)
print(json.dumps({'lager': lager, **{k: r['vridpunkt'] for k, r in rigg.items()}}, ensure_ascii=False))
