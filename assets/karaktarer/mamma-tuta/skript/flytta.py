#!/usr/bin/env python3
"""Krymper och flyttar en färdig djur_rund-rigg i sin 1024-ruta och lägger svansen på nytt (2026-12-18).

djur_rund.py räknar ramen efter kroppen och huvudet, så en lång svans (mammas, från sidan) klipps vid högerkanten.
Här skalas alla delar med s kring fötternas mitt (512, 960), flyttas dx px i sidled, och svansen läggs om från
<mapp>/svans.png efter spec:ens "svans" (samma mått som i djur_rund.py, nu med plats). Vridpunkter, ögon, kinder och
mun i <namn>-rigg.json följer med. Valfritt: huvudet bakom kroppen (halsen går in bakom kroppen, sidohuvud).

  python3 assets/karaktarer/mamma-tuta/skript/flytta.py <mapp> <namn> <s> <dx> [--huvud-bakom]
Körs direkt efter djur_rund.py (och före hel.py).
"""
import sys, json
from pathlib import Path
import numpy as np
from PIL import Image

mapp, namn, s, dx = Path(sys.argv[1]), sys.argv[2], float(sys.argv[3]), float(sys.argv[4])
R = json.load(open(mapp / f'{namn}-rigg.json')); S = json.load(open(mapp / 'rund-spec.json'))
P = lambda x, y: (512 + (x - 512) * s + dx, 960 + (y - 960) * s)


def om(fil):
    im = Image.open(mapp / fil).convert('RGBA')
    # affin: ut(x, y) = in((x - dx - 512) / s + 512, (y - 960) / s + 960)
    im.transform((1024, 1024), Image.AFFINE, (1 / s, 0, 512 - (512 + dx) / s, 0, 1 / s, 960 - 960 / s), resample=Image.BICUBIC).save(mapp / fil, optimize=True)


om(R['kropp'])
for k, d in R['delar'].items():
    if k != 'svans': om(d['fil'])
    d['vridpunkt'] = [round(v) for v in P(*d['vridpunkt'])]
R['oga'] = [[*(round(v) for v in P(x, y)), round(r * s)] for x, y, r in R['oga']]
R['kinder'] = [[*(round(v) for v in P(x, y)), round(r * s)] for x, y, r in R['kinder']]
x, y, w = R['mun']; R['mun'] = [*(round(v) for v in P(x, y)), round(w * s)]

sv = S.get('svans')
if sv and sv['sort'] == 'bild':   # svansen på nytt, roten = den flyttade vridpunkten, storleken skalad med s
    hel = Image.open(mapp / R['kropp']).getbbox(); Rr = (hel[2] - hel[0]) / 2   # klotets radie i den nya rutan (ungefär)
    rot = R['delar']['svans']['vridpunkt']; im = Image.open(mapp / sv['fil']).convert('RGBA'); b = im.getbbox()
    im = im.crop(b); fx, fy = sv['fäste'][0] - b[0], sv['fäste'][1] - b[1]
    if sv.get('vrid'):
        w_, h_ = im.size; st = Image.new('RGBA', (w_ * 3, h_ * 3)); st.paste(im, (w_, h_))
        im = st.rotate(sv['vrid'], center=(w_ + fx, h_ + fy), resample=Image.BICUBIC); fx, fy = fx + w_, fy + h_
    k = sv.get('skala', 1) * Rr / 300
    im = im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS)
    ut = Image.new('RGBA', (1024, 1024)); ut.paste(im, (round(rot[0] - fx * k), round(rot[1] - fy * k)), im)
    ut.save(mapp / R['delar']['svans']['fil'], optimize=True)

if '--huvud-bakom' in sys.argv:   # sidohuvud: halsen går in bakom kroppen
    L = [k for k in R['lager'] if k not in ('body', 'huvud')]
    i = L.index('ora-2') + 1 if 'ora-2' in L else len(L)
    R['lager'] = L[:i] + ['huvud', 'body'] + L[i:]
json.dump(R, open(mapp / f'{namn}-rigg.json', 'w'), indent=1, ensure_ascii=False)
print(namn, 'skalad', s, 'dx', dx, 'lager', R['lager'])
