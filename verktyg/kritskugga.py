#!/usr/bin/env python3
"""Mjuk kritskugga (nere till höger) och kritljus (uppe till vänster) i vaxstreck på en v2-riggs delar. Älgens skript
(algen-ella/premium/skript/kritskugga.py, Sannas val "soft") för alla figurer. Skriver aldrig över källan.

  python3 verktyg/kritskugga.py <in-mapp> <ut-mapp> <namn> [styrka, standard 1 = älgens soft]
Skillnader mot älgens: kroppens ellips mäts ur bilden, vita kanten mäts utifrån och in (ljusa figurer får inga hål i strecken),
magen skuggas i kroppens mått, och benens skugga ligger strax under kroppen där den syns. -fram/-klapp-armar och målade sovbilder kopieras orörda."""
import shutil, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter, gaussian_filter1d, map_coordinates, distance_transform_edt
N = 1024; yy, xx = np.mgrid[0:N, 0:N].astype(float)
ss = lambda a, b, x: (lambda k: k * k * (3 - 2 * k))(np.clip((x - a) / (b - a), 0, 1))
norm = lambda n: np.argsort(np.argsort(n.ravel())).reshape(n.shape) / n.size

def streck_runt(cx, cy, rx, ry):           # långa streck längs kroppens rundning
    n = norm(gaussian_filter1d(gaussian_filter1d(np.random.default_rng(5).random((1400, 700)), 30, 0, mode='wrap'), 1.7, 1))
    a = (np.arctan2((yy - cy) / ry, (xx - cx) / rx) / (2 * np.pi) % 1) * 1399
    return map_coordinates(n, [a, np.clip(np.hypot((xx - cx) / rx, (yy - cy) / ry) * 320, 0, 699)], order=1)
def streck_rakt(grader=-38):               # sneda raka streck för små delar
    n = norm(gaussian_filter1d(gaussian_filter1d(np.random.default_rng(7).random((1500, 1500)), 26, 1), 1.7, 0)); v = np.radians(grader); x, y = xx - 512, yy - 512
    return map_coordinates(n, [750 - x * np.sin(v) + y * np.cos(v), 750 + x * np.cos(v) + y * np.sin(v)], order=1)
las = lambda f: np.asarray(Image.open(f).convert('RGBA')).astype(float)

def main(IN, UT, namn, styrka=1.):
    IN, UT = Path(IN), Path(UT); assert IN.resolve() != UT.resolve(), 'skriv till en ny mapp'; UT.mkdir(exist_ok=True)
    kr = next(f for f in (IN / f'{namn}-body-tom.png', IN / f'{namn}-body.png') if f.exists())
    ys, xs = np.nonzero(las(kr)[..., 3] > 200); K = (xs.min() + xs.max()) / 2, (ys.min() + ys.max()) / 2, np.ptp(xs) / 2 - 8, np.ptp(ys) / 2 - 6
    runt, rakt, papper = streck_runt(*K), streck_rakt(), norm(gaussian_filter(np.random.default_rng(3).random((N, N)), 1.1))
    for f in sorted(IN.glob(f'{namn}-*.png')):
        d = f.stem[len(namn) + 1:]
        if d.startswith('sover') or d.startswith('ligger') or d.endswith(('fram', 'klapp')): shutil.copy(f, UT / f.name); continue
        im = las(f); rgb, al = im[..., :3], im[..., 3]; hel = al > 200
        if im.shape[:2] != (N, N) or hel.sum() < 200: shutil.copy(f, UT / f.name); continue      # tomma bilder och egna format
        inne = distance_transform_edt(np.pad(hel, 1))[1:-1, 1:-1]
        farg = gaussian_filter((distance_transform_edt(hel & ~((rgb.min(-1) > 228) & (inne < 14))) > 3).astype(float), 1.2)
        if d.startswith('body') or d == 'mage':
            cx, cy, rx, ry = K; nx, ny = (xx - cx) / rx, (yy - cy) / ry; r = np.hypot(nx, ny); s = runt
            sk, lj = ss(.42, 1, (.55 * nx + .83 * ny) * r ** .6), ss(.45, .92, -(.62 * nx + .78 * ny)) * (1 - ss(.86, .97, r))
        else:
            ys, xs = np.nonzero(hel); nx, ny = (xx - xs.mean()) / (np.ptp(xs) / 2), (yy - ys.mean()) / (np.ptp(ys) / 2); s = rakt; l = .55 * nx + .83 * ny
            sk, lj = ss(.05, .85, l), ss(.15, .8, -l) * .8
            if d.startswith('ear'): farg = farg * (1 - gaussian_filter(ss(150, 190, rgb.mean(-1)), 2))      # inget streck på örats ljusa insida (Sanna 2026-12-23)
            if d.startswith('arm'): sk, lj = ss(0, .9, -ny) * .9, 0 * lj                                  # skugga där armen går in under kroppen
            if d.startswith('leg'): sk, lj = (1 - ss(-14, 40, yy - (K[1] + K[3]))) * .9, 0 * lj           # och benet
        t = .72 * s + .28 * papper; tack = lambda z: ss(-.1, .1, z * 1.02 - t) * (z > .01)                 # bruten kant: streck x papper
        S, L = (tack(sk * .85) * farg * .42 * styrka)[..., None], (tack(lj * .75) * farg * .38 * styrka)[..., None]
        pl = ss(150, 205, rgb.mean(-1))[..., None]; morkt = rgb * (np.array([.70, .62, .60]) * (1 - pl) + np.array([.90, .77, .62]) * pl)   # varm på ljusa ytor, aldrig grå
        rgb = rgb * (1 - S) + morkt * S; rgb = rgb * (1 - L) + (255 - (255 - rgb) * np.array([.66, .74, .80])) * L
        Image.fromarray(np.dstack([rgb, al]).clip(0, 255).round().astype('uint8')).save(UT / f.name)

if __name__ == '__main__': main(*sys.argv[1:4], *map(float, sys.argv[4:5]))
