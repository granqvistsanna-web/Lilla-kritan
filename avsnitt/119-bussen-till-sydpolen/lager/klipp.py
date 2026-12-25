#!/usr/bin/env python3
"""Klipper Sydpolens lager ur Flow-bilderna och färgar isen klarare blå: python3 lager/klipp.py  ->  lager/syd-*.png"""
import subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
M = Path(__file__).resolve().parent; F = M.parent / 'original/lager-flow'; KL = M.parents[2] / 'produktion/kritans-resa/stopp/klipp-isen.py'; MED = KL.parent / 'media'


def klipp(fil, namn, ruta=None):
    with tempfile.TemporaryDirectory() as t:
        im = Image.open(F / fil).convert('RGB'); im = im.crop(ruta) if ruta else im; im.save(f'{t}/a.png'); subprocess.run([sys.executable, KL, str(M), f'{t}/a.png', *namn], check=True)


def blaa(p, ut, styrka, ton=(0x7F, 0xB9, 0xE8)):
    """isen dras mot klarblått, mest i skuggorna; det vita snötäcket ligger kvar"""
    a = np.asarray(Image.open(p).convert('RGBA')).astype(float); l = a[..., :3].min(-1); w = np.clip((246 - l) / 60, 0, 1)[..., None] * styrka
    ljus = a[..., :3].mean(-1, keepdims=True) / 205; a[..., :3] = a[..., :3] * (1 - w) + np.array(ton) * ljus * w; Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(ut, optimize=True); return a


klipp('vag-1.jpeg', ['syd-vag']); klipp('scene-01-v2.jpeg', ['syd-hav']); klipp('scene-02-v2.jpeg', ['syd-vik'], (0, 0, 2304, 850)); klipp('scene-02-v1.jpeg', ['syd-iskant'], (0, 950, 2304, 1728))
klipp('scene-03-v2.jpeg', ['syd-grotta']); klipp('scene-04-v1.jpeg', ['syd-istappar', 'syd-istapp'])
h = np.asarray(Image.open(M / 'syd-hav.png')); w = h.shape[1]; h = h[:, 12:w - 12]; rad = h[-30:-20].mean(0).astype(np.uint8); rad[:, 3] = 255          # havet görs djupare nedåt, med samma ton
ner = np.repeat(rad[None], 420, 0).astype(float); ner[..., :3] = np.median(rad[:, :3], 0) + np.random.default_rng(3).normal(0, 1, ner.shape[:2])[..., None] * 3; ner = ndimage.gaussian_filter(ner, (1.2, 1.2, 0))
Image.fromarray(np.vstack([h[:-18].astype(float), ner]).clip(0, 255).astype(np.uint8)).save(M / 'syd-hav.png', optimize=True)
for n, s in (('syd-iskant', .55), ('syd-istappar', .55), ('syd-istapp', .55)): blaa(M / f'{n}.png', M / f'{n}.png', s)
a = blaa(M / 'syd-grotta.png', M / 'syd-grotta.png', .6)                   # det inre av grottan: klarblått med ljus mitt
H, W = a.shape[:2]; y, x = np.mgrid[:H, :W]; cx, cy, rx, ry = W * .492, H, W * .247, H * .66
d = np.hypot((x - cx) / rx, (y - cy) / ry); inne = np.clip((1.0 - d) / .02, 0, 1)[..., None]; g = np.clip(d, 0, 1)[..., None] ** 1.5
ton = np.array([0xBF, 0xE6, 0xFA]) * (1 - g) + np.array([0x3F, 0x8F, 0xDB]) * g; korn = (a[..., :3] - ndimage.gaussian_filter(a[..., :3], (9, 9, 0))) * 1.2
a[..., :3] = a[..., :3] * (1 - inne) + (ton + korn) * inne; Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(M / 'syd-grotta.png', optimize=True)
a = np.asarray(Image.open(M / 'syd-vik.png')).astype(float); al = a[..., 3]; l = a[..., :3].mean(-1); l0 = np.median(l[al > 200])          # viken i havets färg, utan grönt i kanten
t = np.clip((l - l0 - 14) / 60, 0, 1)[..., None]; bas = np.array([0x24, 0x4A, 0x7E]) + np.clip(l - l0, -12, 12)[..., None]; a[..., :3] = bas * (1 - t) + np.array([0x8D, 0xBC, 0xE6]) * t
kant = ndimage.gaussian_filter(ndimage.binary_erosion(ndimage.gaussian_filter(al, 5) > 127, iterations=5).astype(float), 1.2); a[..., :3] = np.where((kant < .98)[..., None], [0x24, 0x4A, 0x7E], a[..., :3]); a[..., 3] = kant * 255
Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(M / 'syd-vik.png', optimize=True)
for n in ('block-1', 'block-2', 'driva-lag', 'driva-hog', 'hog'): blaa(MED / f'isen-{n}.png', M / f'syd-{n}.png', .75)
