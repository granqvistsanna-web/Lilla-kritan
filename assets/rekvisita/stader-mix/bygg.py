#!/usr/bin/env python3
"""Bilderna till städmixens pussel och teckningar: original/<sak>.jpeg (Flow, Nano Banana 2.1, 2026-12-29) -> cut/<sak>.png.
Den ritade vita kanten skalas av och husets kant läggs på (samma steg som ../gissa-ljudet-musikinstrument/bygg.py, utan siluett).
  python3 bygg.py [kamera …]
  MAPP=../stader-mix-2 python3 bygg.py      (samma steg på en annan mapp med original/)
"""
import os, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image
from scipy import ndimage as nd
HAR = Path(__file__).resolve().parent
sys.path[:0] = [str(HAR.parent / 'gissa-siluett'), str(HAR.parents[2] / 'verktyg')]; sys.dont_write_bytecode = True
from bygg import KANT, fyll, kantad
MAPP = (HAR / os.environ.get('MAPP', '.')).resolve()   # mappen med original/ och cut/
STOR = 1000   # sakens storlek i px (medel av bredd och höjd)

def gor(n):
    a = np.asarray(Image.open(MAPP / 'original' / f'{n}.jpeg').convert('RGB')).astype(np.float32)
    d = np.linalg.norm(a - cv2.GaussianBlur(np.median(a[:15].reshape(-1, 3), 0)[None, None].repeat(3, 0).repeat(3, 1), (0, 0), 1)[0, 0], axis=-1)
    l, k = nd.label(d < 20); st = nd.sum(l > 0, l, range(1, k + 1))
    kant = np.unique(np.r_[l[0], l[-1], l[:, 0], l[:, -1]])
    luft = np.isin(l, kant[kant > 0])
    # öppningar (i remmen, mellan glasögonens skalmar): bottenfärg helt omgiven av vit kant
    vitt = (a.min(-1) > 236) & (np.ptp(a, axis=-1) < 14)
    for i in 1 + np.flatnonzero(st > (150 if n == 'solglasogon' else 1200)):
        if i in kant: continue
        m = l == i; ring = nd.binary_dilation(m, iterations=9) & ~nd.binary_dilation(m, iterations=4)
        if vitt[ring].mean() > .8: luft |= m
    ute = nd.binary_dilation(luft, iterations=2)
    djup = nd.distance_transform_edt(~ute)
    ljus = (a.min(-1) > 222) & (np.ptp(a, axis=-1) < 18) & (djup < 75)
    l, k = nd.label(ljus | ute); ut = np.isin(l, np.unique(l[ute]))
    m = nd.binary_opening(~ut, iterations=3); l, k = nd.label(m); st = nd.sum(m, l, range(1, k + 1)); m = np.isin(l, 1 + np.flatnonzero(st > .01 * st.max()))
    inne = nd.binary_erosion(m, iterations=4); a = fyll(a, inne, ~inne)
    y, x = np.nonzero(m); p = 80; m = np.pad(m, p); a = np.pad(a, ((p, p), (p, p), (0, 0)), mode='edge')
    r = np.s_[y.min():y.max() + 2 * p, x.min():x.max() + 2 * p]; m, a = m[r], a[r]
    q = STOR / ((np.ptp(x) + np.ptp(y)) / 2); s = (round(m.shape[1] * q), round(m.shape[0] * q))
    al = np.clip(cv2.resize(np.clip(cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.2) * 1.6 - .3, 0, 1), s), 0, 1)
    Image.fromarray(kantad(cv2.resize(a, s, interpolation=cv2.INTER_AREA), al, KANT * STOR)).save(MAPP / 'cut' / f'{n}.png', optimize=True)
    print(n, s, k, 'delar')

(MAPP / 'cut').mkdir(exist_ok=True)
for n in sys.argv[1:] or sorted(p.stem for p in (MAPP / 'original').glob('*.jpeg')): gor(n)
