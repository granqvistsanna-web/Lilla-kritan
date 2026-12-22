#!/usr/bin/env python3
"""Mäter instrumenten till data/<sak>.json med v2:s prep.py (../../gissa-ljudet-v2/fframes/).   python3 prep.py [trumma piano …]"""
import importlib.util, json, sys
from pathlib import Path
import cv2
import numpy as np
HAR = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('v2', HAR.parents[1] / 'gissa-ljudet-v2/fframes/prep.py'); v2 = importlib.util.module_from_spec(sp); sp.loader.exec_module(v2)
v2.UT = HAR / 'data'; v2.UT.mkdir(exist_ok=True)
v2.nya = json.load(open(HAR.parents[4] / 'assets/rekvisita/gissa-ljudet-musikinstrument/siluett.json'))

def alla_konturer(form):
    """kritan ritar också de lösa delarnas kontur (pinnar, stråke, den andra maracasen) och större hål (triangelns), inte bara den största delen"""
    ut = []
    for d in filter(None, form.split('M')):
        t = np.array([float(x) for x in d.replace('L', ' ').replace('C', ' ').replace('Z', ' ').replace(',', ' ').split()]).reshape(-1, 2)
        x, y = t.T; ut.append((np.dot(x, np.roll(y, -1)) - np.dot(y, np.roll(x, -1)), 'M' + d))
    return ''.join(d for a, d in ut if a * ut[0][0] > 0 or abs(a) > .008 * abs(ut[0][0]))   # hålen går åt andra hållet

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
v2.fyllning = fyllning

for n in sys.argv[1:] or v2.nya:
    v2.gor(n, v2.nya[n]); f = v2.UT / f'{n}.json'; J = json.load(open(f))
    J['kontur'] = alla_konturer(J['form']); json.dump(J, open(f, 'w'), ensure_ascii=False)
