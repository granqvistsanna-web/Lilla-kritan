#!/usr/bin/env python3
"""Provbilder av platserna och djuren (138): lagren hopsatta för hand, för att se storlek och färg ihop. Inte filmens scener, och djuren är förlagor med provögon. python3 prov/platser.py -> prov/platser.jpg och prov/djur.jpg"""
import importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
R = Path(__file__).resolve().parents[1]; sp = importlib.util.spec_from_file_location('P141', R.parent / '141-bussen-till-polen/prov/platser.py'); P = importlib.util.module_from_spec(sp); sp.loader.exec_module(P)
P.R, P.L = R, R / 'lager'; W, HH, bild, satt, gata = P.W, P.HH, P.bild, P.satt, P.gata; botten = P.botten
OGON = {'koala': [(1130, 520, 40, 1)], 'nabbdjur': [(640, 590, 38, 1)], 'kanguru': [(610, 505, 27, 1), (440, 1050, 15, 1)]}
def djur(n, val='b', ansikte=True):
    i = Image.open(R / f'dockor/{n}/original/forlaga-{val}.jpeg').convert('RGB'); a = np.asarray(i).astype(float); bg = np.median(np.r_[a[:40, -300:].reshape(-1, 3), a[-40:, -300:].reshape(-1, 3)], 0); nara = np.linalg.norm(a - bg, axis=2) < 46; lab, _ = nd.label(nara); st = np.bincount(lab.ravel()); st[0] = 0
    ute = np.isin(lab, np.flatnonzero(st > 900)); al = 255 * (1 - np.clip(nd.gaussian_filter(nd.binary_dilation(ute, iterations=3).astype(float), 1.5), 0, 1)); p = Image.fromarray(np.dstack([a, al]).astype(np.uint8), 'RGBA'); d = ImageDraw.Draw(p)
    for x, y, r, _ in OGON[n] if ansikte else []: d.ellipse([x - r, y - 1.12 * r, x + r, y + 1.12 * r], fill='#2B2523'); d.ellipse([x - .67 * r, y - .72 * r, x - .03 * r, y - .08 * r], fill='white')
    return p.crop(p.getbbox())
def mark(S, farg, y): ImageDraw.Draw(S).rectangle([0, y, W, HH], fill=farg)
def skog():
    S = botten('skog.jpg'); [satt(S, 'eukalyptus-fjarran', x, 760, 330, False) for x in (150, 780, 1410, 2040)]; satt(S, 'eukalyptus-1', 330, 900, 880); satt(S, 'eukalyptus-2', 1610, 900, 760); satt(S, 'buske', 1060, 900, 170); satt(S, 'gras-remsa', 520, 1000, 90, False); satt(S, 'gras-remsa', 1400, 1010, 90, False); return S
def koala():
    S = botten('skog.jpg'); [satt(S, 'eukalyptus-fjarran', x, 760, 330, False) for x in (150, 780, 1410, 2040)]; satt(S, 'eukalyptus-2', 1660, 900, 760); satt(S, 'gren', 380, 470, 470, False); satt(S, djur('koala'), 960, HH, HH, False); return S
def sjo(gissa=False):
    S = botten('rosa-sjo.jpg'); [satt(S, 'eukalyptus-fjarran', x, 640, 190, False) for x in (180, 540, 900, 1260, 1620, 1980)]
    if gissa: satt(S, 'saltstrand', 960, 900, 60, False); [satt(S, n, x, 1000, h) for n, x, h in (('eukalyptus-1', 260, 1000), ('eukalyptus-2', 1700, 900))]; [satt(S, 'stam', x, 1120, 1300, False) for x in (620, 1290)]; [satt(S, 'buske', x, 1010, 210) for x in (420, 960, 1530)]; satt(S, 'gren', 900, 420, 420, False)
    else: satt(S, 'eukalyptus-2', 1660, 980, 640); satt(S, 'buske', 1400, 985, 130); satt(S, 'gras-remsa', 700, 1030, 80, False)
    return S
