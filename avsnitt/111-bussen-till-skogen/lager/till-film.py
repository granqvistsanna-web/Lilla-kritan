#!/usr/bin/env python3
"""Kopierar skogens lager, fikapausens saker och djuren till filmen (produktion/kritans-resa/stopp/media/). Kör efter klipp.py och bakgrund.py. Skriver bara över sina egna filer."""
import shutil
from pathlib import Path
import numpy as np
from PIL import Image
H = Path(__file__).resolve().parent; R = H.parents[2]; M = R / 'produktion/kritans-resa/stopp/media'
def liten(im, b, ut):
    if im.width <= b: return im.save(ut, optimize=True)
    a = np.asarray(im.convert('RGBA')).astype(np.float32); a[..., :3] *= a[..., 3:] / 255; st = (b, round(im.height * b / im.width))      # förmultiplicerat, ingen mörk kant (som 110)
    r = np.dstack([np.asarray(Image.fromarray(a[..., i]).resize(st, Image.LANCZOS)) for i in range(4)]); r[..., :3] /= np.maximum(r[..., 3:] / 255, 1e-3)
    Image.fromarray(np.clip(r, 0, 255).astype(np.uint8)).save(ut, optimize=True)
for k in ('gran', 'bjork', 'ugglans-trad', 'ugglans-trad-hel', 'gran-liten', 'stubbe', 'mossa', 'blabarsris', 'lovhog', 'lov-1', 'lov-2', 'lov-3', 'lov-4', 'gren', 'grankant'):
    im = Image.open(H / f'{k}.png'); liten(im, 1960 if k == 'ugglans-trad' else 1640, M / f'skog-{k}.png')
Image.open(H / 'skogen.jpg').save(M / 'skogen.jpg', quality=94)
for k in ('stubbe', 'lovhog'): shutil.copy(H / f'{k}.png', M / f'form-{k}.png')          # fikapausens saker, samma pixlar som konturerna i nalle-flow/fika/data/
shutil.copy(R / 'assets/rekvisita/blabar-klunga/cut/blabar-klunga.png', M / 'form-blabar.png')
for mapp, n in (('alg-fyra', 'alg'), ('hare-skog', 'hare'), ('uggla-parl', 'uggla'), ('ekorre-skog', 'ekorre'), ('igelkott-boll', 'igelkott')):
    for f in (R / 'assets/rekvisita' / mapp / 'cut').glob(f'{n}-*.png'):
        shutil.copy(f, M / f.name); liten(Image.open(f), 460, M / f.name.replace(n, n + 'liten', 1))          # liten: återblicken och slutbilden
