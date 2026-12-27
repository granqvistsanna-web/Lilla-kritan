#!/usr/bin/env python3
"""Kapstadens två dockor (132): python3 dockor/bygg.py [parlhona klippgravling]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är Tokyos (129) och havets (120).
Ingen vit kant inne i djuret (Sanna 27/12): delarna klipps utan vit kant (cut/<djur>-<del>.png), och varje dels vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak bakom hela djuret.
Måtten i P() är lästa i förlagan i 830 px bredd, och i D_() i arket i 830 px bredd."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('T', H.parents[1] / '129-bussen-till-tokyo/dockor/bygg.py'); T = importlib.util.module_from_spec(sp); sp.loader.exec_module(T); T.H = T.B.H = H; d = T.d
T.ARK = {'parlhona': 'ark-v2.jpeg', 'klippgravling': 'ark-v1.jpeg'}; q = 690 / 830
def hjalp(k, mitt):
    X = T.karta(k, (mitt[0] * q, mitt[1] * q)); P = lambda x, y: X(x * q, y * q)
    return P, lambda x, y, rx, ry, px, py, s=1., **e: d(x * q, y * q, (rx * q, ry * q), P(px, py), k * s, **e)
def stang(a):
    """ytan med hål och prickar ifyllda"""
    c = a[..., :3].astype(int); v = (c.min(2) > 205) & (np.ptp(c, 2) < 34); f = (a[..., 3] > 128) & ~v; lab, n = nd.label(f); f = lab == 1 + np.argmax(nd.sum(f, lab, range(1, n + 1))); return f, nd.binary_fill_holes(f)
KANT = T.kant
def kant(a, utan=None, gor=None):
    """pärlhönans vita prickar inne i ytan är teckning, inte kant: de målas över när kanten räknas och läggs tillbaka efteråt"""
    f, hel = stang(a); prick = nd.binary_opening(hel & ~f, iterations=2)
    if prick.sum() < 400: return KANT(a, utan, gor)
    prick = nd.binary_dilation(prick, iterations=5) & nd.binary_erosion(hel, iterations=3); _, (y, x) = nd.distance_transform_edt(prick, return_indices=True); b = a.copy(); b[..., :3] = np.where(prick[..., None], a[y, x, :3], a[..., :3])
    ut = KANT(b, utan, gor); m = nd.gaussian_filter(prick.astype(float), 1)[..., None] * (ut[..., 3:] > 250); ut[..., :3] = (ut[..., :3] * (1 - m) + a[..., :3] * m).astype(np.uint8); return ut
T.kant = kant; ARK = T.ark
def ark(namn):
    J = ARK(namn)
    if namn == 'parlhona':          # halsens nedre hörn fram bort, så att det inte sticker ut framför bröstet
        im = Image.fromarray(J); k = 2400 / 830; g = ImageDraw.Draw(im); g.polygon([(x * k, y * k) for x, y in [(90, 258), (121, 258), (160, 330), (90, 330)]], fill=tuple(int(v) for v in J[4, 4])); J = np.asarray(im).copy()
        r = np.s_[500:672, 250:425]; c = J[r].astype(int); y, x = np.mgrid[500:672, 250:425]; kvar = ((c[..., 0] - c[..., 1] > 75) & (c[..., 1] < 150)) | (c[..., 2] - c[..., 0] > 25)          # haklappen hänger direkt mot halsen: den vita kanten och skuggan runt den bort
        hals = (x > 345) & (y - 625 < (x - 345) * 30 / 42); J[r] = np.where(kvar[..., None], c, np.where(hals[..., None], np.array([160, 190, 224]), J[4, 4])).astype(np.uint8); Image.fromarray(J).save(H / namn / 'dockark.png')
    return J
T.ark = T.B.ark = ark
def parlhona():
    P, D_ = hjalp(1.72, (425, 300)); ben = lambda x, y, **e: D_(553, 500, 553, 440, x, y, 1.05, bit='ben', **e)
    D = {'ben-bort': ben(392, 440, mork=.84), 'ben': ben(448, 446), 'huvud': D_(146, 176, 172, 290, 260, 292), 'kropp': D_(532, 210, 532, 210, 458, 292, 1.034), 'vinge': D_(241, 462, 150, 420, 385, 262, .98)}
    T.PUNKTER['parlhona'] = dict(fot=P(415, 602), hoft=P(448, 446))
    return D, dict(lager=list(D), kant=4, sjalvkant={'ben-bort': ['kropp'], 'ben': ['kropp'], 'huvud': ['kropp'], 'kropp': ['huvud', 'vinge'], 'vinge': ['kropp']}, ansikte=dict(pa='huvud', oga=[.445, .33, .075], kind=[.62, .45, .075]),
        poser=[{}, {'huvud': 5, 'ben': 30, 'ben-bort': -30, 'vinge': -4}, {'huvud': -40, 'ben': -34, 'bl': 0}])
globals_ = {'parlhona': parlhona}
if __name__ == '__main__':
    for n in sys.argv[1:] or globals_: setattr(T, n, globals_[n]); T.bygg(n)
