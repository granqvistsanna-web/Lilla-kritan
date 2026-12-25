#!/usr/bin/env python3
"""Klipper havets lager (120, revväggen, Sanna 2026-12-25) ur Flows vita botten: python3 klipp.py [ark …] -> <namn>.png och havet.jpg här.
Lagren (rev, koraller, sjögräs, stenar, förgrund) har ingen kant. Klistermärkena (fiskar, snäcka, våg) klipps ur ../original med Flows vita kant kvar.
Kopiorna till stopp/media/ görs först när bussprovet är godkänt."""
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'; M = H.parent / 'original'
# lagerark: (fil, gräns mot bottnen, namn från vänster; 'y' först = uppifrån)
LAGER = {'fjarran': ('rev-fjarran-1.jpeg', 40, ['y', 'fjarran-1', 'fjarran-2'], 400, 7, True),
         'vagg': ('rev-vagg-4.jpeg', 34, ['revvagg']),
         'koraller': ('rev-koraller-1.jpeg', 34, ['korall-rosa', 'korall-orange', 'svamp-gul', 'korall-kupol']),
         'gras': ('rev-sjogras-stenar-1.jpeg', 34, ['gras-hogt', 'gras-1', 'gras-2', 'gras-knippe', 'sten-rund', 'sten-lag']),
         'grupper': ('rev-grupper-1.jpeg', 34, ['grupp-stor', 'grupp-mellan', 'grupp-liten']),
         'forgrund': ('rev-forgrund-2.jpeg', 34, ['fram-gras-teal', 'fram-ror-rosa', 'fram-gras-gron', 'fram-kupol']),
         'fika': ('fika-sjogras-2.jpeg', 34, ['sjogras-fika'])}          # fikapausens sjögräs: tre höga vågiga band (Sanna 25/12: "korall och sjögris är lite för lika")
MARKEN = [(M / 'fiskar-b.jpeg', 26, ['fisk-gul', 'fisk-bla']), (M / 'snacka-a.jpeg', 26, ['snacka']), (M / 'vag-a.jpeg', 26, ['vag'])]
KONTUR = 9          # px i 2K-arket
def lager(fil, tal, namn, hal=400, ihop=7, tat=False):
    """Sakerna på ett ark med vit botten. Bottnen är det som hänger ihop med bildens kant, plus stora vita hål mellan t.ex. sjögräsets blad.
    Kanten får färgen inifrån, så att ingen vit rand följer med."""
    led = 0 if namn[0] == 'y' else 1; namn = [n for n in namn if n != 'y']
    J = np.asarray(Image.open(O / fil).convert('RGB')).astype(float); botten = np.median(np.r_[J[:8].reshape(-1, 3), J[-8:].reshape(-1, 3)], 0)
    d = np.linalg.norm(J - botten, axis=2); lab, _ = nd.label(d < tal); ram = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]); ute = (lab > 0) & np.isin(lab, ram)
    h, n = nd.label((d < tal * .6) & ~ute); stora = 1 + np.nonzero(nd.sum(np.ones_like(h), h, range(1, n + 1)) > hal)[0]; ute |= np.isin(h, stora)
    m = nd.binary_opening(~ute, iterations=2); grov, n = nd.label(nd.binary_dilation(m, iterations=ihop)); yta = nd.sum(m, grov, range(1, n + 1)); ids = 1 + np.argsort(-yta)[:len(namn)]
    ids = sorted(ids, key=lambda i: nd.center_of_mass(grov == i)[led])
    for k, i in zip(namn, ids):
        q = m & (grov == i); inne = nd.binary_erosion(q, iterations=KONTUR + 3); q = nd.binary_erosion(q, iterations=KONTUR - 2)          # Flows tunna kontur i sakens egen ton klipps bort: formen krymper lite och kanten får färgen innanför linjen
        if tat: q = nd.binary_fill_holes(q)          # siluetter: inga hål, vita streck inuti får färgen bredvid
        _, (y, x) = nd.distance_transform_edt(~inne, return_indices=True); nara = J[y, x]; v = nd.gaussian_filter(inne.astype(float), 7)[..., None]          # kanten: mjukt medel av färgen innanför, inte närmaste punkt (den ger strimmor)
        rgb = np.where(inne[..., None], J, np.where(v > .02, nd.gaussian_filter(J * inne[..., None], (7, 7, 0)) / np.maximum(v, 1e-3), nara)); rgb = np.where(inne[..., None], rgb, rgb + np.clip(J - nd.gaussian_filter(J, (2, 2, 0)), -6, 6))
        if tat: mf = np.median(J[inne], 0); rgb = mf + np.clip(rgb - mf, -10, 10)          # en enda färg, bara kornet kvar
        a = np.clip((nd.gaussian_filter(q.astype(float), 1.6) - .5) * 1.6 + .5, 0, 1)
        ys, xs = np.nonzero(q); r = np.s_[max(ys.min() - 2, 0):ys.max() + 3, max(xs.min() - 2, 0):xs.max() + 3]
        im = Image.fromarray(np.dstack([rgb, a * 255])[r].clip(0, 255).astype('uint8')); im.save(H / f'{k}.png', optimize=True); print(k, im.size)
