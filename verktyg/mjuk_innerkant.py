#!/usr/bin/env python3
"""Mjukar upp den vita kanten INNE i en djurdocka (Sanna 2026-12-27: "not too strong inner white rim on limbs").

Delarna i en docka (huvud, ben, öron, man) är egna klistermärken med vit kant. Där en del ligger över djurets egen färg smalnar kanten
mjukt av till en tunn linje i djurets egen ljusa ton. Ytterkanten runt hela djuret är orörd. Kanten är tät, inte genomskinlig: genomskinlig
vit blev ett grått band på kons svarta fläckar och ett taggigt hack där den tog slut (rättat 2026-12-27).

  python3 verktyg/mjuk_innerkant.py assets/rekvisita/ko-fyra/ko-rigg.json [fler …]
  python3 verktyg/mjuk_innerkant.py --om <…-rigg.json>      efter att dockan byggts om (delarna har hel kant igen)
  python3 verktyg/mjuk_innerkant.py --test

Kör bara på delar med hel vit kant. cut/innerkant.txt säger att dockan redan är mjukad. Kanten mäts i dockans vila.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

STYRKA, BREDD, AVSMALNING = 0.5, 0.4, 20   # hur vit den tunna linjen är (0 = djurets egen färg), andel av kantens bredd som är kvar, px den smalnar av på
edt = ndimage.distance_transform_edt


def kant(a):
    """Den vita kanten: vitt som hänger ihop med delens ytterkant, högst 16 px in. -> (mask, avstånd från färgytan)"""
    al = a[..., 3] > 0
    vit = al & (a[..., :3].min(2) > 240) & (edt(al) <= 16)
    lab, _ = ndimage.label(vit | ~al)
    k = vit & np.isin(lab, np.unique(lab[~al]))
    k |= al & (a[..., :3].min(2) > 200) & (edt(~k) <= 2)      # de halvvita pixlarna mot kritlinjen, annars blir de en prickad rad
    return k, edt(k | ~al)


def ton(*delar):
    """Den ljusaste av delarnas vanligaste färger"""
    return max((np.median(d[(d[..., 3] > 128) & ~kant(d)[0]][:, :3], 0) for d in delar), key=lambda c: c.sum())


def mjukt(d, langd):
    x = np.clip(d / langd, 0, 1); return ndimage.gaussian_filter(x * x * (3 - 2 * x), 2)


def inre(a, styrka=STYRKA, bredd=BREDD, langd=AVSMALNING):
    """Öron som är målade i samma bild som huvudet (hunden) med hel vit kant emellan: samma smala linje där. Andra delar lämnas orörda"""
    al = a[..., 3] > 0; vit = al & (a[..., :3].min(2) > 240)
    lab, n = ndimage.label(ndimage.binary_opening(al & ~vit, iterations=2)); yta = np.bincount(lab.ravel())[1:]; stora = 1 + np.flatnonzero(yta > .08 * al.sum())
    if len(stora) < 2: return a
    huv = lab == 1 + yta.argmax(); ora = np.isin(lab, stora) & ~huv; dh, ih = edt(~(huv & (edt(huv) > 2.5)), return_indices=True); do = edt(~ora)
    band = al & (edt(huv) <= 2.5) & ~(ora & (a[..., :3].min(2) <= 200)) & (do < 18) & (dh < 20); v = mjukt(edt(al) - 9, langd); sd = ndimage.gaussian_filter(do - edt(ora), 1)
    w = np.percentile((do + dh - 2.5)[band & (v > .9)], 50) * (1 - v * (1 - bredd)); linje = np.clip(w + .5 - sd, 0, 1)[..., None]
    farg = np.median(a[huv][:, :3], 0); rand = 255 + (farg - 255) * ((1 - styrka) * v)[..., None]; ut = a.copy()
    ny = a[..., :3][ih[0], ih[1]] * (1 - linje) + rand * linje; m = (np.clip(v * 8, 0, 1) * band)[..., None]
    ut[..., :3] = np.round(a[..., :3] * (1 - m) + ny * m); return ut


def mjuka(a, under, farg=None, styrka=STYRKA, bredd=BREDD, langd=AVSMALNING):
    """a: delen (RGBA) med hel vit kant, under: där delar längre bak har färg (bool), farg: tonen linjen dras mot. -> delen med svag inre kant"""
    ys, xs = np.nonzero(a[..., 3]); P = langd + 14; ruta = np.s_[max(ys.min() - P, 0):ys.max() + P, max(xs.min() - P, 0):xs.max() + P]     # bara rutan runt delen, annars tar det minuter
    hel, a, under = a.copy(), a[ruta], under[ruta]; k, d = kant(a)
    if not (k & under).any(): return hel
    if farg is None: farg = ton(a)
    djur = ndimage.binary_fill_holes(under | ((a[..., 3] > 128) & ~k))      # hela djurets färgyta: benen är smala, så avståndet mäts till djurets ytterkant och inte till benets
    v = mjukt(edt(djur) - 2, langd) * under   # 0 vid djurets ytterkant, 1 en bit in
    black = (a[..., 3] > 128) & ~k; sd = ndimage.gaussian_filter(edt(~black) - edt(black), 1)      # avstånd utåt från kritlinjen, jämnat
    i = edt(~(black & (edt(black) > 2.5)), return_distances=False, return_indices=True); bl = a[..., :3][i[0], i[1]].astype(float)      # rena färger under den gamla halvvita randen
    w = np.percentile(d[k], 95) * (1 - v * (1 - bredd)); rand = 255 + (farg - 255) * ((1 - styrka) * v)[..., None]
    ai = np.clip(.5 - sd, 0, 1)[..., None]; rgb = bl * ai + rand * (1 - ai); alfa = np.clip(w + .5 - sd, 0, 1) * a[..., 3]
    m = np.clip(v * 8, 0, 1) * (sd > -2.5); ut = a.astype(float)
    p, q = ut[..., 3] * (1 - m), alfa * m; s = np.maximum(p + q, 1e-6)
    ut[..., :3] = (ut[..., :3] * p[..., None] + rgb * q[..., None]) / s[..., None]; ut[..., 3] = p + q
    hel[ruta] = np.where((m > 0)[..., None], np.round(ut), a); return hel


def kor(rigg, om=False):
    rigg = Path(rigg); R = json.loads(rigg.read_text()); m = rigg.parent
    fil = lambda n: m / (R['kropp'] if n == 'body' and 'kropp' in R else R['delar'][n]['fil'])
    marke = fil(R['lager'][0]).parent / 'innerkant.txt'
    if marke.exists() and not om: return print(f'{rigg.name}: redan mjukad ({marke.read_text().strip()}), --om efter ombyggnad')
    under, kropp = None, np.asarray(Image.open(fil('body')).convert('RGBA'))
    for n in R['lager']:
        a = np.asarray(Image.open(fil(n)).convert('RGBA'))
        farg = (a[..., 3] > 128) & ~kant(a)[0]; b = inre(a) if n != 'body' else a
        if b is not a: print(' ', n, 'har öron i samma bild')
        if under is not None: Image.fromarray(mjuka(b, under, ton(a, kropp))).save(fil(n), optimize=True)
        under = farg if under is None else under | farg
    marke.write_text(f'styrka {STYRKA} bredd {BREDD} avsmalning {AVSMALNING} (verktyg/mjuk_innerkant.py)\n'); print(rigg.name, 'mjukad')


if __name__ == '__main__':
    if sys.argv[1:] == ['--test']:   # över en svart del blir kanten smal, tät och ljus, mot bakgrunden är den orörd
        yy, xx = np.mgrid[:200, :200]; r = np.hypot(yy - 100, xx - 100); a = np.zeros((200, 200, 4), np.uint8); a[r < 60] = 255; a[r < 50] = (230, 200, 170, 255)
        under = xx < 100; b = mjuka(a, under); rad = lambda q, x: q[100, x]
        assert (b[:, 100:] == a[:, 100:]).all()                                                     # ytterkanten orörd
        assert rad(b, 41)[3] == 0 and rad(a, 41)[3] == 255 and rad(b, 48)[3] == 255 and rad(b, 48)[:3].min() > 200      # smal, tät och ljus
        hal = b[..., 3][(r < 50)]; assert (hal == 255).all(); print('ok')
    else:
        om = '--om' in sys.argv
        for f in [x for x in sys.argv[1:] if x != '--om']: kor(f, om)
