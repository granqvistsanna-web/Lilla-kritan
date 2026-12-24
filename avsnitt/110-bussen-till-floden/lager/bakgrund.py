#!/usr/bin/env python3
"""Flodens bakgrund (110): python3 bakgrund.py  ->  floden.jpg (ur original/scene-01-v1.jpeg).
Fönstret lägger bilden spegelvänd bredvid sig själv: vattnet och sanden jämnas därför ut i sidled och vågstrecken tonas bort vid kanterna.
Färgerna flyttas (himlen persika upptill, sanden mot aprikos, vattnet mot grönt) så att den gula kritkonturen syns mot allt.
Skarven mellan plattorna syns inte: låga plana kullar, rak strand och tom himmel vid kanterna (Sanna 24/12). Djuren badar i den här floden (stopp/src/floden.rs)."""
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, gaussian_filter1d, median_filter
M = Path(__file__).resolve().parent
J = np.asarray(Image.open(M / 'original/scene-01-v1.jpeg').convert('RGB').resize((1640, 923), Image.LANCZOS)).astype(float); H, W = J.shape[:2]
y, x = np.mgrid[:H, :W]
ljus = J.sum(2)
# de höga kullarna i ytterkanterna blev en spetsig, speglad kulle mitt i fönstret (Sanna 24/12: "the skarv of flod dont look great"):
# de trycks ihop till låga kullar som ligger plant (lutning 0) vid kanten, så att skarven inte syns
VL = 566          # flodens bortre strand
rh = np.median(J[:430, 700:900], 1); rh = gaussian_filter1d(np.concatenate([rh, np.repeat(rh[-1:], H - 430, 0)]), 8, axis=0, mode='nearest')
ktopp = np.array([420 + np.argmax((rh[420:VL, 2] - J[420:VL, i, 2]) > 45) for i in range(W)]).astype(float); ktopp = gaussian_filter1d(median_filter(ktopp, 21, mode='nearest'), 6, mode='nearest')
ny = np.maximum(ktopp, 517 + 9 * np.cos(np.minimum(np.arange(W), W - 1 - np.arange(W)) / 210 * np.pi)); ny = gaussian_filter1d(ny, 14, mode='nearest')
K = J.copy()
b0 = np.array([670 + np.argmax(np.diff(gaussian_filter1d(ljus[670:760, i], 1.5))) for i in range(W)]).astype(float); b0 = gaussian_filter1d(median_filter(b0, 61, mode='nearest'), 8, mode='nearest')
kn = np.clip(np.minimum(np.arange(W), W - 1 - np.arange(W)) / 380, 0, 1); kn = kn * kn * (3 - 2 * kn); mal = 706 + (b0 - 706) * kn          # strandlinjen ligger plant vid kanten
for i in range(W):
    r = np.arange(H, dtype=float); q = np.interp(r, [0, ny[i], VL, mal[i], H - 1], [0, ktopp[i], VL, b0[i], H - 1])
    for c in range(3): K[:, i, c] = np.interp(q, r, J[:, i, c])
