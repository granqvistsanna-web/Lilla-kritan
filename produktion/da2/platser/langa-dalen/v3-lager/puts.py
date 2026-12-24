#!/usr/bin/env python3
"""Putsen av dalen (dal.js, stängs av med &utan=allt): nya klipp och rättade kanter, alltid egna filer (puts-*.png). Ändrar inga av de andra skriptens filer.
Kör: python3 puts.py [kanter] [vind] [flow]   (Flow-bilderna ligger i kalla/puts-*.jpg)"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
from bygg import utan_filter
P = Path(__file__).parent; K = P / '../../../stenar-till-frukten/kritig'
def spara(a, namn): Image.fromarray(np.clip(a, 0, 255).astype(np.uint8)).save(P / f'{namn}.png'); print(namn, a.shape[1], a.shape[0])
def morkast(rgb, alfa, r):   # närmaste mörka, täta färg inom r punkter: kritans egen färg i kanten, i stället för papperets vita
    l = np.where(alfa > 200, rgb.sum(-1), 9999); n = 2 * r + 1; low = ndimage.minimum_filter(l, n); ut = rgb.copy()
    mal = l == low; d, (iy, ix) = ndimage.distance_transform_edt(~mal, return_indices=True); return rgb[iy, ix]
def utan_vit_kant(fil, r=5, bara=None):
    """Det vita pappret som lyser i kanten och mellan stjälkarna får kritans egen färg och blir genomskinligt i samma grad som det var vitt."""
    a = np.asarray(Image.open(fil).convert('RGBA'), float); rgb, al = a[..., :3].copy(), a[..., 3].copy()
    vit = np.clip((rgb.min(-1) - 150) / 70, 0, 1) * np.clip(1 - (rgb.max(-1) - rgb.min(-1)) / 60, 0, 1)   # hur nära papperets vita
    ute = ndimage.binary_dilation(al < 60, iterations=r) if bara is None else bara(a)
    f = morkast(rgb, al, r); k = (vit * ute)[..., None]; rgb = rgb * (1 - k) + f * k; al = al * (1 - .75 * k[..., 0]); return np.dstack([rgb, al])
def klipp(fil, r=4):
    """Flow-bild på vitt -> täckning räknad mot den mörkaste färgen intill, så att kanten aldrig blir vit. Inne i formen är färgen orörd."""
    a = np.asarray(Image.open(P / 'kalla' / fil).convert('RGB'), float); vit = np.median(a[:12].reshape(-1, 3), 0); d = (vit - a).max(-1); d = np.where(d < 10, 0, d)
    dm = ndimage.maximum_filter(d, 2 * r + 1); tat = ndimage.binary_erosion(ndimage.median_filter(d, 5) > 30, iterations=r - 1); mal = (d == dm) & (d > 25)
    _, (iy, ix) = ndimage.distance_transform_edt(~mal, return_indices=True); f = a[iy, ix]; al = np.clip(d / np.maximum(dm, 40) * 1.15, 0, 1); al[tat] = 1
    t = ndimage.gaussian_filter(tat.astype(float), 1)[..., None]; return np.dstack([utan_filter(a * t + f * (1 - t)), al * 255])
def bitar(m, glapp=40, minst=90, tal=.5):   # sakerna i en rad, delade vid tomrummen
    al = m[..., 3] / 255; kol = np.convolve((al > tal).sum(0) > 0, np.ones(glapp), 'same') > 0; g = np.flatnonzero(np.diff(np.r_[0, kol.astype(int), 0])); ut = []
    for x0, x1 in zip(g[::2], g[1::2]):
        if x1 - x0 < minst: continue
        y, x = np.where(al[:, x0:x1] > .3); ut.append(m[y.min():y.max() + 1, x0 + x.min():x0 + x.max() + 1])
    return ut
def farg(b):   # papperets vita prickar får färgen intill, lösa smulor bort, och färgen lite mer mättad så att växterna hör ihop med ängen
    lab, n = ndimage.label(b[..., 3] > 25); b = b.copy(); b[..., 3] *= (np.bincount(lab.ravel()) > 400)[lab] & (lab > 0)
    r = b[..., :3]; vit = ndimage.gaussian_filter((np.clip((r.min(-1) - 165) / 40, 0, 1) * (np.ptp(r, -1) < 60)).astype(float), 1)[..., None].clip(0, .6) * 1.6; med = np.dstack([ndimage.median_filter(r[..., i], 15) for i in range(3)])
    r = r * (1 - vit.clip(0, 1)) + med * vit.clip(0, 1); g = r.mean(-1, keepdims=True); return np.dstack([np.clip(g + (r - g) * 1.3, 0, 255), b[..., 3]])
def ner(a, h):   # förminska med täckningen inräknad, så att kanten inte får bakgrundens färg
    k = h / a.shape[0]; pm = np.dstack([a[..., :3] * a[..., 3:] / 255, a[..., 3]]); s = (max(1, round(a.shape[1] * k)), h); L = [np.asarray(Image.fromarray(pm[..., i].astype(np.float32)).resize(s, Image.LANCZOS)) for i in range(4)]
    al = np.clip(L[3], 0, 255); return np.dstack([np.clip(l / np.maximum(al / 255, .02), 0, 255) for l in L[:3]] + [al])
if __name__ == '__main__':
    vad = sys.argv[1:] or ['kanter', 'vind', 'flow']
    if 'kanter' in vad:
        spara(utan_vit_kant(P / 'fraken-vagg.png', 6, lambda a: np.ones(a.shape[:2])), 'puts-fraken-vagg')
        p = np.asarray(Image.open(K / 'palm.png').convert('RGBA'), float); h, w = p.shape[:2]; rod = ndimage.binary_opening((p[..., 0] > p[..., 1] * 1.12) & (p[..., 3] > 150), iterations=4); y = np.arange(h)[:, None] / h
        lab, _ = ndimage.label(rod[int(h * .88):]); st = lab == np.bincount(lab.ravel())[1:].argmax() + 1; kol = np.flatnonzero(st.any(0)); fot = np.zeros((h, w), bool); fot[:, kol[0] - 3:kol[-1] + 4] = True; p[..., 3] *= fot | (y < .88); spara(p, 'puts-palm')   # de bleka tuvorna bredvid stammen bort, nya ställs dit i scenen
        d = np.asarray(Image.open(P / 'damm-bred.png').convert('RGBA'), float); r = d[..., :3]; gra = np.clip(1 - (r.max(-1) - r.min(-1)) / 26, 0, 1) * np.clip((215 - r.mean(-1)) / 25, 0, 1) * (np.arange(d.shape[0])[:, None] > 0)
        gra = ndimage.gaussian_filter(gra, 2)[..., None]; d[..., :3] = r * (1 - gra) + r * [1.10, 1.03, .93] * gra; spara(d, 'puts-damm-bred')   # kallgrå stenar -> varma
        for i, b in enumerate(bitar(klipp('blommor.jpg'))):   # bladen: papperets vita prickar bort och ängens gröna i stället för gråsalvia; kronbladen som de är
            r = b[..., :3]; krona = ndimage.binary_dilation(ndimage.binary_opening((r[..., 0] > r[..., 1] + 14) & (r[..., 0] > 205) | (r[..., 0] > 205) & (r[..., 2] < r[..., 0] - 50), iterations=4), iterations=9)
            l = r.mean(-1, keepdims=True) / 255; gron = np.where(l < .5, np.array([70, 100, 48]) + (np.array([134, 168, 84]) - [70, 100, 48]) * l / .5, np.array([134, 168, 84]) + (np.array([172, 200, 112]) - [134, 168, 84]) * np.clip((l - .5) / .25, 0, 1))
            k = ndimage.gaussian_filter(krona.astype(float), 2)[..., None]; g0 = r.mean(-1, keepdims=True); b[..., :3] = np.clip(g0 + (r - g0) * 1.7 - 6, 0, 255) * k + gron * (1 - k); spara(ner(b, 300), f'puts-blomma-{i + 1}')
    if 'flow' in vad:
        for fil, namn, h in (('puts-tuvor.jpg', 'tuva', 220), ('puts-vaxter.jpg', 'vaxt', 520), ('puts-blad.jpg', 'blad', 160)):
            if (P / 'kalla' / fil).exists():
                for i, b in enumerate(bitar(klipp(fil), 12)): spara(ner(farg(b), min(h, b.shape[0])), f'puts-{namn}-{i + 1}')
        for i, f in enumerate(sorted((P / 'kalla').glob('puts-frans*.jpg'))):   # remsan: foten tonar ut ojämnt i gräset och ändarna löper ut
            m = klipp(f.name); al = m[..., 3] / 255; y, x = np.where(al > .3); m = m[y.min():y.max() + 1, x.min():x.max() + 1]; m = ner(m, round(m.shape[0] * 2400 / m.shape[1])); h, w = m.shape[:2]; u = np.arange(w)
            fot = .70 + .025 * np.sin(u * .013 + i) + .02 * np.sin(u * .041) + .015 * np.sin(u * .11); t = np.clip((fot * h - np.arange(h)[:, None]) / (.17 * h), 0, 1); m[..., 3] *= t * t * (3 - 2 * t) * np.clip(np.minimum(u, w - 1 - u) / 130, 0, 1)   # bara topparna: resten går ner i ängen
            g = m[..., :3].mean(-1, keepdims=True); m[..., :3] = np.clip(g + (m[..., :3] - g) * 1.25, 0, 255); spara(m[:int(h * .76)], f'puts-frans-{i + 1}')
    if 'vind' in vad:   # var växterna rör sig: ormbunkarna vid skogens fot och växterna på klippan och stenarna. Foten står still, stammar och sten rör sig aldrig
        def lagg(namn, lador=None):
            a = np.asarray(Image.open(P / f'{namn}.png').convert('RGBA'), float); h, w = a.shape[:2]; gron = ndimage.gaussian_filter(((a[..., 1] > a[..., 0] + 4) & (a[..., 1] > a[..., 2] + 12) & (a[..., 3] > 60)).astype(float), 3); v = np.zeros((h, w)); y = np.arange(h)[:, None]
            if lador:
                for x0, x1, topp, *fot in lador: fot = fot[0] if fot else .985; r = ndimage.gaussian_filter1d(((np.arange(w) > x0 * w) & (np.arange(w) < x1 * w)).astype(float), 25); k = np.clip((fot * h - y) / ((fot - topp) * h), 0, 1); k = np.where(y < (topp - .03) * h, np.clip(1 - ((topp - .03) * h - y) / (.03 * h), 0, 1), k); v = np.maximum(v, .75 * k ** 1.5 * r[None] * np.clip(gron * 1.3, 0, 1))
            else:
                lab, n = ndimage.label(ndimage.binary_dilation(gron > .5, iterations=6))
                for i, s in enumerate(ndimage.find_objects(lab)):
                    hh, bb = s[0].stop - s[0].start, s[1].stop - s[1].start
                    if hh < 70 or bb > 5 * hh: continue   # mossan ligger still
                    k = np.clip((s[0].stop - y) / hh, 0, 1); v = np.maximum(v, .7 * k ** 1.6 * (lab == i + 1))
            gammal = np.asarray(Image.open(P / f'{namn}-vind.png').convert('L').resize((w, h)), float) / 255; v = np.maximum(gammal, v)
            Image.fromarray((v * 255).astype(np.uint8)).resize((w // 4, h // 4), Image.BOX).filter(ImageFilter.GaussianBlur(3)).save(P / f'puts-{namn}-vind.png'); print(f'puts-{namn}-vind', round(float(v.mean()), 3))
        lagg('skog-vagg', [(.085, .13, .80), (.158, .245, .75), (.31, .405, .80), (.65, .785, .79), (.87, .90, .80), (.925, .99, .79)]); lagg('klippa'); lagg('klippa-2'); lagg('stenar-2', [(.495, .62, .57, .97), (.81, .90, .42, .80), (.91, .945, .66, .97)]); lagg('skog-vagg-2', [(.02, .11, .80), (.15, .235, .78), (.295, .40, .82), (.44, .50, .84), (.65, .76, .80), (.86, .94, .78)]); lagg('stenar', [(.20, .285, .33, .66), (.70, .82, .50, .80)])
