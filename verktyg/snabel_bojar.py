#!/usr/bin/env python3
"""Elefantens snabel som färdiga böjbilder till fframes (stopp 4 i Kritans resa). Snabeln böjs längs sin mittlinje (MITT), så att den
behåller bredden även när den går rakt ner; riggtestets boj() plattar till den över ca 30 grader. Grader: + upp, − ner.
Huvudet delas vid roten: <ut>/elefant-huvud.png (utan snabel) och elefant-snabel-<i>.png (utsnittet RUTA), vinklarna i VINKLAR.
python3 verktyg/snabel_bojar.py assets/rekvisita/elefant-fyra <mediamapp>"""
import sys, numpy as np
from multiprocessing import Pool
from pathlib import Path
from PIL import Image
from scipy import ndimage
from scipy.interpolate import CubicSpline

# täta steg i vila (0,5), glesare (2) där snabeln rör sig snabbt. Samma regel i stopp/src/lib.rs (snabel_nr)
VINKLAR = [a for a in range(-110, -10, 2)] + [a / 2 for a in range(-20, 21)] + [a for a in range(12, 62, 2)]
RUTA = (0, 440, 420, 1024)
MITT = np.array([[220, 750], [183, 787], [140, 818], [100, 815], [70, 788], [50, 755]], float)   # roten → spetsen, riggens px
STEG, BRED, S = 0.22, 62, 2

def linje():
    d = np.r_[0, np.cumsum(np.hypot(*np.diff(MITT, axis=0).T))]
    sp = CubicSpline(d, MITT, bc_type=((1, (-0.77, 0.64)), (2, (0, 0))))
    u = np.arange(0, d[-1], STEG); return u, sp(u), np.unwrap(np.arctan2(*sp(u, 1).T[::-1]))

def nat(c, f, u):
    """punkterna (u, w): mittlinjen förlängd 8 px före roten och 40 px efter spetsen"""
    fo, ef = np.arange(-8, 0, STEG), np.arange(STEG, 40, STEG)
    c = np.r_[c[0] + fo[:, None] * [np.cos(f[0]), np.sin(f[0])], c, c[-1] + ef[:, None] * [np.cos(f[-1]), np.sin(f[-1])]]
    f = np.r_[np.full(len(fo), f[0]), f, np.full(len(ef), f[-1])]
    w = np.arange(-BRED, BRED, STEG); n = np.c_[-np.sin(f), np.cos(f)]
    return c[:, None] + w[None, :, None] * n[:, None]

def en(arg):
    a, i, v, ut = arg
    u, c, f = linje(); f2 = f + np.radians(v) * u / u[-1]
    d = np.c_[np.cos(f2), np.sin(f2)] * STEG; c2 = c[0] + np.r_[[[0, 0]], np.cumsum(d, axis=0)[:-1]]
    kalla, mal = nat(c, f, u), nat(c2, f2, u)
    # varje källpixel hör bara till närmaste stället på mittlinjen (insidan av kurvan viks annars dubbelt)
    from scipy.spatial import cKDTree
    d0, _ = cKDTree(c).query(kalla.reshape(-1, 2)); w = np.abs(np.arange(-BRED, BRED, STEG)); n0 = len(np.arange(-8, 0, STEG))
    ok = (d0.reshape(kalla.shape[:2]) > w[None] - 0.6); ok[:n0] = True; ok[n0 + len(c):] = True
    farg = np.dstack([ndimage.map_coordinates(a[..., k], [kalla[..., 1], kalla[..., 0]], order=1) for k in range(4)]); farg[~ok] = 0
    x, y = np.round((mal[..., 0] + 0.25) * S).astype(int), np.round((mal[..., 1] + 0.25) * S).astype(int)
    m = (farg[..., 3] > 0) & (x >= 0) & (y >= 0) & (x < 1024 * S) & (y < 1024 * S)
    bild = np.zeros((1024 * S, 1024 * S, 4)); o = np.argsort(farg[..., 3][m]); bild[y[m][o], x[m][o]] = farg[m][o]
    b = bild.reshape(1024, S, 1024, S, 4).mean((1, 3)); al = b[..., 3:]
    b[..., :3] = np.where(al > 0, b[..., :3] * 255 / np.maximum(al, 1e-3), 0)
    Image.fromarray(b.clip(0, 255).astype(np.uint8)).crop(RUTA).save(ut / f'elefant-snabel-{i}.png')

if __name__ == '__main__':
    mapp, ut = Path(sys.argv[1]), Path(sys.argv[2])
    rgba = np.array(Image.open(mapp / 'cut/elefant-huvud.png').convert('RGBA')); a = rgba.astype(float); a[..., :3] *= a[..., 3:] / 255
    yy, xx = np.mgrid[0:1024, 0:1024]; t = np.array([-0.77, 0.64]); fram = (xx - MITT[0][0]) * t[0] + (yy - MITT[0][1]) * t[1]
    huvud = rgba.copy(); huvud[(fram > 0) & (xx < 262)] = 0; Image.fromarray(huvud).save(ut / 'elefant-huvud.png')
    with Pool(4) as p: p.map(en, [(a, i, v, ut) for i, v in enumerate(VINKLAR)])
    print(len(VINKLAR), 'böjbilder')