def sjo_ikon(): S = botten('skog.jpg'); satt(S, 'sjo-hel', 960, 960, 480, False); return S
def stad(): S = botten('hamn.jpg'); gata(S, 760, 440, 300); S.alpha_composite(Image.new('RGBA', S.size, (214, 232, 240, 70))); gata(S, 860, 600); mark(S, '#e4cba8', 860); return S
def kiosken():
    S = stad(); k = bild('kiosk'); a = np.asarray(k).astype(int); m = (np.abs(a[..., :3] - [102, 64, 38]).sum(2) < 60) & (a[..., 3] > 200); yy, xx = np.nonzero(m); x0, x1, y0, y1 = (int(np.percentile(v, p)) for v, p in ((xx, 3), (xx, 97), (yy, 3), (yy, 97)))
    q = Image.open(R.parent / '126-bussen-till-kopenhamn/lager/kafekvinna.png').convert('RGBA'); q = q.crop(q.getbbox()); h = 820; q = q.resize((round(q.width * h / q.height), h), Image.LANCZOS); lag = Image.new('RGBA', k.size); lag.paste(q, (round(x0 + (x1 - x0) * .3 - q.width / 2), y0 + 10), q); v = np.asarray(lag).copy(); v[y1 + 14:, :, 3] = 0; k.alpha_composite(Image.fromarray(v))
    f = bild('kaka-hog'); f = f.resize((470, round(470 * f.height / f.width)), Image.LANCZOS); k.alpha_composite(f, (round(x0 + (x1 - x0) * .74 - 235), y1 + 90 - f.height)); satt(S, 'blomsterbuske', 230, 1000, 330); satt(S, k, 1060, 1010, 880); return S
def back():
    S = botten('skog.jpg'); [satt(S, 'eukalyptus-fjarran', x, 700, 280, False) for x in (300, 880, 1460, 2040)]; w = bild('back').resize((2300, 300)); S.alpha_composite(w.crop((150, 0, 2070, 300)), (0, 780)); satt(S, 'strand', 960, 800, 200, False); satt(S, djur('nabbdjur'), 1060, 745, 470); satt(S, 'stenar', 1740, 1010, 210, False); satt(S, 'vass', 330, 1080, 430, False); return S
def rod():
    S = botten('rod.jpg'); satt(S, 'gras-gul-remsa', 500, 790, 100, False); satt(S, 'gras-gul-remsa', 1500, 790, 100, False); satt(S, 'torr-buske', 1640, 850, 190); satt(S, djur('kanguru'), 1050, 980, 860); satt(S, 'gras-hogt', 330, 1060, 400); satt(S, 'roda-stenar', 1690, 1010, 110); return S
def fika(namn, farg, h): S = Image.new('RGBA', (W, HH), farg); satt(S, namn, 960, 540 + h // 2, h, False); return S
def ark(B, k, b, h, ut):
    U = Image.new('RGB', (k * b + (k - 1) * 10, -(-len(B) // k) * (h + 10) - 10), 'white'); [U.paste(p.convert('RGB').resize((b, h), Image.LANCZOS), (i % k * (b + 10), i // k * (h + 10))) for i, p in enumerate(B)]; U.save(R / ut, quality=93); print(ut, U.size)
if __name__ == '__main__':
    ark([skog(), kiosken(), sjo(), koala(), back(), rod(), fika('kaka-fat', '#7a5a8c', 780), fika('blomma', '#3f8f8c', 860), fika('hal', '#b9563c', 780)], 3, 640, 360, 'prov/platser.jpg')
    ark([sjo(True), sjo(), sjo_ikon()], 3, 960, 540, 'prov/rosa-sjon.jpg'); D = []
    for n in OGON:
        for v in 'ab': S = Image.new('RGBA', (1200, 900), '#cfe3ea'); satt(S, djur(n, v, v == 'b'), 600, 870, 840 if n != 'nabbdjur' else 560, False); D.append(S)
    ark(D, 2, 800, 600, 'prov/djur.jpg')
