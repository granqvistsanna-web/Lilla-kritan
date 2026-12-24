#!/usr/bin/env python3
"""Sakerna i dalen (skog, sten, damm, blommor): Flow-bilder på vit botten -> genomskinliga png:er i egna mått, med &ljus-filtret borträknat. saker.json: mått.
Kör: python3 saker.py   (källorna i kalla/)"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageEnhance
from scipy import ndimage
from bygg import utan_filter
P = Path(__file__).parent; ut = {}
def klipp(fil, tat=False):
    a = np.asarray(Image.open(P / 'kalla' / fil).convert('RGB'), float); vit = np.median(a[:12].reshape(-1, 3), 0); d = (vit - a).max(-1)
    # kanten: ljus krita på vitt papper är genomskinlig krita, annars lyser den vit mot gräset. Inne i formen (och i vattnet) är den tät
    alfa = np.clip((d - 9) / 42, 0, 1); ute = np.clip((d - 9) / 120, 0, 1)
    if tat == 'damm': inne = ndimage.binary_erosion(ndimage.binary_fill_holes(ndimage.binary_opening(a[..., 2] - a[..., 0] > 40, iterations=3)), iterations=2)
    elif tat == 'yta': inne = ndimage.binary_erosion(ndimage.binary_fill_holes(ndimage.binary_opening(d > 14, iterations=3)), iterations=2)   # ljust vatten: hela ytan innanför stranden är tät
    elif tat: inne = ndimage.binary_erosion(ndimage.binary_fill_holes(alfa > .5), iterations=4)
    else: inne = ndimage.binary_erosion(alfa > .5, iterations=3)
    if tat != 'blomma': alfa = np.maximum(ute, ndimage.gaussian_filter(inne.astype(float), 1.2))
    f = np.clip((a - vit * (1 - alfa[..., None])) / np.maximum(alfa[..., None], .05), 0, 255)
    m = Image.fromarray(np.dstack([utan_filter(f), alfa * 255]).astype(np.uint8)); return m, alfa
def spara(m, namn, maxh):
    if namn == 'sten': a = np.array(m); a[..., 3] = a[..., 3] * np.clip((m.height * .985 - np.arange(m.height)) / (m.height * .03), 0, 1)[:, None]; m = Image.fromarray(a)   # det raka strecket under stenen tonas bort i gräset
    if namn.startswith('blomma'): m = Image.merge('RGBA', (*ImageEnhance.Color(m.convert('RGB')).enhance(1.45).split(), m.getchannel('A')))
    k = min(1, maxh / m.height); m = m.resize((round(m.width * k), round(m.height * k)), Image.LANCZOS); m.save(P / f'{namn}.png'); ut[namn] = [m.width, m.height]; print(namn, m.size)
def ruta(alfa): y, x = np.where(alfa > .3); return x.min(), y.min(), x.max() + 1, y.max() + 1
if __name__ == '__main__':
    for fil, namn, h in (('skog.jpg', 'skog', 1100), ('sten.jpg', 'sten', 900), ('damm.jpg', 'damm', 600), ('damm-bred.jpg', 'damm-bred', 700), ('back.jpg', 'back', 1536), ('spar.jpg', 'spar', 700)):
        m, al = klipp(fil, {'skog': False, 'sten': True, 'damm': 'damm', 'damm-bred': 'yta', 'back': 'yta', 'spar': True}[namn]); spara(m.crop(ruta(al)), namn, h)
    m, al = klipp('blommor.jpg', 'blomma'); kol = np.convolve((al > .5).sum(0) > 0, np.ones(40), 'same') > 0; g = np.flatnonzero(np.diff(np.r_[0, kol.astype(int), 0]))
    for i, (x0, x1) in enumerate(b for b in zip(g[::2], g[1::2]) if b[1] - b[0] > 90): r = ruta(al[:, x0:x1]); spara(m.crop((x0 + r[0], r[1], x0 + r[2], r[3])), f'blomma-{i + 1}', 300)
    (P / 'saker.json').write_text(json.dumps(ut))
