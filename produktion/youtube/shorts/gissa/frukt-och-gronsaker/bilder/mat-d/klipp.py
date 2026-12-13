#!/usr/bin/env python3
"""Beskär de valda Flow-bilderna (2272 × 1817) till en ruta på 1200 px runt saken och klipp dem med ../mat-b/klipp.py."""
from pathlib import Path
import subprocess, sys, tempfile
import cv2
import numpy as np

HAR = Path(__file__).resolve().parent
KALLA = Path.home() / 'flow-mcp-out/gissa-mat-d'
VAL = {'pumpa': '11-v1', 'lok': '12-v2', 'rodbeta': '13-v1', 'blomkal': '21-v2', 'aubergine': '15-v2',
       'pizza': '16-v2', 'pannkakor': '17-v1', 'korv': '18-v1', 'spagetti': '19-v1', 'hamburgare': '20-v1'}
for namn, nr in VAL.items():
    a = cv2.imread(str(KALLA / f'scene-{nr}.jpeg'))
    h, w = a.shape[:2]
    S = cv2.cvtColor(a, cv2.COLOR_BGR2HSV)[:, :, 1]
    ys, xs = np.nonzero(cv2.morphologyEx((S > 60).astype('uint8'), cv2.MORPH_OPEN, np.ones((7, 7), np.uint8)))
    cx, cy = (xs.min() + xs.max()) // 2, (ys.min() + ys.max()) // 2
    sida = max(xs.max() - xs.min(), ys.max() - ys.min()) + 200
    p = cv2.copyMakeBorder(a, sida, sida, sida, sida, cv2.BORDER_REPLICATE)
    x0, y0 = cx + sida - sida // 2, cy + sida - sida // 2
    ruta = cv2.resize(p[y0:y0 + sida, x0:x0 + sida], (1200, 1200), interpolation=cv2.INTER_AREA)
    with tempfile.NamedTemporaryFile(suffix='.png') as t:
        cv2.imwrite(t.name, ruta)
        subprocess.run([sys.executable, HAR.parent / 'mat-b/klipp.py', t.name, HAR / f'original/{namn}.png'], check=True)
