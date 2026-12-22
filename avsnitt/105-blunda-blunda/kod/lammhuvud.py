"""Lammets huvud utan lösa kantändar (Sanna 2026-12-22, 0:48: "jagged white rim by sheep face on head move").
Kanten i lamm-fyra finns bara där huvudet mötte bakgrunden, så ändarna syns när huvudet vrids. Här tonas ändarna ut
(lamm-huvud.png), och en hel kant ligger bakom kroppen (lamm-huvud-kant.png). Originalet i assets/ är orört.
Kör: python3 kod/lammhuvud.py"""
import numpy as np
from pathlib import Path
from PIL import Image
from scipy import ndimage as nd
HAR = Path(__file__).resolve().parents[1]; UT = HAR / 'fframes/media'
ANDAR = [(254, 552), (495, 236)]   # hakan och ullens högra ände (bildens px)
im = np.asarray(Image.open(HAR.parents[1] / 'assets/rekvisita/lamm-fyra/cut/lamm-huvud.png').convert('RGBA')).astype(float)
a = im[..., 3] / 255; vit = (im[..., :3].min(2) > 246) & (a > 0.02)
et, _ = nd.label(vit | (a <= 0.02)); kant = (et == et[0, 0]) & (a > 0.02)   # vitt som hänger ihop med utsidan
karna = nd.binary_opening((a > 0.5) & ~kant, iterations=2)
d = nd.distance_transform_edt(~karna); bredd = np.percentile(d[kant], 97); print('kant', round(float(bredd), 1), 'px')
hel = np.clip(bredd + 0.5 - nd.gaussian_filter(d, 1), 0, 1)
Image.fromarray(np.dstack([np.full(a.shape + (3,), 255.), hel * 255]).round().astype('uint8')).save(UT / 'lamm-huvud-kant.png')
y, x = np.mgrid[:a.shape[0], :a.shape[1]]; ton = np.ones_like(a)
for ex, ey in ANDAR: k = np.clip((np.hypot(x - ex, y - ey) - 22) / 38, 0, 1); ton = np.minimum(ton, k * k * (3 - 2 * k))
nara = np.where(d > 0.5, ton, 1)   # bara kanten tonas, aldrig ullen eller ansiktet
im[..., 3] = 255 * np.minimum(a * nara, np.clip((nd.gaussian_filter(a, 1.2) - 0.5) / 0.35, 0, 1))
Image.fromarray(im.round().astype('uint8')).save(UT / 'lamm-huvud.png')
