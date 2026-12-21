# Rosies textur i akvarell (Sanna 21/12: "try ... dino texture in water color style we tried in test"): samma UV-layout som
# dino-tex-krita.png, bara målningen byts. Receptet ur 101:s akvarellprov (avsnitt/101-var-ar-mamma/utkast-5/farg/dino-akv.py):
# kornet bort (median + oskärpa), mjukare färg, lite mot papperet, svaga lavyrpölar med torkkant, fint papperskorn.
# Prickarna tas bort först (som plattTextur gör, Sanna 20/12: "remove dots from dinos body").
#   python3 akvarell/dino-tex.py   (från scenmappen) → akvarell/dino-tex-akvarell.png
import os
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage
HAR = os.path.dirname(os.path.abspath(__file__))
im = Image.open(os.path.join(HAR, '../../../meshy-prov/da1-dino/fframes/media/dino-tex-krita.png')).convert('RGB')
a = np.asarray(im).astype(float)
lum = a @ [0.3, 0.59, 0.11]
# prickar: små mörka fläckar (mindre än kammens fält) fylls med omgivningens rosa
sl = np.asarray(im.filter(ImageFilter.GaussianBlur(4))).astype(float) @ [0.3, 0.59, 0.11]
kropp = np.median(lum[(lum > 150) & (lum < 200)])
mork = sl < kropp - 18
lab, n = ndimage.label(mork); st = ndimage.sum(mork, lab, range(1, n + 1))
prick = ndimage.binary_dilation(np.isin(lab, 1 + np.flatnonzero(st < 9000)), iterations=6)
rosa = np.median(a[(np.abs(lum - kropp) < 8) & ~prick], axis=0)   # kroppens rosa
utan = np.where(prick[..., None], rosa, a)
im = Image.fromarray(utan.astype(np.uint8)).filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(5))
a = np.asarray(im).astype(float) / 255
l = (a @ [0.3, 0.59, 0.11])[..., None]
a = l + (a - l) * 0.86                                        # mjukare färg
a = a * 0.95 + 0.05 * np.array([0.98, 0.95, 0.9])            # lite mot papperet
rng = np.random.default_rng(7)
def brus(n, N=2048):
    s = rng.random((n, n)); return np.asarray(Image.fromarray((s * 255).astype(np.uint8)).resize((N, N), Image.BICUBIC)).astype(float) / 255
p = 0.6 * brus(10) + 0.4 * brus(24); p = (p - p.mean()) / p.std()
kant = np.exp(-((p - 0.6) / 0.12) ** 2)
POL = 0.03   # torkkanten svag: annars syns den som tunna linjer i ansiktet
a = a * (1 + POL * np.tanh(p))[..., None] * (1 - 0.25 * POL * kant)[..., None]
korn = np.asarray(Image.fromarray((rng.random((2048, 2048)) * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8))).astype(float) / 255
a = a * (1 + 0.035 * (korn - 0.5))[..., None]                 # papperskorn
Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(os.path.join(HAR, 'dino-tex-akvarell.png'))
print('prickar', int(prick.sum()), 'medel', (a.reshape(-1, 3).mean(0) * 255).round())
