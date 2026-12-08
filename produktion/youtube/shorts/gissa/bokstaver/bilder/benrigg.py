#!/usr/bin/env python3
"""Delar giraffens och isbjörnens urklipp (cut/<sak>-hel.png) i kropp + ben vid KANT, med samma tal som spara-konturer.py.
Varje ben blir en egen bild i full storlek från 50 px ovanför kanten (det svänger bakom kroppen); kroppen förlorar benen under
kanten. Skriver cut/<sak>.png, cut/<sak>-benN.png och skriver ut benens vridpunkter (topp mitt) i bildens px."""
import numpy as np
from PIL import Image
ROT = '/Users/sannagranqvist/Documents/Lilla-kritan/assets/rekvisita'
DJUR = {'giraff-gul': (1345, [(695, 842), (842, 1005), (1115, 1264), (1264, 1410)]),
        'isbjorn-vit': (1225, [(400, 968), (1035, 1590)])}
for sak, (kant, ben) in DJUR.items():
    a = np.array(Image.open(f'{ROT}/{sak}/cut/{sak}-hel.png')); kropp = a.copy()
    for i, (x0, x1) in enumerate(ben):
        b = np.zeros_like(a); b[kant - 50:, x0:x1] = a[kant - 50:, x0:x1]
        Image.fromarray(b).save(f'{ROT}/{sak}/cut/{sak}-ben{i + 1}.png'); kropp[kant:, x0:x1] = 0
        print(sak, f'ben{i + 1}', [(x0 + x1) // 2, kant])
    Image.fromarray(kropp).save(f'{ROT}/{sak}/cut/{sak}.png')