def marke(fil, tal, namn):
    """klistermärkena, som 25/12: Flows vita kant är kvar"""
    J = np.asarray(Image.open(fil).convert('RGB')).astype(float); botten = np.median(np.r_[J[:8].reshape(-1, 3), J[-8:].reshape(-1, 3)], 0)
    d = np.linalg.norm(J - botten, axis=2); lab, _ = nd.label(d < tal); ram = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]]); ute = (lab > 0) & np.isin(lab, ram)
    m = nd.binary_opening(~ute, iterations=2); lab, n = nd.label(m); yta = nd.sum(m, lab, range(1, n + 1)); ids = 1 + np.argsort(-yta)[:len(namn)]
    ids = sorted(ids, key=lambda i: nd.center_of_mass(lab == i)[0 if 'fiskar' in fil.name else 1])
    for k, i in zip(namn, ids):
        q = nd.binary_fill_holes(lab == i); inne = nd.binary_erosion(q, iterations=2)
        _, (y, x) = nd.distance_transform_edt(~inne, return_indices=True); rgb = J[y, x]
        a = np.clip((nd.gaussian_filter(nd.binary_erosion(q, iterations=1).astype(float), 1) - .5) * 2 + .5, 0, 1)
        ys, xs = np.nonzero(q); r = np.s_[max(ys.min() - 2, 0):ys.max() + 3, max(xs.min() - 2, 0):xs.max() + 3]
        im = Image.fromarray(np.dstack([rgb, a * 255])[r].clip(0, 255).astype('uint8')); im.save(H / f'{k}.png', optimize=True); print(k, im.size)
BAKGRUND = 'rev-bakgrund-1.jpeg'
TURKOS, SAND, NAT = .3, 1.22, .4          # hur mycket av det blå som är kvar längst ner (resten dras mot turkos), sandens mättnad, ljusnätets styrka
def vatten():
    """havet.jpg: vattnet och sanden ur Flows bild, med tre ändringar:
    1. Vattnet längst ner var blåturkost (ton 190). Det dras mot ren turkos (ton 183): aldrig blått, och delfinen är blå.
    2. Sanden får lite mer gyllene mättnad, och det vita ljusnätet dämpas (Sanna 25/12: "make white lines less noticeable").
    Skriver också havet-sand.png: bara sanden, att lägga över de bleka reven.
    3. Bilden läggs spegelvänd bredvid sig själv. Det som är mörkare eller ljusare vid kanterna än i radens mitt jämnas ut, så att skarven inte syns som ett band."""
    J = np.asarray(Image.open(O / BAKGRUND).convert('RGB')).astype(float)[:, 12:-12]; h, b = J.shape[:2]; x = np.arange(b)          # Flows yttersta kolumner är ljusare
    lag = nd.gaussian_filter1d(J, b / 10, axis=1, mode='reflect'); mitt = lag.mean(1, keepdims=True); sandrad = (J[..., 0] > J[..., 2] + 25).mean(1)          # andel sand i raden
    ren = np.clip(np.abs(sandrad - .5) * 2, 0, 1) ** 2; ren = nd.gaussian_filter1d(nd.minimum_filter1d(ren, 61), 20)[:, None, None]          # bara rader som är helt vatten eller helt sand
    u = np.clip((np.minimum(x, b - 1 - x) / b - .42) / -.22, 0, 1)[None, :, None]; J = J - ren * u * (lag - mitt)
    k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0)); w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5          # de yttersta 5 %: jämnt i sidled, så att horisonten och ljusnätet möter sin spegelbild utan veck
    J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .6, axis=1, mode='reflect') + korn * .8) * w
    fin = nd.gaussian_filter(J, (1.5, 1.5, 0)); streck = np.clip(fin - nd.gaussian_filter(J, (16, 16, 0)), 0, None); sand = nd.gaussian_filter((J[..., 0] > J[..., 2] + 25).astype(float), 6)[..., None]; J = J - (1 - NAT) * sand * streck
    r_, g_, b_ = J[..., 0], J[..., 1], J[..., 2]; vat = (b_ > r_ + 25) & (b_ > g_); d = np.where(vat, (b_ - g_) * (1 - TURKOS) / 2, 0); J = np.dstack([r_, g_ + d, b_ - d])          # blått mot turkos: grönt och blått möts
    varm = nd.gaussian_filter((r_ > b_ + 25).astype(float), 3)[..., None]; topp = J.max(2, keepdims=True); J = J * (1 - varm) + (topp - (topp - J) * SAND) * varm
    Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'havet.jpg', quality=93); print('havet.jpg', (b, h))
    a = nd.gaussian_filter(np.clip((J[..., 0] - J[..., 2] + 5) / 60, 0, 1), 1.2); a[int(h * .8):] = 1          # sanden för sig, med sin korniga kant: läggs över de bleka reven långt bort, så att de står bakom dynen
    Image.fromarray(np.dstack([J, a * 255]).clip(0, 255).astype('uint8')).save(H / 'havet-sand.png'); print('havet-sand.png')
if __name__ == '__main__':
    vilka = sys.argv[1:] or [*LAGER, 'marken', 'vatten']
    for v in vilka:
        if v in LAGER: lager(*LAGER[v])
        elif v == 'marken': [marke(*a) for a in MARKEN]
        elif v == 'vatten': vatten()
