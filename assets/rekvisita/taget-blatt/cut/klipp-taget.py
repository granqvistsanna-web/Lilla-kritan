#!/usr/bin/env python3
"""Klipper blåa loket och vagnen i delar (som traktor-gron-v2): vit kant runt hela, sedan bak / fram / hjul ur samma bild.
Bak = insidan och den bakre blå kanten (bakom figuren), fram = allt från karets främre kant och neråt.
Källa: original/lok.jpeg och vagn.jpeg, alla mått i 1024-rutan (K = bildens bredd / 1024). python3 klipp-taget.py"""
import json, os
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi

HER = os.path.dirname(os.path.abspath(__file__))
KANT = 9   # px i 1024-rutan


def klipp(namn, kalla):
    im = Image.open(os.path.join(HER, '..', 'original', kalla)).convert('RGB')
    rgb = np.asarray(im).astype(np.float32); H, W = rgb.shape[:2]; K = W / 1024
    mn, mx = rgb.min(2), rgb.max(2); sat = mx - mn
    F = ndi.binary_opening((mn < 222) | (sat > 24), iterations=2)
    lab, n = ndi.label(F); s = ndi.sum(F, lab, range(1, n + 1))
    F = np.isin(lab, 1 + np.nonzero(s > 0.004 * s.max())[0])
    hal = ndi.binary_fill_holes(F) & ~F; lab, n = ndi.label(hal)
    for i, sz in enumerate(ndi.sum(hal, lab, range(1, n + 1)), 1):
        if sz < 400 * K * K: F |= lab == i
    # en slät kant runt fyllningen: den gryniga kritkanten rundas av
    F = cv2.GaussianBlur(F.astype(np.float32), (0, 0), 1.6 * K) > 0.5
    d_in = ndi.distance_transform_edt(F); karna = d_in > 3 * K
    idx = ndi.distance_transform_edt(~karna, return_distances=False, return_indices=True)
    farg = rgb.copy(); ki = F & ~karna; farg[ki] = rgb[idx[0][ki], idx[1][ki]]
    d_ut, (iy, ix) = ndi.distance_transform_edt(~F, return_indices=True)
    d_s = cv2.GaussianBlur(d_ut.astype(np.float32), (0, 0), 2.2 * K)
    alfa_ut = np.clip(KANT * K + 0.5 - d_s, 0, 1)
    Fa = cv2.GaussianBlur(F.astype(np.float32), (0, 0), 0.7)
    alfa = np.maximum(alfa_ut, F.astype(np.float32))
    col = farg * Fa[..., None] + 255.0 * (1 - Fa[..., None])
    yy, xx = np.mgrid[:H, :W]
    def spara(m, del_):
        Image.fromarray(np.dstack([col, alfa * m * 255]).clip(0, 255).astype(np.uint8)).save(os.path.join(HER, f'{namn}-{del_}.png'))
    # karets kräm: den största krämfärgade biten (randen är mindre)
    kram = F & (rgb[..., 0] > 215) & (rgb[..., 1] > 200) & (rgb[..., 0] - rgb[..., 2] > 14) & (sat < 90)
    kram = ndi.binary_closing(ndi.binary_opening(kram, iterations=1), iterations=round(5 * K))
    lab, n = ndi.label(kram); s = ndi.sum(kram, lab, range(1, n + 1)); kar = ndi.binary_fill_holes(lab == 1 + np.argmax(s))
    ys, xs = np.nonzero(kar); xl, xr = xs.min(), xs.max()
    botten = np.array([np.nonzero(kar[:, x])[0].max() for x in range(xl, xr + 1)]); topp = np.array([np.nonzero(kar[:, x])[0].min() for x in range(xl, xr + 1)])
    botten = ndi.median_filter(botten, round(9 * K)); B = int(np.median(botten))
    # bak: karets kräm och allt ovanför det; till vänster och höger om det bara ovanför karets hörn
    bt = np.interp(np.arange(W), np.arange(xl, xr + 1), botten); tt = np.interp(np.arange(W), np.arange(xl, xr + 1), topp)
    grans = np.where((np.arange(W) >= xl) & (np.arange(W) <= xr), bt, 0)
    bakm = (yy <= grans[None, :]) if namn == 'lok' else ((yy <= grans[None, :]) | ((yy < B) & ((xx < xl) | (xx > xr))))
    if namn == 'lok':   # bakkanten till vänster om karet; pannan och skorstenen till höger hör till fram
        bakm |= (xx < xl) & (yy < botten[0])
        bakm &= xx < xr + 1
    bakm |= ndi.binary_dilation(kar, iterations=round(3 * K)) & (yy <= B + 8 * K)   # inga krämflisor kvar på framdelen
    etikett = bakm[iy, ix]        # kantpixlar får samma del som närmaste fyllning
    etikett = np.where(F, bakm, etikett)
    spara(np.ones((H, W)), 'hel'); spara(ndi.binary_dilation(etikett, iterations=6).astype(np.float32), 'bak'); spara((~etikett).astype(np.float32), 'fram')
    # hjulen: cirklar ur de mörka däcken
    mork = F & (mx < 135) & (sat < 45) & (yy > 620 * K)
    mork = ndi.binary_opening(ndi.binary_fill_holes(ndi.binary_closing(mork, iterations=3)), iterations=round(8 * K))
    lab, n = ndi.label(mork); s = ndi.sum(mork, lab, range(1, n + 1)); hjul = []
    for l in range(1, n + 1):
        if s[l - 1] < 0.4 * s.max(): continue
        c = max(cv2.findContours((lab == l).astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=len)[:, 0].astype(float)
        A = np.c_[2 * c, np.ones(len(c))]; cx, cy, q = np.linalg.lstsq(A, (c ** 2).sum(1), rcond=None)[0]
        hjul.append([cx, cy, float(np.sqrt(q + cx * cx + cy * cy)) - 1.5 * K])   # innanför däckets kant: ingen blå eller vit rand snurrar med
    hjul.sort()
    for i, (cx, cy, r) in enumerate(hjul): spara(np.clip(r + .5 - np.hypot(xx - cx, yy - cy), 0, 1), f'hjul-{i}')
    yb, xb = np.nonzero(F)
    r1 = lambda v: round(float(v) / K, 1)
    return dict(K=K, bb=[r1(v) for v in (xb.min(), yb.min(), xb.max(), yb.max())], kar=dict(xl=r1(xl), xr=r1(xr), kant=r1(B)),
                hjul=[[r1(v) for v in h] for h in hjul])


rigg = {n: klipp(n, k) for n, k in (('lok', 'lok-2k.jpeg'), ('vagn', 'vagn-2k.jpeg'))}
assert len(rigg['lok']['hjul']) == 3 and len(rigg['vagn']['hjul']) == 2, rigg
json.dump(rigg, open(os.path.join(HER, '..', 'taget-blatt-rigg.json'), 'w'), indent=1)
print(json.dumps(rigg))
