#!/usr/bin/env python3
"""128, fikapausens tre saker (python3 lager/rita.py): munken ur fat.png utan fat, häcken ur hack.png, och lindbladet ritat i kod som en slät kritform (Flow var spärrat 27/12). -> munk-fika.png, hack-fika.png, lindblad.png, lindblad-fika.png"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; r = np.random.default_rng(128)
def beskar(im): return im.crop(im.getchannel('A').getbbox())
def munk():
    a = np.asarray(Image.open(H / 'fat.png').convert('RGBA')).astype(float); y0 = 420; a = a[:y0, 112:848]; h, w = 44, a.shape[1]          # tallrikens kant ligger på y0
    b = np.concatenate([a, a[-h:][::-1] * [.95, .93, .9, 1]]); fast = nd.binary_fill_holes(a[..., 3] > 100); rad = np.nonzero(fast[y0 - 6])[0]; xx = np.arange(w); c, hb = (rad[0] + rad[-1]) / 2, (rad[-1] - rad[0]) / 2
    under = np.array([np.abs(xx - c) < hb * np.sqrt(max(0, 1 - ((i + 6) / (h + 6)) ** 2)) ** 1.0 for i in range(h)]); m = np.concatenate([fast, under]); g = nd.gaussian_filter(np.pad(m.astype(float), 30), 14)[30:-30, 30:-30] > .5; m[-110:] = g[-110:]; b[:, :, :3][m & (b[..., 3] < 200)] = [196, 124, 54]          # rund undersida i stället för den platta mot fatet
    b[..., 3] = nd.gaussian_filter(nd.binary_opening(m, iterations=3) * 255., 1.); im = beskar(Image.fromarray(b.clip(0, 255).astype(np.uint8))); im = im.resize((1000, round(im.height * 1000 / im.width)), Image.LANCZOS); im.save(H / 'munk-fika.png', optimize=True); print('munk', im.size)
def hack(): im = Image.open(H / 'hack.png').convert('RGBA'); im = im.resize((1000, round(im.height * 1000 / im.width)), Image.LANCZOS); im.save(H / 'hack-fika.png', optimize=True); print('häck', im.size)
def blad(namn='lindblad', botten=(150, 187, 84), morkt=(112, 152, 62), ljust=(206, 224, 140), skaft=(126, 156, 66)):
    r = np.random.default_rng(128); W, h = 900, 1040; q = lambda s: nd.gaussian_filter(r.normal(0, 1, (h, W)), s); korn = q((1.1, 2.2)); korn /= korn.std(); fl = q(38); fl /= fl.std()
    def bez(p, n=60): t = np.linspace(0, 1, n)[:, None]; p = [np.array(v, float) for v in p]; return (1 - t) ** 3 * p[0] + 3 * t * (1 - t) ** 2 * p[1] + 3 * t * t * (1 - t) * p[2] + t ** 3 * p[3]
    v = np.concatenate([bez([(450, 210), (400, 90), (150, 90), (80, 300)]), bez([(80, 300), (20, 520), (210, 780), (450, 985)])]); kontur = np.concatenate([v, np.stack([900 - v[::-1, 0], v[::-1, 1]], 1)])
    def mask(rit, s=1.2): im = Image.new('L', (W * 2, h * 2)); rit(ImageDraw.Draw(im)); return nd.gaussian_filter(np.asarray(im.resize((W, h), Image.LANCZOS)) / 255., s)
    form = mask(lambda d: d.polygon([tuple(2 * p) for p in kontur], fill=255)); stjalk = mask(lambda d: d.line([tuple(2 * p) for p in bez([(450, 215), (452, 150), (462, 90), (486, 30)])], fill=255, width=46, joint='curve'))
    def streck(p, b0, b1):          # ett kritstreck som smalnar av
        pts = bez(p, 600); return lambda d: [d.ellipse([2 * (x - b), 2 * (y - b), 2 * (x + b), 2 * (y + b)], fill=255) for (x, y), b in zip(pts, np.linspace(b0, b1, 600))]
    nerver = [streck([(450, 205), (446, 420), (452, 700), (450, 930)], 11, 4)]
    for y, dx, dy in ((270, 270, -40), (440, 285, 10), (610, 205, 40)):
        for s in (-1, 1): nerver.append(streck([(450, y + 70), (450 + s * dx * .35, y + 45), (450 + s * dx * .7, y + dy + 30), (450 + s * dx, y + dy)], 8, 3))
    nerv = mask(lambda d: [n(d) for n in nerver], 1.); yy, xx = np.indices((h, W)); ljus = np.clip((430 - xx) / 500 + (520 - yy) / 900 + .12 * fl, -1, 1)
    c = np.array(botten, float) + ljus[..., None] * np.array([26, 20, 14.]) + korn[..., None] * 2.6; skugga = np.clip((ljus < -.42) * 1. , 0, 1); skugga = nd.gaussian_filter(skugga, 14) * (korn > -.9); c = c * (1 - .28 * skugga[..., None]) + np.array(morkt, float) * .28 * skugga[..., None]
    n = (nerv * (.82 + .16 * np.clip(korn, -1.5, 1)))[..., None]; c = c * (1 - n) + np.array(ljust, float) * n; st = stjalk * (1 - form); c = c * (1 - st[..., None]) + (np.array(skaft, float) + korn[..., None] * 4) * st[..., None]
    kant = np.clip(np.maximum(form, stjalk) * 1.15 - .06 * (korn > 1.2), 0, 1); im = beskar(Image.fromarray(np.dstack([c, kant * 255]).clip(0, 255).astype(np.uint8))); im.save(H / f'{namn}.png', optimize=True)
    if namn != 'lindblad-gront': return          # det gula singlar ner på stenbjörnen; det gröna är fikapausens
    s = beskar(im.rotate(-json.loads((H / 'matt.json').read_text())['BLAD_SNED'], expand=True, resample=Image.BICUBIC)); s.save(H / 'lindblad-fika.png', optimize=True); print('blad', im.size, s.size)
if __name__ == '__main__': munk(); hack(); blad('lindblad-gront'); blad('lindblad', (240, 200, 66), (214, 164, 44), (252, 232, 150), (186, 140, 48))
