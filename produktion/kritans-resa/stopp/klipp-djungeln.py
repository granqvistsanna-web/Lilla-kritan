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
