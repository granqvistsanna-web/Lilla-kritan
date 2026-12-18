#!/usr/bin/env python3
"""Ritar om benen efter djur_rund.py i kroppens platta kritfinish (Kritans dinoäventyr, 2026-12-18).

djur_rund.py ritar benen som klossar med en fyrkantig klöv och egen krita. Här blir varje ben kroppens
egen färg (medianen av kroppens fyllning, magen oräknad) med fint papperskorn, en mjuk lite mörkare kritkant
som konsten, och runda ändar. Samma plats, samma vridpunkt och samma vita kant (n px) som förut.

  python3 assets/karaktarer/mamma-tuta/skript/ben.py <mapp> <namn> [kant=10]
Körs efter djur_rund.py (som skriver över benen igen).
"""
import sys, json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

mapp, namn = Path(sys.argv[1]), sys.argv[2]
N = int(sys.argv[3]) if len(sys.argv) > 3 else 10
R = json.load(open(mapp / f'{namn}-rigg.json'))
rng = np.random.default_rng(11)
SS = 3

# kroppens färg: de mättade bildpunkterna i kroppen, den vanligaste tonen (magen är ljusare och färre)
kropp = np.asarray(Image.open(mapp / R['kropp']).convert('RGBA')).astype(float)
px = kropp[(kropp[..., 3] > 250) & (kropp[..., :3].max(2) - kropp[..., :3].min(2) > 60)][:, :3]
ljus = px.mean(1); px = px[(ljus > np.percentile(ljus, 30)) & (ljus < np.percentile(ljus, 70))]
farg = np.median(px, 0)
kant_farg = farg * 0.82

for k in [k for k in R['lager'] if k.startswith('ben')]:
    fil = mapp / R['delar'][k]['fil']
    a = np.asarray(Image.open(fil).convert('RGBA'))
    ys, xs = np.nonzero(a[..., 3] > 128)
    x0, x1, y0 = xs.min() + N, xs.max() - N, ys.min() + N
    fot = R['delar'][k]['vridpunkt'][1]
    mork = 0.9 if int(k.split('-')[1]) % 2 else 1.0      # bortre benen lite mörkare, som förut
    b = x1 - x0
    stor = Image.new('L', (1024 * SS,) * 2)
    ImageDraw.Draw(stor).rounded_rectangle([x0 * SS, y0 * SS, x1 * SS, fot * SS], radius=b / 2 * SS, fill=255)
    stor = np.asarray(stor) > 127
    m = stor.reshape(1024, SS, 1024, SS).mean((1, 3)); mask = m > 0.5
    korn = ndimage.gaussian_filter(rng.normal(0, 1, mask.shape), 0.6) * 6     # fint papperskorn, inga streck
    rgb = np.clip(farg[None, None] * mork + korn[..., None], 0, 255)
    dist = ndimage.distance_transform_edt(mask)
    kantv = np.clip(1 - (dist - 1) / 4, 0, 1)[..., None] * mask[..., None]       # mjuk mörkare kritkant, ca 4 px
    rgb = rgb * (1 - 0.8 * kantv) + kant_farg[None, None] * mork * 0.8 * kantv
    vit = np.full((1024, 1024, 3), 255.0)
    rgb = vit * (1 - m[..., None]) + rgb * m[..., None]
    al = (ndimage.distance_transform_edt(~stor) / SS <= N).reshape(1024, SS, 1024, SS).mean((1, 3))
    Image.fromarray(np.dstack([rgb.clip(0, 255), al * 255]).astype(np.uint8)).save(fil, optimize=True)
print(namn, 'ben i', farg.astype(int))
