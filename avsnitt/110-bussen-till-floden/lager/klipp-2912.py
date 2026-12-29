#!/usr/bin/env python3
"""Sannas omgång 29/12: strutsens knän utan skarv, och motorbåten (i stället för ön). python3 klipp-2912.py (efter klipp.py) -> stopp/media/
Knät: låret och underbenet får runda ändar kring samma vridpunkt och en ny vit kant. `ren`-bilderna är samma delar utan kant (rutan REN i riggens px),
ritas ovanpå båda, så att ingen kant syns inne i benet (fl_docka i stopp/src/floden.rs)."""
import json, subprocess
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
H = Path(__file__).resolve().parent; R = H.parents[2]; M = R / 'produktion/kritans-resa/stopp/media'; A = R / 'assets/rekvisita'
REN = (380, 530, 620, 980)
def spara(a, ut, st=None):
    a = a.astype(np.float32).copy()
    if st: a[..., :3] *= a[..., 3:] / 255; a = np.dstack([np.asarray(Image.fromarray(a[..., i], 'F').resize(st, Image.LANCZOS)) for i in range(4)]); a[..., :3] /= np.maximum(a[..., 3:] / 255, 1e-3)
    Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(ut, optimize=True); print(Path(ut).name, a.shape[1::-1])
def farg(im):
    """färgytan utan den vita kanten, med färgen utdragen under kanten"""
    a = np.asarray(im.convert('RGBA')).astype(float); m = (a[..., 3] > 128) & (a[..., :3].min(2) < 222)
    lab, n = ndimage.label(m); m = ndimage.binary_fill_holes(lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, n + 1))))
    m = ndimage.binary_opening(m, iterations=2); _, (y, x) = ndimage.distance_transform_edt(~ndimage.binary_erosion(m, iterations=2), return_indices=True)
    return a[y, x, :3], m
mjuk = lambda m: np.clip((ndimage.gaussian_filter(m.astype(float), 1.) - .5) * 2 + .5, 0, 1)
rigg = json.load(open(A / 'struts-tva/struts-rigg.json'))['delar']; yy, xx = np.mgrid[:1024, :1024]
for i in '12':
    kx, ky = rigg[f'fot-{i}']['vridpunkt']; delar = {d: farg(Image.open(A / f'struts-tva/cut/struts-{d}-{i}.png')) for d in ('ben', 'fot')}
    rad = np.count_nonzero(delar['fot'][1][ky + 4]) / 2; mx = np.nonzero(delar['fot'][1][ky + 4])[0].mean(); print(i, 'knäts radie', rad, 'mitt', mx, 'vridpunkt', kx, ky)
    rund = np.hypot(xx - kx, yy - ky) <= rad + .5
    for d, (f, m) in delar.items():
        m = (m & (yy <= ky if d == 'ben' else yy >= ky)) | rund
        if d == 'ben': _, (y, x) = ndimage.distance_transform_edt(~(delar[d][1] & (yy <= ky - 6)), return_indices=True); f = np.where((yy > ky - 6)[..., None], f[y, x], f)
        al = mjuk(m); kant = mjuk(ndimage.distance_transform_edt(~m) <= 6)
        hel = np.dstack([f * al[..., None] + np.array([254, 253, 250.]) * (1 - al[..., None]), 255 * np.maximum(al, kant)])
        ton = np.clip((yy - (ky - rad)) / rad, 0, 1) if d == 'fot' else 1.          # underbenets topp tonas in i låret
        ren = np.dstack([f, 255 * al * ton])[REN[1]:REN[3], REN[0]:REN[2]]
        spara(hel, M / f'struts-{d}-{i}.png'); spara(hel, M / f'strutsliten-{d}-{i}.png', (460, 460))
        spara(ren, M / f'struts-ren-{d}-{i}.png'); spara(ren, M / f'strutsliten-ren-{d}-{i}.png', (108, 202))
# motorbåten: med vit kant till kritans teckning, utan kant på floden
PLANKA, RAND = 'M 101 186 C 330 200 610 188 838 112', 'M 37 112 C 52 118 74 118 90 114'          # en planka i skrovet och en rand på motorn: målas i bilden och ritas av kritan
b = Image.open(A / 'orange-baten-v2/cut/orange-baten-v2.png').convert('RGBA')
def dra(im, bana, farg, bredd):
    t = [float(v) for v in bana.replace('M', '').replace('C', '').split()]; p = np.array(t).reshape(4, 2); u = np.linspace(0, 1, 400)[:, None]; q = (1 - u) ** 3 * p[0] + 3 * (1 - u) ** 2 * u * p[1] + 3 * (1 - u) * u * u * p[2] + u ** 3 * p[3]
    L = Image.new('L', (im.width * 4, im.height * 4)); d = ImageDraw.Draw(L)
    for x, y in q * 4: d.ellipse([x - 2 * bredd, y - 2 * bredd, x + 2 * bredd, y + 2 * bredd], fill=170)
    im.paste(Image.new('RGBA', im.size, farg + (255,)), (0, 0), L.resize(im.size, Image.LANCZOS))
dra(b, PLANKA, (196, 92, 22), 5); dra(b, RAND, (120, 120, 122), 5); spara(np.asarray(b), M / 'form-bat.png')
a = np.asarray(b).astype(float); vit = (a[..., :3].min(2) > 225) | (a[..., 3] < 128); lab, _ = ndimage.label(vit); ytter = set(np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])) - {0}
m = ndimage.binary_opening(~np.isin(lab, list(ytter)), iterations=2); _, (y, x) = ndimage.distance_transform_edt(~ndimage.binary_erosion(m, iterations=2), return_indices=True)
u = np.dstack([a[y, x, :3], 255 * mjuk(m)]); ys, xs = np.nonzero(m); u = u[ys.min() - 2:ys.max() + 3, xs.min() - 2:xs.max() + 3]; spara(u, M / 'flod-bat.png', (600, round(600 * u.shape[0] / u.shape[1])))
# konturen till kritan: relingen, aktern, motorns kåpa, plankan
K = R / 'produktion/kritans-resa/nalle-flow/fika/data/form-bat-kontur.json'
subprocess.run(['python3', R / 'verktyg/kontur.py', M / 'form-bat.png', K, '--krymp', '9'], check=True)
k = json.load(open(K)); k['detaljer'] = ['M 98 121 C 330 130 640 122 856 46', 'M 91 104 C 90 150 98 200 112 232', 'M 32 158 C 48 168 66 168 88 165', PLANKA, RAND]; json.dump(k, open(K, 'w'))