J = K; ljus = J.sum(2)
# vattnets över- och underkant per kolumn
topp = np.array([540 + np.argmin(np.diff(gaussian_filter1d(ljus[540:600, i], 1.5))) for i in range(W)]).astype(float)
topp = np.polyval(np.polyfit(np.arange(W), median_filter(topp, 301, mode='nearest'), 1), np.arange(W))          # raklinje: strandkanten på andra sidan
bott = np.array([670 + np.argmax(np.diff(gaussian_filter1d(ljus[670:760, i], 1.5))) for i in range(W)]).astype(float)
bott = gaussian_filter1d(median_filter(bott, 61, mode='nearest'), 8, mode='nearest')
mjuk = lambda a: np.clip(a, 0, 1) ** 2 * (3 - 2 * np.clip(a, 0, 1))
sand = mjuk((y - bott + 1.5) / 3); vatten = mjuk((y - topp + 1.5) / 3) * (1 - sand); himmel = 1 - vatten - sand
def jamna(K, mask, kant):
    """samma ljus i varje kolumn, tom yta vid kanterna"""
    v = mask > .5; rad = np.array([np.median(K[r][v[r]], 0) if v[r].sum() > 80 else [np.nan] * 3 for r in range(H)])
    ok = ~np.isnan(rad[:, 0]); rad = np.stack([np.interp(np.arange(H), np.nonzero(ok)[0], rad[ok, c]) for c in range(3)], 1); rad = gaussian_filter1d(rad, 5, axis=0, mode='nearest')
    g = lambda a: gaussian_filter1d(a, 110, axis=1, mode='nearest'); lj = (g(K * v[..., None]) + .02 * rad[:, None]) / (g(v.astype(float)) + .02)[..., None]
    fin = K - gaussian_filter(K, (6, 6, 0)); fin = np.clip(fin, -9, 9)
    u = mjuk((np.minimum(x, W - 1 - x) - 20) / kant)[..., None]
    return (rad[:, None] + fin) * (1 - u) + (K - lj + rad[:, None]) * u
V, S = jamna(J, vatten, 230), jamna(J, sand, 200)
def tona(K, fran, till, mix=1.):   # flytta medelfärgen, behåll kornet och strecken
    return K + (np.array(till, float) - np.array(fran, float)) * mix
mV, mS = np.median(V[vatten > .9], 0), np.median(S[sand > .9], 0); print('vatten', mV, 'sand', mS)
V = tona(V, mV, (140, 160, 112)); S = tona(S, mS, (240, 190, 142))
hi = np.clip(y / 480, 0, 1)[..., None]; till = np.array([250, 190, 150]) * (1 - hi) + np.array([253, 236, 190]) * hi
rad = np.median(J[:430, 700:900], 1); rad = np.concatenate([rad, np.repeat(rad[-1:], H - 430, 0)]); rad = gaussian_filter1d(rad, 8, axis=0, mode='nearest')
korn = np.clip(J - gaussian_filter(J, (6, 6, 0)), -6, 6)[:, 700 + np.abs(np.arange(W) % 400 - 200)]
kant = 1 - np.maximum(mjuk((x - 1150) / 160), 1 - mjuk((x - 20) / 180))          # inget moln vid kanterna: det skulle speglas intill skarven
moln = np.clip((J[..., 2] - rad[:, None][..., 2] - 25) / 40, 0, 1)[..., None] * ((y < 300) * kant)[..., None]
kulle = mjuk((rad[:, None][..., 2] - J[..., 2] - 45) / 40)[..., None] * (y > 400)[..., None]
J = J * kulle + (rad[:, None] + korn) * (1 - kulle)          # himlen är bara höjden plus kritkornet, så att skarven inte syns som ett ljust streck
def klar(Hm): Hm = Hm * (1 - kulle) + (J * [.93, 1., 1.12] + [0, 2, 14]) * kulle; return Image.fromarray(np.clip(Hm * himmel[..., None] + V * vatten[..., None] + S * sand[..., None], 0, 255).astype(np.uint8))
Hm = J - rad[:, None] + till
klar(Hm * (1 - moln) + np.array([255, 248, 238]) * moln).save(M / 'floden.jpg', quality=95)
# utsidan (stopp/src/slut_floden.rs): molnen driver för sig. Himlen utan moln, och molnen som ett eget lager (Sanna 24/12: "small animation to water trees in wind clouds")
allt = gaussian_filter(np.clip((J[..., 2] - rad[:, None][..., 2] - 4) / 8, 0, 1) * (y < 320), 5)[..., None]          # hela molnet med sin mjuka kant
klar((rad[:, None] + korn) * allt + J * (1 - allt) - rad[:, None] + till).save(M / 'floden-himmel.jpg', quality=95)
Image.fromarray(np.dstack([np.full((320, W, 3), (255, 248, 238)), moln[:320] * 255]).astype(np.uint8)).save(M / 'moln.png', optimize=True)
