"""Putsar media/lager-ormbunkar.png (Sanna 20/12: "polish section with high grass"): lösa kvistar som svävar ovanför raden bort,
lite mer mättnad och kontrast (som gras-2:s rad), mörkare och svalare mot foten. uv run --with pillow --with numpy --with scipy polera-ormbunkar.py"""
import numpy as np
from PIL import Image, ImageEnhance
from scipy import ndimage
p = 'media/lager-ormbunkar.png'
im = Image.open(p).convert('RGBA')
a = np.asarray(im).astype(float)
al = a[..., 3]
lab, n = ndimage.label(al > 40)
storlek = ndimage.sum(np.ones_like(al), lab, range(1, n + 1))
stor = 1 + int(np.argmax(storlek))
# behåll den stora sammanhängande raden och delar som rör den
behall = (lab == stor) | (ndimage.binary_dilation(lab == stor, iterations=2) & (al > 40))
mask = ndimage.binary_dilation(behall, iterations=3)
mask = ndimage.gaussian_filter(mask.astype(float), 1.2)
al = al * np.clip(mask * 1.3, 0, 1)
rgb = Image.fromarray(a[..., :3].astype(np.uint8))
rgb = ImageEnhance.Color(rgb).enhance(1.18)
rgb = ImageEnhance.Contrast(rgb).enhance(1.12)
c = np.asarray(rgb).astype(float)
h = c.shape[0]
y = np.linspace(0, 1, h)[:, None, None]
fot = np.clip((y - 0.55) / 0.45, 0, 1) ** 1.5
c = c * (1 - 0.22 * fot) + np.array([40, 90, 85]) * 0.22 * fot * 0.5
Image.fromarray(np.dstack([np.clip(c, 0, 255), al]).astype(np.uint8), 'RGBA').save(p)
print('öar', n, 'behöll', int(behall.sum()))
