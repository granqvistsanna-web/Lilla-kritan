#!/usr/bin/env python3
"""Lejonets arm i gången (variant E, Sanna 2026-12-25): cut/lage-arm-{l,r}-gang.png ur lage-arm-{l,r}.png.
Hela den runda armen, men den vita kanten tonas bort mot axeln, så att armen ligger mjukt över manen. -fram (tonad rot) ser avhuggen ut där.
Kör från repots rot: python3 produktion/fframes-bok/prov/gangarm/lejonarm.py [mapp]   (mapp: en films media/ med egna armar, som 113:s
med tunnare vit kant; annars figurens cut/)"""
import sys
import numpy as np
from PIL import Image, ImageFilter
B = (sys.argv[1].rstrip('/') if len(sys.argv) > 1 else 'assets/karaktarer/lejonet-lage/premium-v3/cut') + '/lage-arm-'
for n in 'lr':
    a = np.asarray(Image.open(f'{B}{n}.png').convert('RGBA')).astype(float)
    al, rgb = a[..., 3] / 255, a[..., :3]
    farg = ((rgb.max(2) - rgb.min(2) > 70) & (al > .5)).astype(np.uint8) * 255          # det gula, utan den vita kanten
    bild = Image.fromarray(farg).filter(ImageFilter.MedianFilter(5))
    f = np.asarray(bild.filter(ImageFilter.GaussianBlur(1.2))) / 255
    # kantens färg hämtas inifrån armen, annars blir det en ljus rand där vitt har blandats in
    inne = np.asarray(bild.filter(ImageFilter.MinFilter(5))) / 255
    suddig = lambda k: np.asarray(Image.fromarray(k.round().astype(np.uint8)).filter(ImageFilter.GaussianBlur(4))).astype(float)
    vikt = suddig(inne * 255) / 255; ren = np.stack([suddig(rgb[..., c] * inne) / np.maximum(vikt, 1e-3) for c in range(3)], 2)
    gul = np.where(inne[..., None] > .5, rgb, ren)
    # t: 0 vid axeln, 1 vid tassen
    ys, xs = np.nonzero(al > .1); c = np.array([xs.mean(), ys.mean()]); P = np.stack([xs, ys], 1) - c
    ax = np.linalg.svd(P[::7], full_matrices=False)[2][0]
    if (ax[0] > 0) == (n == 'l'): ax = -ax
    yy, xx = np.mgrid[:a.shape[0], :a.shape[1]]; t = (xx - c[0]) * ax[0] + (yy - c[1]) * ax[1]; lo, hi = (P @ ax).min(), (P @ ax).max()
    kant = al * np.clip(((t - lo) / (hi - lo) - .45) / .25, 0, 1)                         # kanten: borta vid axeln, hel vid tassen
    ut = f + kant * (1 - f); farg_ut = (gul * f[..., None] + rgb * (kant * (1 - f))[..., None]) / np.maximum(ut, 1e-3)[..., None]
    Image.fromarray(np.dstack([farg_ut, ut * 255]).clip(0, 255).round().astype(np.uint8)).save(f'{B}{n}-gang.png')
