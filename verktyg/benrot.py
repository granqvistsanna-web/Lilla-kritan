#!/usr/bin/env python3
"""Förlänger ett ben uppåt bakom kroppen UTAN att röra det som syns: allt från raden y0 och ner är originalets pixlar.
Ovanför y0 fortsätter benets egen krita (raderna y0–y1, speglade om och om igen) med samma kontur och vita kant, och en rund topp.
Skriver aldrig över källan (langre_rot.py gör det, och den fyller igen vecket ovanför foten på låsta figurer).

  python3 verktyg/benrot.py <in.png> <ut.png> <y0> <y1> [topp, standard 690]
y0: första raden där benet är fritt från kroppsremsan · y1: sista raden innan foten börjar · topp: rotens överkant."""
import sys
import numpy as np
from PIL import Image
from scipy.ndimage import map_coordinates

def forlang(a, y0, y1, topp=690):
    a = a.astype(float); ut = a.copy(); ut[:y0] = 0
    rad = np.arange(y0, y1 + 1); kant = np.array([[f(np.nonzero(a[y, :, 3] > 128)[0]) for f in (np.min, np.max)] for y in rad], float)
    lut = np.polyfit(rad, kant, 1)[0]; n = y1 - y0; x = np.arange(a.shape[1], dtype=float)
    pm = np.dstack([a[..., :3] * a[..., 3:] / 255, a[..., 3]])                       # förmultiplicerad alfa: ingen mörk frans i kanten
    kant0 = np.polyval(np.polyfit(rad, kant[:, 0], 1), y0), np.polyval(np.polyfit(rad, kant[:, 1], 1), y0)
    for y in range(topp, y0):
        d = y0 - y; k = d % (2 * n); k = k if k <= n else 2 * n - k                  # speglad rad i det rena partiet
        l, r = [kant0[i] - lut[i] * 14 * (1 - np.exp(-d / 14)) for i in (0, 1)]      # konturen går vidare åt samma håll och rätas ut
        sx = kant[k, 0] + (x - l) * (kant[k, 1] - kant[k, 0]) / (r - l)
        q = np.stack([map_coordinates(pm[y0 + k, :, c], [sx], order=1) for c in range(4)], -1)
        ut[y, :, :3] = np.where(q[:, 3:] > 0, q[:, :3] * 255 / np.maximum(q[:, 3:], 1e-6), 0); ut[y, :, 3] = q[:, 3]
        R = (r - l) / 2
        if y < topp + R: ut[y, :, 3] *= np.clip(np.sqrt(max(0, R * R - (topp + R - y) ** 2)) + .5 - abs(x - (l + r) / 2), 0, 1)   # rund topp, alltid gömd
    return ut.clip(0, 255).round().astype('uint8')

if __name__ == '__main__':
    fran, till, y0, y1 = sys.argv[1], sys.argv[2], int(sys.argv[3]), int(sys.argv[4])
    assert fran != till, 'skriv till en ny fil'
    a = np.asarray(Image.open(fran).convert('RGBA')); u = forlang(a, y0, y1, *map(int, sys.argv[5:6]))
    assert (u[y0:][a[y0:, :, 3] > 0] == a[y0:][a[y0:, :, 3] > 0]).all(), 'den synliga delen ändrades'
    Image.fromarray(u).save(till); print(till, 'rot till y', sys.argv[5] if len(sys.argv) > 5 else 690)
