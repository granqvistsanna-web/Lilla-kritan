#!/usr/bin/env python3
"""107: lägger djungelns lager och de fyra dockorna i media/ (python3 klipp-djungeln.py). Källor: avsnitt/107-…/lager/ (klipp.py) och assets/rekvisita/."""
from pathlib import Path
import shutil
import numpy as np
from PIL import Image
R = Path(__file__).resolve().parents[3]; L = R / 'avsnitt/107-bussen-till-djungeln/lager'; M = Path(__file__).parent / 'media'
Image.open(L / 'djungeln.jpeg').convert('RGB').resize((1640, 923), Image.LANCZOS).save(M / 'djungel.jpg', quality=93)
for k in ('trad-stort', 'planta', 'blad-platt', 'flod', 'bananklase'): shutil.copy(L / f'{k}.png', M / f'djungel-{k}.png')
# lång gren: en jämn bit av grenen läggs in fyra gånger till, varannan spegelvänd så att skarvarna inte syns
a = np.asarray(Image.open(L / 'trad-gren.png')); b = a[:, 120:600]; a = np.concatenate([a[:, :600], b[:, ::-1], b, b[:, ::-1], b, a[:, 600:]], 1)
Image.fromarray(a[round(357.5 * 3) - 90:round(357.5 * 3) + 90, :2400]).save(M / 'djungel-gren-bara.png', optimize=True)          # sengångarens: bara grenen, trädet står utanför bild
Image.fromarray(a[:, ::-1]).save(M / 'djungel-gren-hoger.png', optimize=True)
for d in ('apa-brun', 'sengangare', 'papegoja-rod', 'groda-tradgroda'):
    for f in (R / 'assets/rekvisita' / d / 'cut').glob('*.png'): shutil.copy(f, M / f.name)
# fikapausens tre saker och slutets saker: förstorade med slät, skarp kant (förlagorna är små). Små kopior av dockorna till slutet och grodan på bladet:
# en bild som ritas under halva sin storlek kan bytas ut mot en annan i en hel rendering (README.md, fallgropen 23/12)
def stor(namn, ut, z):
    im = Image.open(L / f'{namn}.png').convert('RGBA'); a = np.asarray(im).astype(float); al = a[..., 3:] / 255; b, h = round(im.width * z), round(im.height * z)
    f = lambda k: np.asarray(Image.fromarray(k.astype(np.float32), 'F').resize((b, h), Image.BICUBIC))
    A = f(al[..., 0]); rgb = np.dstack([f(a[..., i] * al[..., 0]) for i in range(3)]) / np.maximum(A, 1e-3)[..., None]
    A = np.clip((A - .5) * 1.8 + .5, 0, 1); Image.fromarray(np.dstack([np.clip(rgb, 0, 255), A * 255]).astype(np.uint8)).save(M / ut, optimize=True); print(ut, (b, h))
for namn, z in (('regnmoln', 2.2), ('banan', 2.1), ('blad-stort', 1.9)): stor(namn, f'form-{namn}.png', z)
stor('regnmoln', 'djungel-moln.png', 1); stor('blad-stort', 'djungel-blad-stort.png', 1); shutil.copy(L / 'palm.png', M / 'djungel-palm.png')
for d in ('apa', 'sengangare', 'papegoja', 'groda'):
    for f in M.glob(f'{d}-*.png'):
        im = Image.open(f).convert('RGBA'); a = np.asarray(im).astype(np.float32); a[..., :3] *= a[..., 3:] / 255          # förmultiplicerat, ingen mörk kant
        r = np.dstack([np.asarray(Image.fromarray(a[..., i], 'F').resize((460, 460), Image.LANCZOS)) for i in range(4)]); r[..., :3] /= np.maximum(r[..., 3:] / 255, 1e-3)
        Image.fromarray(np.clip(r, 0, 255).astype(np.uint8)).save(M / f.name.replace(d, d + 'liten', 1), optimize=True)
# slutets grenträd: utan de lösa bladen ovanför grenen (rester av kronor som i stoppet ligger bakom det närmsta trädet)
a = np.asarray(Image.open(M / 'djungel-gren-hoger.png').convert('RGBA')).copy(); a[:1010, 1440:] = 0; Image.fromarray(a).resize((1220, 633), Image.LANCZOS).save(M / 'djungel-gren-slut.png', optimize=True)
