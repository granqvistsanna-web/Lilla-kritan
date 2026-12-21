# Nya stenformer (Sanna 21/12: "Ja, nya stenformer"): grå stenar med riktig stenform ur Flow (Nano Banana 2.1, 0 krediter), en bild per stil:
# <mapp>/stenar-gra-flow.jpg i flow/, akvarell/ och kritig/ (scene-14..16 i Flow-projektet da2-stenar-till-frukten).
# Friläggs som kritig/stenar.py (alfa ur avståndet till vitt), en sten per fil: stenN-gra.png (vänster till höger = låg, mellan, hög),
# kritans kontur (verktyg/kontur.py --krymp 14 --mitt), måtten under "stenar" i <mapp>/matt.json (index.html sträcker korten till stegens höjd,
# alla 1,15 m breda; ovankanten är där Rosie står, så stenarna har platt topp). Ersätter gra-stenar.py (omfärgade trappsteg).
#   python3 nya-stenar.py flow akvarell kritig
import json, os, subprocess, sys
import numpy as np
from PIL import Image
from scipy import ndimage
HAR = os.path.dirname(os.path.abspath(__file__))
KONTUR = os.path.join(HAR, '../../../verktyg/kontur.py')

def klipp(rgb, t0=0.05, t1=0.14):
    c = rgb.astype(float) / 255.
    a = np.clip((np.sqrt(((1 - c) ** 2).sum(-1)) - t0) / (t1 - t0), 0, 1)
    fast = ndimage.binary_opening(a > 0.5, iterations=2)
    lab, n = ndimage.label(fast); st = ndimage.sum(fast, lab, range(1, n + 1))
    fast = ndimage.binary_fill_holes(np.isin(lab, 1 + np.flatnonzero(st > 4000)))
    nara = ndimage.binary_dilation(fast, iterations=3); inne = ndimage.binary_erosion(fast, iterations=4)
    a = np.where(inne, 1., np.where(nara, a, 0.))
    w = ndimage.uniform_filter(fast.astype(float), 9) + 1e-6
    med = np.dstack([ndimage.uniform_filter(c[..., k] * fast, 9) for k in range(3)]) / w[..., None]
    ljus = fast & (c.mean(-1) > med.mean(-1) + np.where(inne, 0.08, 0.03))   # papperets vita prickar i ytan dras mot omgivningen
    c = np.where(ljus[..., None], c * 0.4 + med * 0.6, c)
    a = ndimage.gaussian_filter(a, 0.6)
    f = np.where(a[..., None] > 0.02, np.clip((c - (1 - a[..., None])) / np.maximum(a[..., None], 0.02), 0, 1), c)
    return np.dstack([f, a]), fast

def sprickor(bit, n=4):   # stenens egna mörka linjer inuti (sprickor, kanterna mellan ytorna) som kritans detaljstreck, de n längsta
    al = bit[..., 3] > 0.9; L = bit[..., :3].mean(-1); inne = ndimage.binary_erosion(al, iterations=16)
    mork = inne & (L < np.median(L[al]) - 0.16); mork = ndimage.binary_closing(mork, iterations=2)
    lab, m = ndimage.label(mork); ut = []
    for j in range(1, m + 1):
        ys, xs = np.nonzero(lab == j)
        if len(xs) < 60: continue
        P_ = np.c_[xs, ys].astype(float); c0 = P_.mean(0); _, _, V = np.linalg.svd(P_ - c0, full_matrices=False); ax = V[0]
        u = (P_ - c0) @ ax; langd = u.max() - u.min()
        if langd < 40: continue
        steg = np.linspace(u.min(), u.max(), max(4, int(langd / 18)) + 1); pts = []
        for b0, b1 in zip(steg[:-1], steg[1:]):
            v = (u >= b0) & (u <= b1)
            if v.any(): pts.append(P_[v].mean(0))
        if len(pts) >= 3: ut.append((langd, 'M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in pts)))
    return [d for _, d in sorted(ut, reverse=True)[:n]]

for mapp in sys.argv[1:]:
    P = lambda f: os.path.join(HAR, mapp, f)
    src = Image.open(P('stenar-gra-flow.jpg')).convert('RGB')
    if src.width < 2000: src = src.resize((src.width * 2, src.height * 2), Image.LANCZOS)   # Flows bild är 1376 bred; som de förra stenarna (ca 770 px per sten), så --krymp 14 stämmer
    rgba, mask = klipp(np.asarray(src))
    lab, n = ndimage.label(mask)
    delar = sorted(ndimage.find_objects(lab), key=lambda s: (s[0].stop - s[0].start) * (s[1].stop - s[1].start), reverse=True)[:3]
    delar = sorted(delar, key=lambda s: s[1].start)
    M = json.load(open(P('matt.json'))); M['stenar'] = []
    for i, s in enumerate(delar, 1):
        y0, y1, x0, x1 = max(0, s[0].start - 6), s[0].stop + 6, max(0, s[1].start - 6), s[1].stop + 6
        bit = rgba[y0:y1, x0:x1].copy(); bit[..., 3] *= ndimage.binary_dilation(lab[y0:y1, x0:x1] == lab[s][lab[s] > 0][0], iterations=4)
        namn = f'sten{i}-gra.png'; Image.fromarray((np.clip(bit, 0, 1) * 255).astype(np.uint8)).save(P(namn))
        M['stenar'].append({'fil': namn, 'w': bit.shape[1], 'h': bit.shape[0]})
        k = P(f'sten{i}-kontur.json')
        subprocess.run(['python3', KONTUR, P(namn), k, '--krymp', '14', '--mitt'], check=True, capture_output=True)
        K = json.load(open(k)); K['detaljer'] = sprickor(bit); json.dump(K, open(k, 'w'))
        print(mapp, namn, bit.shape[1], bit.shape[0])
    json.dump(M, open(P('matt.json'), 'w'), indent=1, ensure_ascii=False)
