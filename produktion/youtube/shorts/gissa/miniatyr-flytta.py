#!/usr/bin/env python3
"""Flyttar saken i en Gissa-bildruta (1280×720, saken i mitten) till miniatyrens hjälteplats: mitten vid x 870, ca 580 px hög.
Kritan till höger hamnar utanför bilden, och luckan till vänster (under strimman) fylls med papperets färg.
python3 miniatyr-flytta.py <ruta.png> <ut.png>"""
import sys
import numpy as np
from PIL import Image
a = Image.open(sys.argv[1]).convert('RGB')
v = np.array(a).astype(int)
vit = v.min(axis=2) > 250
vit[:, 1000:] = False                      # kritan står till höger
ys, xs = np.nonzero(vit)
x0, x1, y0, y1 = xs.min(), xs.max(), ys.min(), ys.max()
s = min(580 / (y1 - y0), 640 / (x1 - x0))
ny = a.resize((round(1280 * s), round(720 * s)), Image.LANCZOS)
papper = tuple(np.median(v[5:40, 5:40].reshape(-1, 3), axis=0).astype(int))
ut = Image.new('RGB', (1280, 720), papper)
ut.paste(ny, (round(870 - (x0 + x1) / 2 * s), round(365 - (y0 + y1) / 2 * s)))
ut.save(sys.argv[2])
