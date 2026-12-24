#!/usr/bin/env python3
"""Mellanplanets kullgrupper: Flow-bilder på vit botten -> kulle-*.png (foten tonar ut i ängen) och kulle-*-vind.png (var växterna rör sig).
Kör: python3 kullar.py [namn ...]   (källorna i kalla/)"""
import sys
from pathlib import Path
import numpy as np
from scipy import ndimage
from PIL import Image, ImageEnhance, ImageFilter
from saker import klipp
P = Path(__file__).parent; BRED = 2200
# kronorna: (vänster, höger, fot, topp) i andelar av den beskurna bilden, y uppifrån. Under foten står allt still
VIND = {'kulle-skog': [(.10, .43, .55, .28)], 'kulle-grotta': [(.72, .86, .88, .70)], 'kulle-damm': [], 'kulle-sten': []}
if __name__ == '__main__':
    for namn in sys.argv[1:] or VIND:
        m, al = klipp(namn + '.jpg', True); q = np.asarray(Image.open(P / 'kalla' / (namn + '.jpg')).convert('RGB'), float).min(-1) > 243
        lab, _ = ndimage.label(q); stor = np.bincount(lab.ravel()) > 250; stor[0] = False; hal = ndimage.gaussian_filter(ndimage.binary_dilation(stor[lab], iterations=2).astype(float), 1)   # vitt mellan kronorna är himmel, inte kulle
        m = Image.merge('RGBA', (*ImageEnhance.Color(m.convert('RGB')).enhance(1.14).split(), Image.fromarray((np.asarray(m.getchannel('A')) * (1 - hal)).astype(np.uint8))))
        y, x = np.where(al > .3); bas = np.flatnonzero((al > .3).mean(1) > .6).max() - 14   # strax ovanför det raka strecket under gruppen
        m = m.crop((x.min(), y.min(), x.max() + 1, bas)); m = m.resize((BRED, round(m.height * BRED / m.width)), Image.LANCZOS); a = np.array(m).astype(float); h, w = a.shape[:2]
        # foten: ojämn, mjuk övertoning i gräset, och ändarna löper ut i ängen
        u = np.arange(w); hack = 7 * np.sin(u * .031) + 5 * np.sin(u * .083 + 1) + 3 * np.sin(u * .21); t = np.clip((h - 4 - hack[None] - np.arange(h)[:, None]) / (h * .055), 0, 1); a[..., 3] *= t * t * (3 - 2 * t)
        a[..., 3] *= np.clip(np.minimum(u, w - 1 - u) / (w * .05), 0, 1)[None]
        Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(P / f'{namn}.png')
        v = np.zeros((h, w)); yy = np.arange(h)[:, None] / h
        for x0, x1, fot, topp in VIND[namn]: k = np.clip((fot - yy) / (fot - topp), 0, 1); r = np.zeros(w); r[int(x0 * w):int(x1 * w)] = 1; v = np.maximum(v, k * k * r[None])
        Image.fromarray((v * 255).astype(np.uint8)).resize((w // 4, h // 4), Image.BOX).filter(ImageFilter.GaussianBlur(7)).save(P / f'{namn}-vind.png'); print(namn, m.size, 'meter bred vid höjd 1:', round(w / h, 2))
