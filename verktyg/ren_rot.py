#!/usr/bin/env python3
"""Lång rot på öron och svans UTAN att röra det som syns (ersätter langre_rot.py, som klistrade en platt kapsel över konsten).
Allt utanför kroppen är originalets pixlar ur cut/v1/. Innanför kroppen fortsätter delens egen krita, kontur och färg rakt in
mot kroppens mitt. Sedan en jämn vit kant. Benen: benrot.py.

  python3 verktyg/ren_rot.py <premium> <namn> <ut-mapp> ear-l ear-r tail [--langd 80] [--kant 10] [--mask <annan premium>:<namn>]
Läser cut/v1/<namn>-<del>.png (annars cut/) och skriver till ut-mappen. --mask: figuren saknar original men har samma form som en
annan (farfar- och farmorkatten har kattens): formen tas därifrån, färgen ur den egna bilden."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd

las = lambda f: np.asarray(Image.open(f).convert("RGBA"))
yy, xx = np.mgrid[:1024, :1024]

def kropp(P, namn): return las(next(f for f in (P / f"cut/{namn}-body-tom.png", P / f"cut/{namn}-body.png") if f.exists()))[..., 3] > 128

def form(a, B):
    """delens färgyta utanför kroppen: den vita kanten bort, men ljus krita innanför konturen kvar (kon, lammet)"""
    c = a[..., :3].astype(int); al = a[..., 3] > 128
    f = al & ~((c.min(-1) > 228) & (np.ptp(c, -1) < 22))
    f = nd.binary_opening(f, iterations=1) & ~B
    f = nd.binary_fill_holes(nd.binary_closing(f | B, iterations=2)) & ~B & al
    lab, n = nd.label(nd.binary_opening(f, iterations=2))
    return lab == 1 + np.argmax(nd.sum(lab > 0, lab, range(1, n + 1)))

def rot(a, F, B, p, L):
    by, bx = np.nonzero(B); u = np.array([bx.mean(), by.mean()]) - p; u /= np.linalg.norm(u)
    ut = nd.distance_transform_edt(~B)
    fri = F & (ut > 7) & (ut < 20)                                 # utan kroppens skugga och kontur, och bara vid fästet
    lab, n = nd.label(fri)                                         # (annars följer spetsen på en böjd svans med in)
    fri = lab == 1 + np.argmin(nd.minimum(np.hypot(xx - p[0], yy - p[1]), lab, range(1, n + 1)))
    rgb = a[..., :3].astype(float).copy(); M = F.copy(); kvar = (B | nd.binary_dilation(B, iterations=7)) & ~F
    for t in range(1, L + 1):                                      # varje pixel innanför tar färgen från delen rakt utanför
        sx, sy = np.rint(xx - u[0] * t).astype(int).clip(0, 1023), np.rint(yy - u[1] * t).astype(int).clip(0, 1023)
        ny = kvar & B & fri[sy, sx]
        rgb[ny] = rgb[sy[ny], sx[ny]]; M |= ny; kvar &= ~ny
    M = nd.binary_opening(nd.binary_fill_holes(nd.binary_closing(M, iterations=2)), iterations=2) | F
    lab, n = nd.label(M); return rgb, lab == 1 + np.argmax(nd.sum(M, lab, range(1, n + 1)))

def kanta(rgb, M, F0, n):
    """slät kontur och n px vit kant, som tunn_kant.py, men formen är given"""
    inre = nd.binary_erosion(M, iterations=5); lum = rgb.mean(2)
    _, (iy, ix) = nd.distance_transform_edt(~inre, return_indices=True)
    byt = M & ~inre & (lum > lum[iy, ix] + 9) | (M & ~F0); rgb[byt] = rgb[iy, ix][byt]       # vita fransar i ytterkanten
    _, (iy, ix) = nd.distance_transform_edt(~M, return_indices=True); rgb = rgb[iy, ix]
    k = 4; stor = np.asarray(Image.fromarray((nd.gaussian_filter(M.astype(float), 2) * 255).astype("uint8")).resize((4096, 4096), Image.BILINEAR)) > 127
    d = nd.distance_transform_edt(~stor) / k; ner = lambda m: m.reshape(1024, k, 1024, k).mean((1, 3))
    farg, alfa = ner(stor), ner(d <= n)
    ut = (rgb * farg[..., None] + 255 * (alfa - farg)[..., None]) / np.maximum(alfa, 1e-3)[..., None]
    return np.dstack([ut.clip(0, 255), alfa * 255]).round().astype("uint8")

def gor(P, namn, d, L=80, n=10, mask=None):
    B = kropp(P, namn); v1 = P / f"cut/v1/{namn}-{d}.png"; a = las(v1 if v1.exists() else P / f"cut/{namn}-{d}.png")
    if mask: Q, m = mask; F = form(las(Q / f"cut/v1/{m}-{d}.png"), kropp(Q, m)) & ~B
    else: F = form(a, B)
    p = np.array(json.load(open(P / f"{namn}-rigg.json"))["delar"][d]["vridpunkt"], float)
    rgb, M = rot(a, F, B, p, L)
    return kanta(rgb, M, M, n)

if __name__ == "__main__":
    arg = sys.argv[1:]; val = lambda k, s: arg.pop(arg.index(k) + 1) if k in arg else s
    L, n, m = int(val("--langd", 80)), float(val("--kant", 10)), val("--mask", None)
    P, namn, ut, *delar = [x for x in arg if not x.startswith("--")]
    for d in delar:
        assert Path(ut).resolve() != (Path(P) / "cut/v1").resolve(), "skriv inte över originalen"
        Image.fromarray(gor(Path(P), namn, d, L, n, (Path(m.split(":")[0]), m.split(":")[1]) if m else None)).save(f"{ut}/{namn}-{d}.png"); print(namn, d)
