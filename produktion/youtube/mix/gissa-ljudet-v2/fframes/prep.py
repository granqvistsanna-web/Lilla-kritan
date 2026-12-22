#!/usr/bin/env python3
"""Mäter bilderna till Gissa ljudet v2: data/<sak>.json med delarna och siluetten (konturen, hålen och fyllningens väg).

  python3 prep.py            # alla saker
  python3 prep.py ko bil     # bara några

Bilderna: assets/rekvisita/gissa-siluett/siluett.json (samma fält som SAKER i ../../gissa-ljudet-liggande/fframes/prep.py);
en sak som saknas där får den gamla bilden. Siluetten är alla delarnas alfa ihop, innanför den vita kanten.
"""
import importlib.util, json, sys
from pathlib import Path
import cv2
import numpy as np

HAR = Path(__file__).resolve().parent
spec = importlib.util.spec_from_file_location('gammal', HAR.parents[1] / 'gissa-ljudet-liggande/fframes/prep.py')
gammal = importlib.util.module_from_spec(spec); spec.loader.exec_module(gammal)
UT, SIL = HAR / 'data', gammal.REK / 'gissa-siluett/siluett.json'

SAKER = {**gammal.SAKER,
    # de gamla bilderna, tills de nya siluettbilderna finns
    'uggla': dict(delar=[{'fil': 'uggla-brun/cut/uggla-brun.png', 'roll': 'kropp'}], ogon=[[383, 334, 39], [602, 334, 39]], riktning=1),
    'bat': dict(delar=[{'fil': 'bat-rod/cut/bat-rod.png', 'roll': 'kropp'}], riktning=1)}
nya = json.load(open(SIL)) if SIL.exists() else {}
SAKER.update({k: v for k, v in nya.items() if isinstance(v, dict) and v.get('delar')})

def ellips(r): return cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1,) * 2)

def vit_kant(mask, bilder, hojd):
    """den vita kantens bredd i px: ringar inåt tills de inte är vita längre"""
    ljus = np.zeros(mask.shape, np.uint8)
    for b in bilder: ljus = np.where(b[..., 3] > 128, b[..., :3].min(axis=2), ljus)
    # avståndet in från kanten (luft utanför duken, annars räknas dukens kant inte)
    avst = cv2.distanceTransform(cv2.copyMakeBorder(mask, 1, 1, 1, 1, cv2.BORDER_CONSTANT), cv2.DIST_L2, 5)[1:-1, 1:-1]
    vit = False   # kanten börjar först när en vit ring har setts (bussen och tåget har en grå skugglinje ytterst)
    for r in range(1, int(0.05 * hojd)):
        ring = (avst > r) & (avst <= r + 1)
        if not ring.any(): break
        ljust = np.median(ljus[ring]) >= 225
        if vit and not ljust: return r + 2
        vit = vit or ljust
    return max(4, round(0.015 * hojd))   # en vit sak (ullen): kanten enligt vita-kanter-regeln

def fyllning(mask, hojd, rader=11, lutning=np.radians(-38)):   # -38°: samma riktning som kritdragen i verktyg/kritsiluett.py (Sanna 2026-12-22)
    """kritans väg fram och tillbaka över ytan i breda lugna drag, aldrig utanför formen; (väg, dragets bredd)"""
    ys, xs = np.nonzero(mask); c, s = np.cos(lutning), np.sin(lutning)
    u, v = xs * c + ys * s, -xs * s + ys * c
    g = np.linspace(v.min(), v.max(), rader + 1); steg = g[1] - g[0]; p = []
    for i in range(rader):
        rad = u[(v >= g[i]) & (v <= g[i + 1])]
        if not len(rad): continue
        # in från kanten med en del av bredden: dragets runda ände når ut
        a, b = rad.min(), rad.max(); inn = min(0.45 * steg, 0.3 * (b - a)); a, b = a + inn, b - inn
        m = (g[i] + g[i + 1]) / 2; p += [(a, m), (b, m)][::1 if i % 2 == 0 else -1]
    p = np.array(p); d = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]
    t = np.arange(0, d[-1], 6.); q = np.c_[np.interp(t, d, p[:, 0]), np.interp(t, d, p[:, 1])]
    n = max(3, int(0.35 * steg / 6)); k = np.hanning(2 * n + 3)[1:-1]; k /= k.sum()   # runda vändningar
    q = np.c_[[np.convolve(np.pad(q[:, i], n, mode='edge'), k, 'valid') for i in range(2)]].T
    x, y = q[:, 0] * c - q[:, 1] * s, q[:, 0] * s + q[:, 1] * c
    return 'M' + ' L'.join(f'{a:.0f} {b:.0f}' for a, b in zip(x, y)), 1.5 * steg

