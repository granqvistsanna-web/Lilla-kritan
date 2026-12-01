#!/usr/bin/env python3
"""Klipper tunnelkullen i två lager med vit kant runt hela: bak (bortre stenarna och den mörkgröna öppningen, bakom tåget) och
fram (kullen, de närmre stenarna och slutstenen, framför tåget). Källa original/tunnelkulle-vald-2k.jpeg (2752 × 1536).
Höger portal följer en gräns: slutstenens kontur (GRANS) och sedan öppningens vänsterkant; vänster portal räknas i spegelbild."""
import os
import numpy as np, cv2
from PIL import Image
from scipy import ndimage as ndi

HER = os.path.dirname(os.path.abspath(__file__)); KANT = 12
GRANS = [(605, 2508), (630, 2513), (660, 2513), (680, 2509), (700, 2503), (715, 2496), (723, 2482), (733, 2456), (747, 2434)]   # (y, x) slutstenens högerkant
rgb = np.asarray(Image.open(os.path.join(HER, '..', 'original', 'tunnelkulle-vald-2k.jpeg')).convert('RGB')).astype(np.float32)
H, W = rgb.shape[:2]; sat = rgb.max(2) - rgb.min(2)
F = ndi.binary_opening((rgb.min(2) < 222) | (sat > 24), iterations=2)
lab, n = ndi.label(F); F = ndi.binary_fill_holes(lab == 1 + np.argmax(ndi.sum(F, lab, range(1, n + 1))))
F = cv2.GaussianBlur(F.astype(np.float32), (0, 0), 3) > 0.5
# kritkornen längs bottenkanten: vita pixlar får färg ur gräset intill
vit = (sat < 24) & (rgb.min(2) > 200); vit[:1225] = False; vit |= ~F & (np.arange(H)[:, None] > 1225)
j = ndi.distance_transform_edt(vit, return_distances=False, return_indices=True); rgb = np.where(vit[..., None], rgb[j[0], j[1]], rgb)
F[1250:] = False   # den trasiga gräskanten längst ner
karna = ndi.distance_transform_edt(F) > 5
idx = ndi.distance_transform_edt(~karna, return_distances=False, return_indices=True)
farg = rgb.copy(); ki = F & ~karna; farg[ki] = rgb[idx[0][ki], idx[1][ki]]
d, (iy, ix) = ndi.distance_transform_edt(~F, return_indices=True)
ut = np.clip(KANT + .5 - cv2.GaussianBlur(d.astype(np.float32), (0, 0), 3), 0, 1)
ut[1250:] = 0   # ingen vit kant under kullen: den står på gräset
Fa = cv2.GaussianBlur(F.astype(np.float32), (0, 0), .7)[..., None]
alfa = np.maximum(ut, F.astype(np.float32)); col = farg * Fa + 255 * (1 - Fa)


def bakmask(bild):   # höger portal
    r, g, b = cv2.GaussianBlur(bild, (0, 0), 2).transpose(2, 0, 1)
    mork = (g > r + 8) & (g < 135) & (r < 115); mork[:, :2250] = False
    mork = ndi.binary_opening(mork, iterations=4); lab, n = ndi.label(mork)
    mork = lab == 1 + np.argmax(ndi.sum(mork, lab, range(1, n + 1)))
    ys = np.nonzero(mork.any(1))[0]; y0, y1 = ys.min(), ys.max()
    x = np.full(H, W, float)
    x[GRANS[0][0]:y0] = np.interp(np.arange(GRANS[0][0], y0), *zip(*GRANS))
    x[y0:y1 + 1] = ndi.gaussian_filter1d(ndi.median_filter(np.array([np.nonzero(mork[y])[0].min() for y in range(y0, y1 + 1)], float), 7), 2)
    x[y1 + 1:] = x[y1]
    print('öppningen y', y0, '-', y1, 'x', x[y0:y1 + 1].min(), '-', np.nonzero(mork.any(0))[0].max())
    return np.arange(W)[None, :] >= x[:, None]


bak = bakmask(rgb) | bakmask(rgb[:, ::-1])[:, ::-1]
bak = np.where(F, bak, bak[iy, ix])
for namn, m in (('hel', 1), ('bak', ndi.binary_dilation(bak, iterations=6)), ('fram', ~bak)):
    Image.fromarray(np.dstack([col, alfa * m * 255]).clip(0, 255).astype(np.uint8)).save(os.path.join(HER, f'tunnel-{namn}.png'))
yb, xb = np.nonzero(F); print('bb', xb.min(), yb.min(), xb.max(), yb.max())
