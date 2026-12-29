#!/usr/bin/env python3
"""Klipper flodens lager (110) ur den rosa bottnen och lägger dem och dockorna i stopp/media/: python3 klipp.py (efter bakgrund.py).
Små kopior (…liten) till det som ritas under halva sin storlek: annars kan renderaren byta ut bilden mot en annan (stopp/README.md)."""
from pathlib import Path
import shutil
import numpy as np
from PIL import Image
from scipy import ndimage
H = Path(__file__).resolve().parent; R = H.parents[2]; M = R / 'produktion/kritans-resa/stopp/media'
ARK = {'vaxter-2k': ['buske', 'trad', 'sten'], 'vass-2k': ['vass', 'lerpol', 'o']}
def liten(im, b, ut):
    a = np.asarray(im.convert('RGBA')).astype(np.float32); a[..., :3] *= a[..., 3:] / 255; st = (b, round(im.height * b / im.width))      # förmultiplicerat, ingen mörk kant
    r = np.dstack([np.asarray(Image.fromarray(a[..., i], 'F').resize(st, Image.LANCZOS)) for i in range(4)]); r[..., :3] /= np.maximum(r[..., 3:] / 255, 1e-3)
    Image.fromarray(np.clip(r, 0, 255).astype(np.uint8)).save(ut, optimize=True); print(Path(ut).name, st)
for ark, namn in ARK.items():
    J = np.asarray(Image.open(H / f'original/{ark}.jpeg').convert('RGB')).astype(float); botten = np.median(np.r_[J[:12].reshape(-1, 3), J[-12:].reshape(-1, 3)], 0)
    d = np.linalg.norm(J - botten, axis=2); m0 = ndimage.binary_opening(d > 70, iterations=2)
    lab, n = ndimage.label(ndimage.binary_dilation(m0, iterations=5)); yta = ndimage.sum(m0, lab, range(1, n + 1)); ids = 1 + np.argsort(-yta)[:len(namn)]
    for k, i in zip(namn, sorted(ids, key=lambda i: ndimage.center_of_mass(lab == i)[1])):
        m = m0 & (lab == i)
        if k != 'vass': m = ndimage.binary_fill_holes(m)
        inne = ndimage.binary_erosion(m, iterations=5)          # det rosa som blött in i kanten får färgen inifrån (smala strån: närmaste kärna)
        inne |= ndimage.binary_erosion(m, iterations=2) & ~ndimage.binary_dilation(inne, iterations=6)
        inne &= ~((J[..., 0] > J[..., 1] + 25) & (J[..., 2] > J[..., 1] + 12))
        _, (y, x) = ndimage.distance_transform_edt(~inne, return_indices=True); rgb = np.where(inne[..., None], J, J[y, x])
        a = np.clip((ndimage.gaussian_filter(ndimage.binary_erosion(m, iterations=2).astype(float), 1.8) - .5) * 2.2 + .5, 0, 1)
        if k == 'buske': rgb = rgb * [.82, 1.02, 1.25]          # lite grönare, mindre brun
        if k == 'vass': rgb[-1:] = rgb[-1:]
        r = ndimage.find_objects(ndimage.binary_dilation(m, iterations=2).astype(int))[0]
        im = Image.fromarray(np.dstack([np.clip(rgb, 0, 255), a * 255])[r].astype(np.uint8)); im.save(H / f'{k}.png', optimize=True); print(k, im.size)
im = {k: Image.open(H / f'{k}.png') for k in sum(ARK.values(), [])}
def kvallsljus(im, s, k=1.):
    """kvällsljuset på trädet (Sanna 24/12: "make them look more integrated"): en varm kant mot solen uppe till vänster och en mjuk skugga
    på andra sidan, målat i bilden så att det är samma i fönstret, vägen in och slutet. s: bildens px per px i bild, k: styrkan. Sådana bilder spegelvänds inte."""
    a = np.asarray(im.convert('RGBA')).astype(float); al = a[..., 3] / 255
    def kant(dx, dy, blur, farg, op):
        m = ndimage.gaussian_filter(al * (1 - ndimage.shift(al, (dy * s, dx * s), order=1)), blur * s) * al * op * k
        a[..., :3] = a[..., :3] * (1 - m[..., None]) + np.array(farg, float) * m[..., None]
    kant(-22, -18, 14, (0x4F, 0x4A, 0x22), .32); kant(14, 12, 9, (0xFF, 0xE7, 0xA0), .55)
    return Image.fromarray(np.clip(a, 0, 255).astype(np.uint8))
