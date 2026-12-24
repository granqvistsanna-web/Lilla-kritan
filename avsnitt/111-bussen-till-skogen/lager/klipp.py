#!/usr/bin/env python3
"""Klipper skogens lager (111) ur den rosa bottnen: python3 klipp.py  ->  <namn>.png här. (Samma metod som 110.)
Kopiorna till stopp/media/ görs när Sanna har godkänt lagren."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
H = Path(__file__).resolve().parent
ARK = {'trad': ['gran', 'bjork'], 'uggletrad': ['ugglans-trad'], 'scene-03-v1': ['ugglans-trad-hel'], 'smatt': ['gran-liten', 'stubbe', 'mossa', 'blabarsris'],
       'lov': ['lovhog', 'lov-1', 'lov-2', 'lov-3', 'lov-4'], 'gren': ['gren', 'grankant']}
# Sanna 24/12: "darker green trees" och "more colorful leaf hög". Färgerna ändras här, formerna är Flows.
GRON = {'gran': (.66, .80, .78), 'gran-liten': (.70, .80, .80), 'gren': (.68, .80, .80), 'grankant': (.66, .78, .78), 'ugglans-trad': (.74, .84, .80), 'ugglans-trad-hel': (.74, .84, .80), 'bjork': (.84, .92, .74)}
LOV = [((254, 225, 130), (255, 208, 58)), ((222, 163, 72), (244, 142, 36)), ((201, 152, 112), (226, 92, 62)), ((201, 212, 142), (142, 190, 74)), ((255, 200, 130), (250, 172, 78))]          # Flows färg -> vår: gul, orange, röd, grön, botten
def tona(rgb, k, m):
    if k in GRON:          # bara det gröna, inte stammarna
        fl = m & (rgb[..., 1] < rgb[..., 0] + 5); la, n = ndimage.label(fl); smatt = fl & np.r_[0, ndimage.sum(fl, la, range(1, n + 1))].__lt__(900)[la]          # små ljusa och rosa fläckar i det gröna får färgen bredvid
        smatt = ndimage.binary_dilation(smatt, iterations=2) & m; _, (y, x) = ndimage.distance_transform_edt(smatt | ~m, return_indices=True); rgb = rgb[y, x]
        w = np.clip((rgb[..., 1] - rgb[..., 0] + 4) / 14, 0, 1)[..., None]; w = ndimage.gaussian_filter(w, (1, 1, 0)); return rgb * (1 - w + w * np.array(GRON[k]))
    if k.startswith('lov'):
        fr, ti = (np.array([p[i] for p in LOV], float) for i in (0, 1)); v = np.stack([np.exp(-((rgb - f) ** 2).sum(-1) / 900) for f in fr], -1) + 1e-9; v /= v.sum(-1, keepdims=True); return rgb + v @ (ti - fr)
    return rgb


def klipp(ark, namn):
    J = np.asarray(Image.open(H / f'original/{ark}.jpeg').convert('RGB')).astype(float); botten = np.median(np.r_[J[:12].reshape(-1, 3), J[-12:].reshape(-1, 3)], 0)
    if ark == 'uggletrad':          # kronan är kapad i högerkanten: den fortsätter spegelvänd utanför, stammen inte
        botten = np.median(J[round(.25 * len(J)):, :8].reshape(-1, 3), 0); kr = round(.19 * len(J)); S = J[:, ::-1].copy(); S[kr:] = botten
        brun = S[..., 0] > S[..., 1] + 12; brun[:round(.15 * len(J))] = False; S[ndimage.binary_dilation(brun, iterations=3)] = botten; J = np.hstack([J, S])[::2, ::2]
    d = np.linalg.norm(J - botten, axis=2); m0 = ndimage.binary_opening(d > 70, iterations=2)
    lab, n = ndimage.label(ndimage.binary_dilation(m0, iterations=4)); yta = ndimage.sum(m0, lab, range(1, n + 1)); ids = 1 + np.argsort(-yta)[:len(namn)]
    axel = 0 if ark == 'gren' else 1          # grenarna ligger över varandra, allt annat bredvid varandra
    if ark == 'lov': ids = [ids[0]] + sorted(ids[1:], key=lambda i: (round(ndimage.center_of_mass(lab == i)[0] / 250), ndimage.center_of_mass(lab == i)[1]))
    else: ids = sorted(ids, key=lambda i: ndimage.center_of_mass(lab == i)[axel])
    # rosa prickar där bottnen lyser igenom kritkornet
    st = J.shape[1::-1]; liten = Image.fromarray(J.astype(np.uint8)).resize((688, round(688 * st[1] / st[0])), Image.BOX)          # medianen i liten bild, det räcker och går fort
    md = np.asarray(liten.filter(ImageFilter.MedianFilter(7)).resize(st, Image.BICUBIC)).astype(float); prick = ndimage.binary_dilation((md[..., 1] - J[..., 1] > 8) & (J[..., 2] > md[..., 2] - 4) & (J[..., 0] > md[..., 0] - 4) & (d > 90), iterations=2)
    J = np.where(prick[..., None], md, J)
    for k, i in zip(namn, ids):
        m = m0 & (lab == i)
        if k not in ('bjork', 'gren'): m = ndimage.binary_fill_holes(m)
        rosa = (J[..., 0] > J[..., 1] + 25) & (J[..., 2] > J[..., 1] - 15)
        inne = ndimage.binary_erosion(m, iterations=9 if J.shape[1] > 1800 else 5) & ~ndimage.binary_dilation(rosa, iterations=2)          # det rosa som blött in i kanten får färgen inifrån
        _, (y, x) = ndimage.distance_transform_edt(~inne, return_indices=True); rgb = np.where(inne[..., None], J, J[y, x])
        a = np.clip((ndimage.gaussian_filter(ndimage.binary_erosion(m, iterations=2).astype(float), 1.4) - .5) * 2.2 + .5, 0, 1)
        r = ndimage.find_objects(ndimage.binary_dilation(m, iterations=2).astype(int))[0]
        im = Image.fromarray(np.dstack([np.clip(tona(rgb, k, m), 0, 255), a * 255])[r].astype(np.uint8)); im.save(H / f'{k}.png', optimize=True); print(k, im.size)
if __name__ == '__main__':          # python3 klipp.py [ark …]
    for a, n in ((a, n) for a, n in ARK.items() if not sys.argv[1:] or a in sys.argv[1:]):
        if (H / f'original/{a}.jpeg').exists(): klipp(a, n)
