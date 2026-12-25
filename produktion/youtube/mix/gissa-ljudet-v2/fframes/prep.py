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
# den här filmens ansikten (Sanna 2026-12-25), ovanpå siluett.json
for k, v in json.load(open(HAR / 'ansikten.json')).items(): SAKER[k] = {**SAKER[k], **v}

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

def fyllning(mask, hojd, lutning=np.radians(-38)):
    """kritans fyllning bara inne i formen (Sanna 2026-12-22: "the crayon should draw in shape"): del för del i korta drag åt
    samma håll som kritstrecken, runt hålen. Nytt M = kritan lyfts och flyttas. (väg, dragets bredd)"""
    c, s = np.cos(lutning), np.sin(lutning); H, W = mask.shape
    inne = lambda p: mask[np.clip(np.round(p[:, 1]).astype(int), 0, H - 1), np.clip(np.round(p[:, 0]).astype(int), 0, W - 1)] > 0
    xy = lambda u, v: np.array([u * c - v * s, u * s + v * c])
    linje = lambda a, b: a + (b - a) * np.linspace(0, 1, max(2, int(np.hypot(*(b - a)) / 4)))[:, None]
    bredd = max(60., hojd / 11); celler = []
    n, lab = cv2.connectedComponents(mask.astype(np.uint8))
    for k in range(1, n):
        ys, xs = np.nonzero(lab == k)
        if len(ys) < 400: continue
        u, v = xs * c + ys * s, -xs * s + ys * c; g = np.linspace(v.min(), v.max(), max(1, round(np.ptp(v) / bredd)) + 1); oppna = []
        for v0 in (g[:-1] + g[1:]) / 2:
            t = np.arange(u.min(), u.max(), 2.); q = np.array([xy(x, v0) for x in t]).reshape(-1, 2)
            i = np.clip(np.round(q).astype(int), 0, [W - 1, H - 1]); m = np.r_[0, lab[i[:, 1], i[:, 0]] == k, 0]
            d = np.diff(m.astype(int)); runs = [(t[a], t[b - 1]) for a, b in zip(np.flatnonzero(d == 1), np.flatnonzero(d == -1)) if t[b - 1] - t[a] > 12]
            nasta = []
            for r in runs:
                over = [e for e in oppna if min(e[0][1], r[1]) > max(e[0][0], r[0])]
                ensam = len(over) == 1 and sum(min(over[0][0][1], x[1]) > max(over[0][0][0], x[0]) for x in runs) == 1
                cell = over[0][1] if ensam else []
                if not ensam: celler.append(cell)
                inn = min(.45 * bredd, .3 * (r[1] - r[0])); cell.append((xy(r[0] + inn, v0), xy(r[1] - inn, v0))); nasta.append((r, cell))
            oppna = nasta
    # närmaste cell härnäst, från det håll som är närmast
    def vag(cell, bak, hoger): return [p for i, r in enumerate(cell[::-1] if bak else cell) for p in (r[::-1] if (i + hoger) % 2 else r)]
    def ordna(forst):
        """(sammanlagd hoppsträcka, dragen) när cellen `forst` = (i, bakifrån, från höger) fylls först, sedan alltid den närmaste"""
        kvar, slag, slut, hopp = list(celler), [], None, 0.
        while kvar:
            if slut is None: d, i, b, h = (0., *forst)
            else: d, i, b, h = min((np.hypot(*(vag(e, b, h)[0] - slut)), i, b, h) for i, e in enumerate(kvar) for b in (0, 1) for h in (0, 1))
            p = vag(kvar.pop(i), b, h); rad = [p[0]]; hopp += d
            if slag and d < 2.5 * bredd and inne(linje(slut, p[0])).all(): rad = slag.pop() + rad   # nära nog att rita vidare
            for q in p[1:]:
                if inne(linje(rad[-1], q)).mean() > .97: rad.append(q)
                else: slag.append(rad); rad = [q]
            slag.append(rad); slut = p[-1]
        return hopp, slag
    _, slag = min((ordna((i, b, h)) for i in range(len(celler)) for b in (0, 1) for h in (0, 1)), key=lambda x: x[0])
    ut = []
    for rad in slag:
        q = np.vstack([linje(a, b) for a, b in zip(rad, rad[1:])]) if len(rad) > 1 else np.array([rad[0], rad[0] + .1])
        m = min(7, len(q) // 6)   # runda vändningar
        if m > 1:
            k = np.hanning(2 * m + 3)[1:-1]; k /= k.sum(); r = np.c_[[np.convolve(np.pad(q[:, i], m, mode='edge'), k, 'valid') for i in range(2)]].T
            if inne(r).mean() >= inne(q).mean() - .01: q = r
        ut.append(q)
    print(f'   fyllning: {len(ut)} drag, {100 * np.mean(inne(np.vstack(ut))):.1f} % av vägen inne i formen, {sum(np.hypot(*np.diff(q, axis=0).T).sum() for q in ut):.0f} px')
    return ''.join('M' + ' L'.join(f'{x:.0f} {y:.0f}' for x, y in q[::2]) + ' ' for q in ut).strip(), 1.6 * bredd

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
              **{k: s[k] for k in ['ogon', 'ogonvita', 'mun', 'nasa', 'nas_farg', 'kinder', 'kind_farg', 'riktning', 'hjulklipp', 'propeller'] if s.get(k) is not None})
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
