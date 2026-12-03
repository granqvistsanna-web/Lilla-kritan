#!/usr/bin/env python3
"""Släta kanter på tulpanen och bollen (Sanna 2026-12-01, 1:57 "a bit jagged cuts"): tulpan-slat.png och boll-slat.png, samma ruta som originalen. Kör före gor-marken.py"""
import os, numpy as np
from PIL import Image
from scipy import ndimage as ndi
H = os.path.dirname(os.path.abspath(__file__)); A = H + '/../../../../assets/rekvisita/'
las = lambda n: np.asarray(Image.open(f'{A}{n}/cut/{n}.png').convert('RGBA')).astype(float)
def kant(rgb, fyll, rim):      # fyll = färgytan (bool), slät kontur och jämn vit kant, räknad i 2x
    f = np.asarray(Image.fromarray((fyll * 255).astype(np.uint8)).resize((2048, 2048), Image.BICUBIC)) / 255.
    f = ndi.gaussian_filter(f, 5) > .5; ut = ndi.distance_transform_edt(~f); inn = ndi.distance_transform_edt(f)
    F = np.clip((inn - ut + 1) / 2.5 + .3, 0, 1); a = np.clip((rim * 2 + 1 - ndi.gaussian_filter(ut, 3)) / 2, 0, 1); a = np.maximum(a, f)
    ner = lambda m: np.asarray(Image.fromarray((m * 255).astype(np.uint8)).resize((1024, 1024), Image.LANCZOS)) / 255.
    F, a = ner(F)[..., None], ner(a)
    ok = ndi.binary_erosion(fyll, iterations=3); i = ndi.distance_transform_edt(~ok, return_distances=False, return_indices=True); nara = rgb[i[0], i[1]]
    ny = np.where(ok[..., None], rgb, nara)
    return Image.fromarray(np.dstack([ny * F + 255 * (1 - F), a * 255]).clip(0, 255).astype(np.uint8))
t = las('tulpan-lila'); c = t[..., :3]; m = (t[..., 3] > 128) & ~((c.min(2) > 205) & (c.max(2) - c.min(2) < 40))
m = ndi.binary_fill_holes(ndi.binary_opening(m, iterations=2)); kant(c, m, 11).save(H + '/tulpan-slat.png')
# bollen: konsten har en vit ring innanför en ojämn lila kant. Allt innanför ringen blir bollen, förstorat till samma storlek.
b = las('boll-lila'); c = b[..., :3]; y, x = np.mgrid[:1024, :1024]; R0, R1, CX, CY = 296, 334, 512, 512
inre = Image.fromarray(c.astype(np.uint8)).transform((1024, 1024), Image.AFFINE, (R0 / R1, 0, CX - 512 * R0 / R1, 0, R0 / R1, CY - 512 * R0 / R1), Image.BICUBIC)
c = np.asarray(inre).astype(float)
# bara lila nyanser på bollen (Sanna 2026-12-01): de gula ränderna blir ljuslila, kornet och kritstrecken ligger kvar
w = np.clip(((c[..., 0] + c[..., 1]) / 2 - c[..., 2] + 70) / 180, 0, 1)[..., None]; lum = c @ np.array([.3, .59, .11]); ref = np.median(lum[w[..., 0] > .95])
p = np.median(c[(w[..., 0] < .02) & (np.hypot(x - 512, y - 512) < 280)], axis=0); bas = c + (p - c) * np.clip(w * 4, 0, 1)
c = bas * (1 - w) + np.array([217, 190, 244]) * np.clip(lum / ref, .93, 1.08)[..., None] * w; r = np.hypot(x - 512, y - 512); k = np.clip((r - 322) / 8, 0, 1)[..., None] * .55
kant(c * (1 - k) + np.array([112, 58, 168]) * k, r < R1, 13).save(H + '/boll-slat.png')
