#!/usr/bin/env python3
"""Klipper ut bondgårdens lager (108) från den rosa bottnen: python3 klipp.py  ->  <lager>.png, från vänster till höger på varje ark."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
M = Path(__file__).resolve().parent
ARK = {'vaxter': ['buske', 'trad', 'gras'], 'staket': ['staket', 'lera'], 'hostack': ['hostack', 'korg', 'grus'], 'lada': ['lada', 'kulle'], 'morotsland': ['jord'], 'hostack-stor': ['hostack-stor'], 'lada-stor': ['lada-stor']}
for ark, namn in ARK.items():
    fil = M / 'original' / f'{ark}.png'
    if not fil.exists(): print('saknas ännu:', ark); continue
    J = np.asarray(Image.open(fil).convert('RGB')).astype(float); botten = np.median(np.r_[J[:12].reshape(-1, 3), J[-12:].reshape(-1, 3)], 0)
    d = np.linalg.norm(J - botten, axis=2); lab, _ = ndimage.label(d < 60); ram = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])
    stor = 1 + np.nonzero(ndimage.sum(d < 60, lab, range(1, lab.max() + 1)) > 300)[0]          # rosa mellan grenar är också botten
    inne = ndimage.binary_opening(~np.isin(lab, np.union1d(ram[ram > 0], stor)), iterations=2); lab, n = ndimage.label(inne)
    ids = 1 + np.argsort(-ndimage.sum(inne, lab, range(1, n + 1)))[:len(namn)]; assert len(ids) == len(namn), ark
    for k, i in zip(namn, sorted(ids, key=lambda i: ndimage.center_of_mass(lab == i)[1])):
        m = lab == i; karna = ndimage.binary_erosion(m, iterations=3); _, (y, x) = ndimage.distance_transform_edt(~karna, return_indices=True)
        rgb = np.where((m & ~karna | ~m)[..., None], J[y, x], J)          # kantens färg inifrån, ingen rosa rand
        if ark in ('vaxter',): rgb[..., 0] = np.minimum(rgb[..., 0], rgb[..., 1])          # rosa skimmer på gröna blad
        a = np.clip(ndimage.gaussian_filter(ndimage.binary_erosion(m).astype(float), 1), 0, 1); r = ndimage.find_objects(ndimage.binary_dilation(m, iterations=3).astype(int))[0]
        Image.fromarray(np.dstack([rgb, a * 255]).astype(np.uint8)[r]).save(M / f'{k}.png', optimize=True); print(k, m[r].shape[::-1])