# flodväxterna, omgång 2 (Sanna 24/12: "Flodträdet (A)", ur vaxter-v2.py): flodträdet och flodbusken i stället för det runda trädet och den blanka busken,
# papyrus och näckrosor som dekor. Trädets fot står 0,36 in i bilden: tom marginal på ena sidan, så att foten hamnar mitt i bilden (Rust ställer saker på mitten).
# Halvt kvällsljus på trädet; buskens och papyrusens smala blad blir suddiga av det och får vara.
ny = {k: Image.open(H / f'ny/{k}.png').convert('RGBA') for k in ('flodtrad', 'flodbuske', 'papyrus', 'nackros')}
def fot_i_mitten(im):
    kol = np.nonzero(np.asarray(im)[-40:, :, 3].max(0) > 128)[0]; fot = (kol[0] + kol[-1]) // 2; b = 2 * max(fot, im.width - fot)
    ut = Image.new('RGBA', (b, im.height)); ut.paste(im, (b // 2 - fot, 0)); return ut
im['trad'] = fot_i_mitten(kvallsljus(ny['flodtrad'], 1232 / 700, .5)); im['buske'] = fot_i_mitten(ny['flodbuske'])
print('trad', im['trad'].size, 'buske', im['buske'].size)
# ön i floden: vattenringen i flodens gröna i stället för turkos
o = np.asarray(im['o']).astype(float).copy(); hav = (o[..., 2] > o[..., 0] + 25)[..., None]; hav = ndimage.gaussian_filter(hav.astype(float), (1.2, 1.2, 0)); oflod = Image.fromarray(np.clip(o * (1 - hav) + (np.dstack([o[..., :3].mean(2)] * 3 + [o[..., 3]]) * [1.02, 1.17, .86, 1]) * hav, 0, 255).astype(np.uint8))
for k, b in (('buske', im['buske'].width), ('trad', im['trad'].width), ('sten', 500), ('vass', im['vass'].width), ('lerpol', 760)): liten(im[k], b, M / f'flod-{k}.png')
liten(oflod, 460, M / 'flod-o.png'); liten(im['vass'], 170, M / 'flod-vassliten.png')
liten(fot_i_mitten(ny['papyrus']), 440, M / 'flod-papyrus.png'); liten(ny['nackros'], 200, M / 'flod-nackros.png')
for k in ('vass', 'lerpol'): shutil.copy(H / f'{k}.png', M / f'form-{k}.png')          # fikapausens saker (motorbåten: klipp-2912.py)
Image.open(H / 'floden.jpg').save(M / 'floden.jpg', quality=94)
shutil.copy(H / 'floden-himmel.jpg', M / 'floden-himmel.jpg'); shutil.copy(H / 'moln-bred.png', M / 'flod-moln.png')          # molnen driver för sig: sex olika moln över två bildbredder (moln.py), så att samma moln inte syns två gånger i bild
for mapp, n in (('struts-tva', 'struts'), ('noshorning-fyra', 'noshorning'), ('flodhast-fyra', 'flodhast'), ('krokodil-fyra', 'krokodil')):
    for f in (R / 'assets/rekvisita' / mapp / 'cut').glob('*.png'):
        if f.name.startswith(n) and not (M / f.name).exists(): shutil.copy(f, M / f.name)
        liten(Image.open(f), 460, M / f.name.replace(n, n + 'liten', 1))          # återblicken, gruppbilden och ön
