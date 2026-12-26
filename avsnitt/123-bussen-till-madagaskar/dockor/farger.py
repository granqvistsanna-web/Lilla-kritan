#!/usr/bin/env python3
"""Kameleontens tre färger ur samma delar (123): grön -> gul och röd. Ljusheten i varje bildpunkt läggs på färgens egen skala (kontur, färg, ljusa band),
så kritkornet, konturen och banden är kvar, och den vita kanten rörs inte. Scenen tonar den nya uppsättningen över den gamla (mjuk, 1,5 s).
  python3 dockor/farger.py <cut-mapp> <namn>          skriver <namn>gul-<del>.png och <namn>rod-<del>.png bredvid de gröna"""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
LJ = np.array([.299, .587, .114])
# mörk kontur, färgen, ljusa band. Gult har mörkare kontur än kroppen, i ockra, så att det syns mot den gula kritkonturen
SKALA = {'gul': ['#A8720F', '#F6C531', '#FFE27A'], 'rod': ['#8E2A22', '#E2493B', '#F2806B']}
hexa = lambda h: np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)
def matt(delar):
    """grönans ljushet: konturen, kroppen, banden (percentiler över alla delar, så att alla delar får samma skala)"""
    v = np.concatenate([(a[..., :3] @ LJ)[farg(a) > .9] for a in delar]); return np.percentile(v, [2, 45, 93])
def farg(a):
    """1 = kritfärg, 0 = den vita kanten (låg mättnad och ljus)"""
    r = a[..., :3].astype(float); m = r.max(2) - r.min(2); return np.clip((m - 18) / 30, 0, 1) * (a[..., 3] > 0)
def om(a, namn, p):
    L = a[..., :3].astype(float) @ LJ; S = [hexa(h) for h in SKALA[namn]]
    # utanför skalan fortsätter samma lutning lite, så att kornet inte plattas till
    ny = np.dstack([np.interp(L, [p[0] - 40, *p, p[2] + 40], [S[0][i] * .8, S[0][i], S[1][i], S[2][i], min(255, S[2][i] + 14)]) for i in range(3)])
    k = farg(a)[..., None]; ut = a.copy(); ut[..., :3] = np.clip(ny * k + a[..., :3] * (1 - k), 0, 255); return ut
def gor(mapp, namn, delar=None):
    delar = delar or [f.stem[len(namn) + 1:] for f in sorted(Path(mapp).glob(f'{namn}-*.png'))]
    A = {d: np.asarray(Image.open(Path(mapp) / f'{namn}-{d}.png').convert('RGBA')) for d in delar}; p = matt(A.values())
    for f in SKALA:
        for d, a in A.items(): Image.fromarray(om(a, f, p)).save(Path(mapp) / f'{namn}{f}-{d}.png', optimize=True)
    return p
if __name__ == '__main__': print(gor(sys.argv[1], sys.argv[2]))
