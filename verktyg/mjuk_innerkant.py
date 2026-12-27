#!/usr/bin/env python3
"""Mjukar upp den vita kanten INNE i en djurdocka (Sanna 2026-12-27: "not too strong inner white rim on limbs").

Varje del i en docka är ett eget klistermärke med vit kant. Där en del ligger på en annan del av samma djur (huvudet på
kroppen, närmre benen på kroppen, vingen, manen, kroppen över benens topp) blir kanten en vit linje mitt i djuret.
Här görs den linjen smalare och svagare. Kanten mot bakgrunden (djurets ytterkontur) rörs inte.

  python3 verktyg/mjuk_innerkant.py <…-rigg.json> [fler …]      skriver över delarna i cut/ och lägger cut/innerkant.txt
  python3 verktyg/mjuk_innerkant.py --om <…-rigg.json>          efter att dockan byggts om (delarna har hel kant igen)

Riggen: "lager" (bakifrån och fram), "delar": {namn: {"fil"}} och ev. "kropp" (filen för body), alla delar i samma ruta.
Kanten mäts i viloläget, som "utan" i djur_rund.py och "sjalvkant" i djur_lager.py: när huvudet sänks eller ett ben lyfts
följer den mjuka biten med delen. Den är därför svag men inte borta, så att delen aldrig står utan kant mot bakgrunden.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

STYRKA, BREDD = 0.5, 0.5   # hur vit den inre kanten är kvar (0 = bara kritlinjen), och hur stor del av bredden


def kant(a):
    """Den vita kanten: vitt som hänger ihop med delens ytterkant, högst 16 px in. -> (mask, avstånd från färgytan)"""
    al = a[..., 3] > 0
    vit = al & (a[..., :3].min(2) > 240) & (ndimage.distance_transform_edt(al) <= 16)
    lab, _ = ndimage.label(vit | ~al)
    k = vit & np.isin(lab, np.unique(lab[~al]))
    return k, ndimage.distance_transform_edt(k | ~al)


def mjuka(a, under, styrka=STYRKA, bredd=BREDD):
    """a: delen (RGBA), under: där delar längre bak i samma docka har färg (bool). -> delen med mjuk inre kant"""
    k, d = kant(a)
    if not (k & under).any(): return a
    kvar = styrka * np.clip(bredd * np.percentile(d[k], 95) + 1 - d, 0, 1)   # närmast färgen blir kanten kvar, svagare
    v = np.clip(2 * ndimage.gaussian_filter(ndimage.binary_erosion(under, iterations=6).astype(float), 2), 0, 1) * k
    ut = a.copy(); ut[..., 3] = np.round(a[..., 3] * (1 - v * (1 - kvar))).astype(np.uint8)
    return ut


def kor(rigg, om=False):
    rigg = Path(rigg); R = json.loads(rigg.read_text()); m = rigg.parent
    fil = lambda n: m / (R['kropp'] if n == 'body' and 'kropp' in R else R['delar'][n]['fil'])
    marke = fil(R['lager'][0]).parent / 'innerkant.txt'
    if marke.exists() and not om: return print(f'{rigg.name}: redan mjukad ({marke.read_text().strip()}), --om efter ombyggnad')
    under = None
    for n in R['lager']:
        a = np.asarray(Image.open(fil(n)).convert('RGBA'))
        if under is not None: Image.fromarray(mjuka(a, under)).save(fil(n), optimize=True)
        farg = (a[..., 3] > 128) & ~kant(a)[0]; under = farg if under is None else under | farg
    marke.write_text(f'styrka {STYRKA} bredd {BREDD} (verktyg/mjuk_innerkant.py)\n'); print(rigg.name, 'mjukad')


if __name__ == '__main__':
    if sys.argv[1:] == ['--test']:   # en vit kant över en färgad del blir svagare, en kant mot bakgrunden rörs inte
        a = np.zeros((80, 80, 4), np.uint8); a[..., :3] = 255; a[20:60, 20:60] = (200, 90, 60, 255); a[30:50, 30:50, 3] = 255; a[30:50, 30:50, :3] = 90
        a[12:20, 12:68, 3] = a[60:68, 12:68, 3] = a[12:68, 12:20, 3] = a[12:68, 60:68, 3] = 255
        under = np.zeros((80, 80), bool); under[:, :40] = True; b = mjuka(a, under)
        assert b[40, 14, 3] < 60 and b[40, 19, 3] > 100 and (b[:, 50:] == a[:, 50:]).all() and (b[25:55, 25:55] == a[25:55, 25:55]).all(); print('ok')
    else:
        om = '--om' in sys.argv
        for f in sys.argv[1:]:
            if f != '--om': kor(f, om)
