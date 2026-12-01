#!/usr/bin/env python3
"""Loket med hytt (Sanna 2026-12-01: ett vanligare tåg, lättare att gissa). Källa: original/lok-tak-4.jpeg, samma lok med tak, stolpar och kupol, pixellikt med lok-2k.
Taket höjs LYFT px så att räven får plats, sedan klipps hel / bak / fram som i klipp-taget.py (mått i 1024-rutan). Hjulen är lokets gamla (lok-hjul-*)."""
import os
import numpy as np
from PIL import Image
from scipy import ndimage as ndi
HER = os.path.dirname(os.path.abspath(__file__)); KANT, LYFT = 9, 44
im = Image.open(os.path.join(HER, '..', 'original', 'lok-tak-4.jpeg')).convert('RGB').resize((2048, 2048), Image.LANCZOS)
a = np.asarray(im).astype(np.float32); H, W = a.shape[:2]; K = W / 1024; p = lambda v: round(v * K)
# 1. höj taket: allt ovanför 275 (x < 660) flyttas upp, stolparna (x < 612) töjs mellan 272 och 340
b = a.copy(); x2 = p(660); D = p(LYFT); ren = np.array([253, 253, 253.])
b[p(120) - D:p(288), :x2] = ren
b[p(120) - D:p(275) - D, :x2] = a[p(120):p(275), :x2]
b[p(288):p(294), p(612):x2] = ren
ut = np.arange(p(272) - D, p(340)); inn = np.interp(ut, [p(272) - D, p(340)], [p(272), p(340)]).round().astype(int)
b[ut, :p(612)] = a[inn, :p(612)]
rgb = b; mn, mx = rgb.min(2), rgb.max(2); sat = mx - mn; yy, xx = np.mgrid[:H, :W]
F = (mn < 222) | (sat > 24)
F &= ~((sat < 30) & (mn > 130) & (xx < p(672)) & (yy < p(400)))         # klistermärkets grå kantlinjer i och runt hytten
F = ndi.binary_opening(F, iterations=2)
lab, n = ndi.label(F); s = ndi.sum(F, lab, range(1, n + 1)); F = np.isin(lab, 1 + np.nonzero(s > 0.004 * s.max())[0])
hal = ndi.binary_fill_holes(F) & ~F; lab, n = ndi.label(hal)
for i, sz in enumerate(ndi.sum(hal, lab, range(1, n + 1)), 1):
    if sz < 400 * K * K: F |= lab == i
F = ndi.gaussian_filter(F.astype(np.float32), 1.6 * K) > 0.5
d_in = ndi.distance_transform_edt(F); karna = d_in > 3 * K
idx = ndi.distance_transform_edt(~karna, return_distances=False, return_indices=True)
farg = rgb.copy(); ki = F & ~karna; farg[ki] = rgb[idx[0][ki], idx[1][ki]]
d_ut, (iy, ix) = ndi.distance_transform_edt(~F, return_indices=True)
alfa = np.maximum(np.clip(KANT * K + 0.5 - ndi.gaussian_filter(d_ut.astype(np.float32), 2.2 * K), 0, 1), F)
Fa = ndi.gaussian_filter(F.astype(np.float32), 0.7)[..., None]; col = farg * Fa + 255 * (1 - Fa)
def spara(m, del_): Image.fromarray(np.dstack([col, alfa * m * 255]).clip(0, 255).astype(np.uint8)).save(os.path.join(HER, f'lok-tak-{del_}.png'))
# taket lika blått som loket på ritpapperet
t = (yy < p(228)) & (xx < p(662)); col[t & F] = np.clip(col[t & F] * [1.06, 1.17, 1.22], 0, 255)
# 2. bak = karets kräm + allt bakom (bakkanten, bakre stolpen); fram = resten, också taket och de främre stolparna
gb = np.asarray(Image.open(os.path.join(HER, 'lok-bak.png')).resize((W, H)))[..., 3] > 128
bakm = gb & (xx < p(569.5)) | ((yy > p(214)) & (yy < p(400)) & (xx > p(216)) & (xx < p(262)))
bakm &= ~((yy < p(449)) & (xx < p(180)))
et = np.where(F, bakm, bakm[iy, ix])
tak = (yy < p(228)) | ((xx < p(188)) & (yy < p(449))); et &= ~tak
spara(np.ones((H, W)), 'hel'); spara(ndi.binary_dilation(et, iterations=6).astype(np.float32), 'bak'); spara((~et).astype(np.float32), 'fram')
