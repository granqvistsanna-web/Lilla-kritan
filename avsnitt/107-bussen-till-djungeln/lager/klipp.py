#!/usr/bin/env python3
"""Klipper ut djungelns lager (107) från den rosa bottnen: python3 klipp.py  ->  <lager>.png, från vänster till höger på varje ark."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
M = Path(__file__).resolve().parent
ARK = {'trad': ['trad-stort', 'trad-gren'], 'blad': ['blad-stort', 'blad-platt', 'planta'], 'flod': ['flod'], 'frukt': ['banan', 'bananklase', 'regnmoln'], 'palm': ['palm']}
SKALA = {'trad-gren': 3, 'trad-stort': 2, 'blad-platt': 2, 'planta': 2}          # lager som visas stora sparas större
for ark, namn in ARK.items():
    fil = M / 'original' / f'{ark}.jpeg'
    if not fil.exists(): print('saknas ännu:', ark); continue
    J = np.asarray(Image.open(fil).convert('RGB')).astype(float); botten = np.median(np.r_[J[:12].reshape(-1, 3), J[-12:].reshape(-1, 3)], 0)
    d = np.linalg.norm(J - botten, axis=2); lab, _ = ndimage.label(d < 60); ram = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])
    stor = 1 + np.nonzero(ndimage.sum(d < 60, lab, range(1, lab.max() + 1)) > 300)[0]          # rosa mellan grenar är också botten
    inne = ndimage.binary_opening(~np.isin(lab, np.union1d(ram[ram > 0], stor)), iterations=2); lab, n = ndimage.label(inne)
    ids = 1 + np.argsort(-ndimage.sum(inne, lab, range(1, n + 1)))[:len(namn)]; assert len(ids) == len(namn), ark
    for k, i in zip(namn, sorted(ids, key=lambda i: ndimage.center_of_mass(lab == i)[1])):
        m = lab == i; karna = ndimage.binary_erosion(m, iterations=3); _, (y, x) = ndimage.distance_transform_edt(~karna, return_indices=True)
        rgb = np.where((m & ~karna | ~m)[..., None], J[y, x], J)          # kantens färg inifrån, ingen rosa rand
        # lager utan kontur: det rosa som blött in i kanten dras bort, mätt mot färgen 7 px in (smala lianer hoppas över)
        av, (y, x) = ndimage.distance_transform_edt(~ndimage.binary_erosion(m, iterations=7), return_indices=True); djup = ndimage.gaussian_filter(J, (1.5, 1.5, 0))[y, x]; mot = botten - djup
        t = np.clip(((rgb - djup) * mot).sum(2) / np.maximum((mot ** 2).sum(2), 1), 0, 1) * ((av > 0) & (av < 12)); rgb = rgb - t[..., None] * mot
        if ark in ('blad', 'flod'): rgb[..., 0] = np.minimum(rgb[..., 0], rgb[..., 1])          # rosa skimmer på gröna blad
        rosa = (rgb[..., 0] > rgb[..., 1] + 4) & (rgb[..., 2] > rgb[..., 1] + 4)          # rosa rester mellan bladen får närmaste rena färg
        if rosa.any() and k != 'regnmoln': _, (y, x) = ndimage.distance_transform_edt(ndimage.binary_dilation(rosa) | ~m, return_indices=True); rgb = rgb[y, x]
        if k == 'blad-platt': rgb = rgb * [.6, .98, 1]; rgb[..., 2] = rgb[..., 1] * .9          # turkost i stället för limegrönt, så att den gröna grodan syns mot bladet
        if k in ('planta', 'blad-stort', 'blad-platt'): rgb[..., 0] = np.minimum(rgb[..., 0], rgb[..., 1] * .62)          # gråröda fläckar i turkosa blad
        r = ndimage.find_objects(ndimage.binary_dilation(m, iterations=3).astype(int))[0]; Z = SKALA.get(k, 1); b, h = m[r].shape[1] * Z, m[r].shape[0] * Z
        a = Image.fromarray((ndimage.gaussian_filter(ndimage.binary_erosion(m).astype(float), 1.3)[r] * 255).astype(np.uint8)).resize((b, h), Image.BICUBIC)
        a = np.clip((np.asarray(a) / 255 - .5) * 2.2 * Z / 2 + .5, 0, 1) * 255          # slät, skarp kant även när lagret förstoras
        Image.fromarray(np.dstack([np.asarray(Image.fromarray(rgb[r].astype(np.uint8)).resize((b, h), Image.LANCZOS)), a]).astype(np.uint8)).save(M / f'{k}.png', optimize=True); print(k, (b, h))
