#!/usr/bin/env python3
"""Friläggar sakerna till ABC Q och W (1024 × 1024, vit kant) och delar quinoaskålen i baksida och framkant längs skålens egen kant.
  python3 produktion/youtube/alfabet/abc-qw-bilder/klipp.py       (från repots rot)"""
import os, shutil, subprocess, sys
import numpy as np
from PIL import Image
from scipy import ndimage as nd
V = 'produktion/youtube/alfabet/abc-qw-bilder/v1/'
VAL = {'quinoa': ('quinoa-1', 10), 'walkie-talkie': ('walkie-talkie-1', 12), 'broccoli': ('broccoli-2', 14), 'paprika': ('paprika-1', 14)}
for n, (src, kant) in VAL.items():
    d = f'assets/rekvisita/{n}/'; os.makedirs(d + 'cut', exist_ok=True); os.makedirs(d + 'original', exist_ok=True)
    shutil.copy(V + src + '.png', d + f'original/{src}.png'); a = np.asarray(Image.open(V + src + '.png').convert('RGB')).astype(int)
    m = np.ptp(a, 2) > (16 if n == 'walkie-talkie' else 40)
    if n == 'walkie-talkie': m |= a.min(2) < 150   # den mörkt blågrå antennen är nästan omättad
    m = nd.binary_closing(nd.binary_opening(m, iterations=2), iterations=6); lab, k = nd.label(m)
    F = nd.binary_fill_holes(lab == 1 + np.argmax(nd.sum(m, lab, range(1, k + 1))))
    ut = np.zeros((1024, 1024, 4), np.uint8); ut[nd.binary_dilation(F, iterations=kant + 4)] = 255; ut[F, :3] = a[F]
    Image.fromarray(ut).save(d + f'cut/{n}.png'); subprocess.run([sys.executable, 'verktyg/tunn_kant.py', str(kant), d + f'cut/{n}.png'], check=True, stdout=subprocess.DEVNULL)
    ys, xs = np.nonzero(F); print(n, xs.min(), xs.max(), ys.min(), ys.max())
    if n == 'quinoa':   # framkanten: per kolumn där grynen slutar och den slätt korallröda skålen börjar, utdragen till skålens hörn
        kor = (a[..., 0] - a[..., 2] > 70) & (a[..., 0] - a[..., 1] > 60); x = np.arange(400, 640); y = []
        for c in x:
            r = 760
            while kor[r, c] or kor[r - 1:r, c].any(): r -= 1
            y.append(r)
        horn = [(xs.min() + 4, 0), (xs.max() - 4, 0)]; hy = [ys[xs < xs.min() + 12].min(), ys[xs > xs.max() - 12].min()]
        w = np.r_[np.ones(len(x)), 60, 60]; X = np.r_[x, horn[0][0], horn[1][0]].astype(float) - 512; Y = np.r_[y, hy].astype(float)
        p = np.polyfit(X, Y, 4, w=w); yy, xx = np.mgrid[:1024, :1024]; print('kant', hy, int(np.median(y)), [int(np.polyval(p, q - 512)) for q in (260, 300, 400, 512, 640, 720, 760)])
        im = np.asarray(Image.open(d + 'cut/quinoa.png')).copy(); fram = im.copy(); fram[..., 3] = np.where(yy > np.polyval(p, xx - 512), im[..., 3], 0); Image.fromarray(fram).save(d + 'cut/quinoa-fram.png')
