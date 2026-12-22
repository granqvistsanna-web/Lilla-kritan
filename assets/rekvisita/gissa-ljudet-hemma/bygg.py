#!/usr/bin/env python3
"""Bilderna till Gissa ljudet: hemma. original/<sak>.png (Codex, 2026-12-22) -> cut/, siluett/ och siluett.json.

  python3 bygg.py [klocka bok …]

Bildens egen vita kant skalas bort och ersätts med samma kant som i ../gissa-siluett/. Siluetten ritas av verktyg/kritsiluett.py.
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
FARG = dict(dorr='D9A520', telefon='2F7F80', nycklar='DE7F2E', klocka='CC4B3E', dammsugare='8A5FB0', kran='4C9BCB', tandborste='D9598C',
            tvattmaskin='64A03A', bok='4468B8', sang='B9743C')   # sakens egen färg som mjuk kritton
STOR = 1000   # sakens storlek i px (medel av bredd och höjd), så att kritdragen blir lika grova på alla

def gor(n):
    im = Image.open(HAR / 'original' / f'{n}.png'); a = np.asarray(im.convert('RGBA')).astype(np.float32); al = a[..., 3] / 255
    if al.min() > .5:   # grå botten: allt grått som hänger ihop med bildens kant eller är en stor öppning
        d = np.linalg.norm(a[..., :3] - np.median(a[:15, :, :3].reshape(-1, 3), 0), axis=-1); l, k = nd.label(d < 14)
        st = nd.sum(l > 0, l, range(1, k + 1)); al = 1. - np.isin(l, 1 + np.flatnonzero(st > 4000)); al = nd.binary_opening(al > .5, iterations=2).astype(np.float32)
    a, al = np.pad(a[..., :3], ((60, 60), (60, 60), (0, 0)), mode='edge'), np.pad(al, 60)
    if n == 'telefon':   # hålen i fingerskivan är målade, inte riktiga hål
        l, k = nd.label(al < .5); st = nd.sum(l > 0, l, range(1, k + 1)); hal = nd.binary_dilation(np.isin(l, 1 + np.flatnonzero(st < 6000)), iterations=3)
        a[hal] = (20, 88, 92); al = np.where(hal, 1, al)
    # den vita kanten: vitt som hänger ihop med luften, högst 5 % in
    vit = (a.min(-1) > 226) & (np.ptp(a, axis=-1) < 16) & (al > .02); ute = al < .5
    djup = nd.distance_transform_edt(~ute); vit &= djup < .035 * max(al.shape)
    l, k = nd.label(vit | ute); ut = np.isin(l, np.unique(l[ute]))
    m = nd.binary_opening(~ut & (al > .5), iterations=2); l, k = nd.label(m); st = nd.sum(m, l, range(1, k + 1)); m = np.isin(l, 1 + np.flatnonzero(st > .004 * st.max()))
    bort = djup[nd.binary_dilation(~m) & m]; print(n, 'gammal kant', np.percentile(bort, [10, 50, 90]).round(1), 'delar', nd.label(m)[1], end=' ')
    inne = nd.binary_erosion(m, iterations=3); a = fyll(a, inne, ~inne)   # ingen vit rest i färgens kant
    al = np.clip(cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.2) * 1.6 - .3, 0, 1)
    ys, xs = np.nonzero(al > .5); q = STOR / ((np.ptp(xs) + np.ptp(ys)) / 2); s = (round(al.shape[1] * q), round(al.shape[0] * q))
    a, al = cv2.resize(a, s, interpolation=cv2.INTER_AREA if q < 1 else cv2.INTER_CUBIC), np.clip(cv2.resize(al, s), 0, 1)
    r = KANT * STOR; Image.fromarray(kantad(a, al, r)).save(HAR / 'cut' / f'{n}.png', optimize=True)
    v = tuple(round(x * .75) for x in s)   # kritdragen är mätta för 750 px
    Image.fromarray(kritsiluett(cv2.resize(al.astype(np.float32), v), cv2.resize(a, v, interpolation=cv2.INTER_AREA), FARG[n])).resize(s, Image.LANCZOS).save(HAR / 'siluett' / f'{n}.png', optimize=True)
    print(s); g = 'gissa-ljudet-hemma/'
    return dict(delar=[{'fil': f'{g}cut/{n}.png', 'roll': 'kropp'}], storlek=list(s), hel=f'{g}cut/{n}.png', siluett=f'{g}siluett/{n}.png', kant=r, kontur=banor(al), riktning=1)

f = HAR / 'siluett.json'; J = json.load(open(f)) if f.exists() else {}
for n in sys.argv[1:] or FARG: J[n] = gor(n)
json.dump({n: J[n] for n in FARG if n in J}, open(f, 'w'), ensure_ascii=False, indent=1)
A = Image.new('RGB', (1600, 1240), '#FBF7EE')   # per sak: helsvart 200 px, siluetten, färgbilden
for i, n in enumerate(k for k in FARG if k in J):
    x, y = i % 2 * 800, i // 2 * 248; b = Image.open(HAR / 'siluett' / f'{n}.png'); box = b.getbbox()
    sv = Image.new('RGBA', b.size); sv.putalpha(b.getchannel('A').point(lambda v: 255 if v > 30 else 0))
    for j, p in enumerate((sv, b, Image.open(HAR / 'cut' / f'{n}.png'))): p = p.crop(box); p.thumbnail((250, 200)); A.paste(p, (x + 10 + j * 262, y + 24), p)
A.save(HAR / 'oversikt.jpg', quality=90)
