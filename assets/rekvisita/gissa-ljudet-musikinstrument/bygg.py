#!/usr/bin/env python3
"""Bilderna till Gissa ljudet: musikinstrument. original/<sak>.png (Codex, 2026-12-22) -> cut/, siluett/ och siluett.json.

  python3 bygg.py [trumma piano …]

Som ../gissa-ljudet-hemma/bygg.py, men lösa delar (trumpinnar, stråke, klubbor, maracas) blir egna lager som kan spela i filmen.
"""
import json, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image
from scipy import ndimage as nd
HAR = Path(__file__).resolve().parent
sys.path[:0] = [str(HAR.parent / 'gissa-siluett'), str(HAR.parents[2] / 'verktyg')]; sys.dont_write_bytecode = True
from bygg import KANT, banor, fyll, kantad
from kritsiluett import kritsiluett
FARG = dict(trumma='CC4B3E', piano='2F7F78', gitarr='D9902A', trumpet='D3AC22', flojt='9A6CC0', fiol='A9552E', triangel='4C9BCB', maracas='D9598C',
            dragspel='DD6B45', xylofon='559257')   # sakens egen färg som mjuk kritton
# delarna från vänster till höger: roll, och var i delens egen ruta den vrids (andel x, y)
DELAR = dict(trumma=[('slag-a', 0, 0), ('kropp', 0, 0), ('slag-b', 1, 0)], fiol=[('kropp', 0, 0), ('strake', .5, .5)], triangel=[('kropp', 0, 0), ('pinne', 1, 1)],
             maracas=[('skak-a', .8, 1), ('skak-b', .2, 1)], xylofon=[('kropp', 0, 0), ('slag-a', 1, .5), ('slag-b', 0, .5)])
GRADER = {'trumma-slag-a': 15, 'trumma-slag-b': -15, 'triangel-pinne': -8, 'maracas-skak-a': -11, 'maracas-skak-b': 11, 'xylofon-slag-a': -14, 'xylofon-slag-b': 44}   # så långt slår delen (r i siluett.json)
STOR = 1000   # sakens storlek i px (medel av bredd och höjd), så att kritdragen blir lika grova på alla

def gor(n):
    a = np.asarray(Image.open(HAR / 'original' / f'{n}.png').convert('RGB')).astype(np.float32)
    # slät botten: allt i bottenfärgen som hänger ihop med bildens kant eller är en stor öppning
    d = np.linalg.norm(a - np.median(a[:15].reshape(-1, 3), 0), axis=-1); l, k = nd.label(d < 14)
    st = nd.sum(l > 0, l, range(1, k + 1)); al = nd.binary_opening(~np.isin(l, 1 + np.flatnonzero(st > (150 if n == "trumpet" else 2500))), iterations=2).astype(np.float32)
    a, al = np.pad(a, ((60, 60), (60, 60), (0, 0)), mode='edge'), np.pad(al, 60)
    # den vita kanten: vitt som hänger ihop med luften, högst 5 % in
    vit = (a.min(-1) > 226) & (np.ptp(a, axis=-1) < 16) & (al > .02); ute = al < .5
    djup = nd.distance_transform_edt(~ute); vit &= djup < .035 * max(al.shape)
    l, k = nd.label(vit | ute); ut = np.isin(l, np.unique(l[ute]))
    m = nd.binary_opening(~ut & (al > .5), iterations=2); l, k = nd.label(m); st = nd.sum(m, l, range(1, k + 1)); m = np.isin(l, 1 + np.flatnonzero(st > .01 * st.max()))
    bort = djup[nd.binary_dilation(~m) & m]
    inne = nd.binary_erosion(m, iterations=3); a = fyll(a, inne, ~inne)   # ingen vit rest i färgens kant
    mjuk = lambda m: np.clip(cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.2) * 1.6 - .3, 0, 1)
    ys, xs = np.nonzero(m); q = STOR / ((np.ptp(xs) + np.ptp(ys)) / 2); s = (round(al.shape[1] * q), round(al.shape[0] * q))
    skala = lambda m: np.clip(cv2.resize(mjuk(m), s), 0, 1)
    l, k = nd.label(m); print(f'{n}: gammal kant {np.percentile(bort, [10, 50, 90]).round(1)}, {k} delar, {s}')
    a, al, r = cv2.resize(a, s, interpolation=cv2.INTER_AREA if q < 1 else cv2.INTER_CUBIC), skala(m), KANT * STOR
    lager = [('kropp', 0, 0)] if n not in DELAR else DELAR[n]
    ordn = sorted(range(1, k + 1), key=lambda i: np.nonzero((l == i).any(0))[0][0])
    if n == 'xylofon': ordn = sorted(ordn, key=lambda i: -(l == i).sum())[:1] + [i for i in ordn if (l == i).sum() < (l == np.bincount(l[l > 0]).argmax()).sum()]
    if len(lager) > 1: assert k == len(lager), f'{n}: {k} delar, väntade {len(lager)}'
    g, delar = 'gissa-ljudet-musikinstrument/', []
    for j, (roll, vx, vy) in enumerate(lager):
        e = al if len(lager) == 1 else skala(l == ordn[j]); f = n if len(lager) == 1 else f'{n}-{roll}'
        Image.fromarray(kantad(a, e, r)).save(HAR / 'cut' / f'{f}.png', optimize=True)
        y, x = np.nonzero(e > .5); d = {'fil': f'{g}cut/{f}.png', 'roll': roll}
        if roll != 'kropp': d['vrid'] = [round(float(x.min() + vx * np.ptp(x))), round(float(y.min() + vy * np.ptp(y)))]
        if f in GRADER: d['r'] = GRADER[f]
        delar.append(d)
    delar.sort(key=lambda d: d['roll'] != 'kropp')   # kroppen underst
    if len(lager) > 1: Image.fromarray(kantad(a, al, r)).save(HAR / 'cut' / f'{n}.png', optimize=True)
    v = tuple(round(x * .75) for x in s)   # kritdragen är mätta för 750 px
    Image.fromarray(kritsiluett(cv2.resize(al, v), cv2.resize(a, v, interpolation=cv2.INTER_AREA), FARG[n])).resize(s, Image.LANCZOS).save(HAR / 'siluett' / f'{n}.png', optimize=True)
    return dict(delar=delar, storlek=list(s), hel=f'{g}cut/{n}.png', siluett=f'{g}siluett/{n}.png', kant=r, kontur=banor(al), riktning=1)

f = HAR / 'siluett.json'; J = json.load(open(f)) if f.exists() else {}
for n in sys.argv[1:] or FARG: J[n] = gor(n)
json.dump({n: J[n] for n in FARG if n in J}, open(f, 'w'), ensure_ascii=False, indent=1)
A = Image.new('RGB', (1600, 1240), '#FBF7EE')   # per sak: helsvart 200 px, siluetten, färgbilden
for i, n in enumerate(k for k in FARG if k in J):
    x, y = i % 2 * 800, i // 2 * 248; b = Image.open(HAR / 'siluett' / f'{n}.png'); box = b.getbbox()
    sv = Image.new('RGBA', b.size); sv.putalpha(b.getchannel('A').point(lambda v: 255 if v > 30 else 0))
    for j, p in enumerate((sv, b, Image.open(HAR / 'cut' / f'{n}.png'))): p = p.crop(box); p.thumbnail((250, 200)); A.paste(p, (x + 10 + j * 262, y + 24), p)
A.save(HAR / 'oversikt.jpg', quality=90)