def gor(namn, s):
    bilder = [gammal.las(d['fil'], d.get('dx', 0)) for d in s['delar']]
    H, W = bilder[0].shape[:2]
    allt = np.any([b[..., 3] > 128 for b in bilder], axis=0).astype(np.uint8)
    if s.get('propeller'):   # planets propeller ritas i kod: bladen (stående) är med i siluetten
        px, py, r = map(int, s['propeller']); cv2.rectangle(allt, (px - 20, py - r), (px + 20, py + r), 1, -1)
    ys, xs = np.nonzero(allt); bbox = [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]
    hojd = bbox[3] - bbox[1]; kant = vit_kant(allt, bilder, hojd)
    luft = kant + 2   # luft runt duken, så att kanten räknas också där bilden slår i dukens kant
    inne = cv2.erode(cv2.copyMakeBorder(allt, luft, luft, luft, luft, cv2.BORDER_CONSTANT), ellips(kant))[luft:-luft, luft:-luft]
    kont, hier = cv2.findContours(inne, cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)
    yta = inne.sum(); ytter, delar, hal = None, 0, 0; form = ''
    for k, h in sorted(zip(kont, hier[0]), key=lambda x: -cv2.contourArea(x[0])):
        if len(k) < 12 or cv2.contourArea(k) < 0.0012 * yta: continue   # smulor
        d, _ = gammal.bana(k, steg=7., sig=1.); form += d
        if h[3] >= 0: hal += 1; continue
        delar += 1
        if ytter is None: ytter = d
    fyll, fyllbredd = fyllning(inne, hojd)
    ut = dict(storlek=[W, H], bbox=bbox, form=form, kontur=ytter, bredd=0.05 * hojd, fyll=fyll, fyllbredd=fyllbredd,
              delar=[{**{k: v for k, v in d.items() if k != 'dx'}, 'fil': f'assets/rekvisita/{d["fil"]}', 'dx': d.get('dx', 0)} for d in s['delar']],
              **{k: s[k] for k in ['ogon', 'ogonvita', 'mun', 'kinder', 'kind_farg', 'riktning', 'hjulklipp', 'propeller'] if s.get(k) is not None})
    f = gammal.REK / s.get('siluett', '-')   # den färdiga kritsiluetten i färg och kritans färg till den
    if f.is_file():
        im = cv2.imread(str(f), cv2.IMREAD_UNCHANGED); px = im[im[..., 3] > 200][:, 2::-1]
        ut.update(siluett=f'assets/rekvisita/{s["siluett"]}', siluettfarg=gammal.hex_(np.median(px, axis=0)))
    else: print(f'{namn}: OBS, saknar kritsiluett, får den mörka reserven')
    json.dump(ut, open(UT / f'{namn}.json', 'w'), ensure_ascii=False)
    print(f'{namn}: {"ny" if namn in nya else "gammal"} bild {W}×{H}, vit kant {kant} px, {delar} del(ar), {hal} hål' + ('  OBS: lösa delar får ingen kontur' if delar > 1 else ''))

if __name__ == '__main__':
    UT.mkdir(exist_ok=True)
    for n in sys.argv[1:] or SAKER: gor(n, SAKER[n])
