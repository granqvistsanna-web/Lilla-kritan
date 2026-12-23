#!/usr/bin/env python3
"""Delar quichen och wienerbrödet i kropp och två fötter (1024 × 1024, vit kant 12 px, fötterna med lång rot bakom kroppen).
  python3 produktion/youtube/alfabet/abc-qw-bilder/dela.py        (från repots rot)
Quichens kropp: formen ur bilden utan fötter. Wienerbrödets: ur bilden MED fötter, under en kurva genom degens egen underkant,
för modellen ritade om botten för långt ner i bilden utan (den täckte fötterna)."""
import subprocess, sys
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd

KANT, ROT = '12', 90
yy, xx = np.mgrid[:1024, :1024]
las = lambda p: np.asarray(Image.open(p).convert('RGB').resize((1024, 1024))).astype(int)
def fyll(a):   # färgytan: mättade pixlar, största ytan, hålen (glasyren) ifyllda
    m = nd.binary_opening(np.ptp(a, 2) > 40, iterations=2); m = nd.binary_closing(m, iterations=8); lab, n = nd.label(m)
    return nd.binary_fill_holes(lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1))))
def spara(rgb, m, fil):
    ut = np.zeros((1024, 1024, 4), np.uint8); vid = nd.binary_dilation(m, iterations=int(KANT) + 4)
    ut[vid] = 255; ut[m, :3] = rgb[m]; Image.fromarray(ut).save(fil)

for namn in ('quichen', 'wienerbrodet'):
    M = f'assets/karaktarer/{namn}/premium/'; hel = las(M + f'original/{namn}-fotter.png'); H = fyll(hel)
    if namn == 'quichen': K = fyll(las(M + f'original/{namn}-utan-fotter.png'))
    else:
        under = np.where(H.any(0), 1023 - np.argmax(H[::-1], 0), 0)   # underkanten per kolumn; fötterna sticker ut under degen
        # fötternas kolumner: där underkanten ligger under 860; kurvan läggs genom degens kant bredvid och mellan dem
        x = np.arange(330, 700); deg = (under[x] < 860) & (under[x] > 740); p = np.polyfit(x[deg] - 512, under[x][deg], 4)
        K = H & ~((yy > np.polyval(p, xx - 512)) & (xx > 330) & (xx < 700)); K = nd.binary_opening(K, iterations=6)
        print(namn, 'kurva', [round(float(np.polyval(p, q - 512))) for q in (360, 410, 512, 620, 680)], 'punkter', int(deg.sum()))
    spara(hel, K, M + f'cut/{namn}-body.png'); spara(hel, H, M + f'cut/{namn}-faceless.png'); filer = [M + f'cut/{namn}-body.png', M + f'cut/{namn}-faceless.png']
    F = nd.binary_opening(H & ~nd.binary_dilation(K, iterations=2) & (yy > 760), iterations=3); lab, n = nd.label(F); st = nd.sum(F, lab, range(1, n + 1))
    for i in sorted(1 + np.argsort(st)[-2:], key=lambda i: nd.center_of_mass(lab == i)[1]):
        f = lab == i; ys, xs = np.nonzero(f); sida = 'l' if xs.mean() < 512 else 'r'
        topp = np.nonzero(f[ys.min() + 14])[0]; a, b = (topp.min(), xs.max()) if sida == 'l' else (xs.min(), topp.max())   # skaftet: från halsens utsida till fotens insida
        rot = Image.new('L', (1024, 1024)); ImageDraw.Draw(rot).rounded_rectangle([a, ys.min() - ROT, b, ys.min() + 60], (b - a) // 2, fill=255); R = (np.asarray(rot) > 0) & ~f
        rgb = hel.copy(); y0 = ys.min() + 10; c = (a + b) // 2
        kalla = hel[ys.max() - 60:ys.max() - 25][:, a + 10:b - 10].reshape(-1, 3); rgb[R] = kalla[np.random.default_rng(3).integers(0, len(kalla), int(R.sum()))]   # roten i skaftets egen färg och korn
        spara(rgb, f | R, M + f'cut/{namn}-leg-{sida}.png'); filer.append(M + f'cut/{namn}-leg-{sida}.png')
        print(namn, sida, 'fot', xs.min(), xs.max(), ys.min(), ys.max(), 'skaft', a, b, 'led', [int(c), int(ys.min() - 14)])
    # fotsulan till sittposen (mitt i bilden): fotens färg, mörkare kant, ljusare trampdyna, lite korn
    farg = np.median(hel[f], 0); r = np.hypot((xx - 512) / 60, (yy - 512) / 70); S = r <= 1
    ljus = nd.gaussian_filter(np.where(r > .9, -.2, np.where(np.hypot((xx - 512) / 34, (yy - 516) / 42) < 1, .28, 0.)), 1.5)[..., None]
    korn = nd.gaussian_filter(np.random.default_rng(5).normal(0, 1, (1024, 1024)), 1.2)[..., None] * 14
    sula = farg + np.where(ljus < 0, farg * ljus, (np.array([255, 236, 200]) - farg) * ljus) + korn
    spara(np.clip(sula, 0, 255), S, M + f'cut/{namn}-sula.png'); filer.append(M + f'cut/{namn}-sula.png')
    subprocess.run([sys.executable, 'verktyg/tunn_kant.py', KANT, *filer], check=True, stdout=subprocess.DEVNULL)
