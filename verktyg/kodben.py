#!/usr/bin/env python3
"""Ritar ben och svans i kod för ett djur på fyra ben (075, Sanna 2026-12-06: "version with no legs and draw legs in code",
"tail can be code too"). Kroppen kommer ur Flow utan ben och svans; här ritas delarna i samma kritstil
(platt fyllning med kritkorn, svag mörkare kritkant, klöv, tunn vit kant) som cut/<namn>-ben-N.png och -svans.png,
och läggs in i <namn>-rigg.json, så att scenen läser dem som förut.

  python3 verktyg/kodben.py <mapp> <namn>      läser <mapp>/kodben.json, kör efter docka_fyra.py

kodben.json (px i riggens 1024-ruta):
  {"farg": "#E6D6B8", "klov": "#4A3328", "kant": 10,
   "ben": {"ben-1": {"fot": [700, 900], "topp": 760, "bredd": 70, "mork": 0.88}, ...},   fot = klövens nederkant mitt; topp = där benet börjar (göms under magen)
   "svans": {"rot": [850, 520], "punkter": [[880, 560], [900, 640]], "bredd": 14, "tofs": "#2E2A28", "tofs_r": 26}}
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

mapp, namn = Path(sys.argv[1]), sys.argv[2]
K = json.load(open(mapp / 'kodben.json'))
R = json.load(open(mapp / f'{namn}-rigg.json'))
rng = np.random.default_rng(7)
hex_ = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))
SS = 3   # ritas i 3× och skalas ner: mjuka kanter


def krita(mask, farg, mork=1.0):
    """Platt kritfyllning: färg, fint korn, mjuka drag, svag mörkare kant inåt."""
    f = np.array(farg, float) * mork
    korn = ndimage.gaussian_filter(rng.normal(0, 1, mask.shape), 0.7) * 5 + ndimage.gaussian_filter(rng.normal(0, 1, mask.shape), [1, 6]) * 14
    rgb = np.clip(f[None, None] + korn[..., None], 0, 255)
    kant = mask & ~ndimage.binary_erosion(mask, iterations=4)
    kant = ndimage.gaussian_filter(kant.astype(float), 1.5) * mask
    rgb = rgb * (1 - 0.22 * kant[..., None])
    return rgb


def del_(ritare, _=None):
    """ritare() ger [(mask i 3x, färg, mörkning)]; delen får kritfärg och en jämn vit kant ('kant' px), mjuk i kanterna.
    (tunn_kant.ny_alfa duger inte här: den färgar smala delar, som svansen, med närmaste tjocka dels färg.)"""
    rgb = np.full((1024, 1024, 3), 255.0); tack = np.zeros((1024, 1024))
    stor = np.zeros((1024 * SS,) * 2, bool)
    for lager, farg, mork in ritare():
        L = np.asarray(lager) > 127; stor |= L
        m = L.reshape(1024, SS, 1024, SS).mean((1, 3))     # täckning 0–1
        rgb = rgb * (1 - m[..., None]) + krita(m > 0.5, farg, mork) * m[..., None]
        tack = np.maximum(tack, m)
    d = ndimage.distance_transform_edt(~stor) / SS
    alfa = (d <= K.get('kant', 10)).reshape(1024, SS, 1024, SS).mean((1, 3))
    return np.dstack([rgb.clip(0, 255), alfa * 255]).astype(np.uint8)


def ben(v):
    (fx, fy), topp, b = v['fot'], v['topp'], v.get('bredd', 70)
    def r():
        L, H = Image.new('L', (1024 * SS,) * 2), Image.new('L', (1024 * SS,) * 2)
        d, e = ImageDraw.Draw(L), ImageDraw.Draw(H)
        s = lambda *p: [q * SS for q in p]
        d.rounded_rectangle(s(fx - b / 2, topp, fx + b / 2, fy), radius=b / 2 * SS, fill=255)          # benet, rundat i toppen
        kh = b * 0.42                                                                              # klöven: lite bredare, rund botten
        e.rounded_rectangle(s(fx - b / 2 - 3, fy - kh, fx + b / 2 + 3, fy), radius=b * 0.28 * SS, fill=255)
        e.rectangle(s(fx - b / 2 - 3, fy - kh, fx + b / 2 + 3, fy - kh + b * 0.2), fill=255)
        mork = v.get('mork', 1)
        return [(L, hex_(K['farg']), mork), (H, hex_(K['klov']), mork)]
    return del_(r, None)


def svans(v):
    pts = [v['rot']] + v['punkter']; b = v.get('bredd', 14)
    def r():
        L, T = Image.new('L', (1024 * SS,) * 2), Image.new('L', (1024 * SS,) * 2)
        d, t = ImageDraw.Draw(L), ImageDraw.Draw(T)
        # mjuk kurva genom punkterna (Catmull-Rom)
        P = np.array([pts[0]] + pts + [pts[-1]], float); kurva = []
        for i in range(1, len(P) - 2):
            for u in np.linspace(0, 1, 20):
                p0, p1, p2, p3 = P[i - 1:i + 3]
                kurva.append(0.5 * (2 * p1 + (-p0 + p2) * u + (2 * p0 - 5 * p1 + 4 * p2 - p3) * u ** 2 + (-p0 + 3 * p1 - 3 * p2 + p3) * u ** 3))
        for (x0, y0), (x1, y1) in zip(kurva, kurva[1:]):
            d.line([x0 * SS, y0 * SS, x1 * SS, y1 * SS], fill=255, width=round(b * SS))
        for x, y in (kurva[0], kurva[-1]): d.ellipse([(x - b / 2) * SS, (y - b / 2) * SS, (x + b / 2) * SS, (y + b / 2) * SS], fill=255)
        x, y = kurva[-1]; rt = v.get('tofs_r', 26); dx, dy = np.subtract(kurva[-1], kurva[-4]); n = np.hypot(dx, dy); dx, dy = dx / n, dy / n
        # tofsen: en droppe längs svansens riktning (rund bak, spets ut)
        a = np.linspace(0, 2 * np.pi, 72); lx = rt * (1 - np.cos(a)) * 0.95; ly = rt * 0.62 * np.sin(a) * (1 - 0.35 * (1 - np.cos(a)) / 2) ** 1.5
        t.polygon([((x + dx * u - dy * w) * SS, (y + dy * u + dx * w) * SS) for u, w in zip(lx, ly)], fill=255)
        return [(L, hex_(K['farg']), 1), (T, hex_(v.get('tofs', '#2E2A28')), 1)]
    return del_(r, None)


for d, v in K.get('ben', {}).items():
    Image.fromarray(ben(v)).save(mapp / 'cut' / f'{namn}-{d}.png', optimize=True)
    R['delar'][d] = {'fil': f'cut/{namn}-{d}.png', 'vridpunkt': [v['fot'][0], v['fot'][1]]}
if 'svans' in K:
    Image.fromarray(svans(K['svans'])).save(mapp / 'cut' / f'{namn}-svans.png', optimize=True)
    R['delar']['svans'] = {'fil': f'cut/{namn}-svans.png', 'vridpunkt': K['svans']['rot']}
ben_ = sorted(k for k in R['delar'] if k.startswith('ben'))
oron = sorted(k for k in R['delar'] if k.startswith('ora'))
R['lager'] = ['svans'] * ('svans' in R['delar']) + [b for b in ben_ if int(b[4:]) % 2] + [b for b in ben_ if not int(b[4:]) % 2] \
    + ['body'] + oron + ['huvud']
json.dump(R, open(mapp / f'{namn}-rigg.json', 'w'), indent=2, ensure_ascii=False)
print('lager', R['lager'])


# prov.jpg igen, nu med kodbenen: tagningen, vilan med tagningens kontur i rött, och två lägen (diagonala benpar lyfta, huvud, öron, svans)
from PIL import ImageDraw as _D
S_ = json.load(open(mapp / 'docka-spec.json')); B = {d: Image.open(mapp / (R['kropp'] if d == 'body' else R['delar'][d]['fil'])).convert('RGBA') for d in R['lager']}
def bygg(v):
    ut = Image.new('RGBA', (1024, 1024), (205, 232, 168, 255)); hv = R['delar']['huvud']['vridpunkt']
    for d in R['lager']:
        im, g = B[d], v.get(d, 0)
        if d.startswith('ben') and g: im = im.transform(im.size, Image.AFFINE, (1, 0, 0, 0, 1, g), resample=Image.BICUBIC)
        elif d.startswith('ora'): im = im.rotate(g, center=tuple(R['delar'][d]['vridpunkt']), resample=Image.BICUBIC).rotate(v.get('huvud', 0), center=tuple(hv), resample=Image.BICUBIC)
        elif g: im = im.rotate(g, center=tuple(R['delar'][d]['vridpunkt']), resample=Image.BICUBIC)
        ut.alpha_composite(im)
    g = np.radians(v.get('huvud', 0))
    for x, y, r in (R['oga'] if isinstance(R['oga'][0], list) else [R['oga']]):
        dx, dy = x - hv[0], y - hv[1]; x, y = hv[0] + dx * np.cos(g) + dy * np.sin(g), hv[1] - dx * np.sin(g) + dy * np.cos(g)
        _D.Draw(ut).ellipse([x - r, y - r * 1.12, x + r, y + r * 1.12], fill=(43, 37, 35))
    return ut.convert('RGB')
T = np.asarray(Image.open(mapp / S_['tagning']).convert('RGB')); tm = ndimage.binary_fill_holes(T.min(2) < 226)
ys, xs = np.nonzero(tm); px, py = S_['mal']['plats']; dx, dy = round(px - (xs.min() + xs.max()) / 2), round(py - ys.max())
tagn = Image.new('RGB', (1024, 1024), 'white'); tagn.paste(Image.fromarray(T), (dx, dy))
lm = np.zeros((1024, 1024), bool); kant = tm & ~ndimage.binary_erosion(tm, iterations=4); yy, xx = np.nonzero(kant)
ok = (yy + dy >= 0) & (yy + dy < 1024) & (xx + dx >= 0) & (xx + dx < 1024); lm[yy[ok] + dy, xx[ok] + dx] = True
vila = np.asarray(bygg({})).copy(); vila[lm] = (220, 40, 40)
VR = {'huvud': -8, 'ora-1': 12, 'ora-2': -12, 'svans': 15, 'ben-1': -28, 'ben-4': -28}
VR2 = {'huvud': 8, 'ora-1': -12, 'ora-2': 12, 'svans': -15, 'ben-2': -28, 'ben-3': -28}
P = [tagn, Image.fromarray(vila), bygg(VR), bygg(VR2)]
prov = Image.new('RGB', (1024 * 4, 1024)); [prov.paste(p, (i * 1024, 0)) for i, p in enumerate(P)]
prov.resize((2048, 512)).save(mapp / 'prov.jpg', quality=85)
