#!/usr/bin/env python3
"""Filten över den sovande älgen i N, ur Flow-bilden av scenen (assets/rekvisita/tacket/original/tacket-over-algen.jpeg). Underlaget är bildrutan ur filmen
(960 × 540, beskuren 620 × 420 från 210, 70, tre gånger större), så filten passas in i världens mått. Det mössan täcker fylls i: i filmen ligger mössans
spets ovanpå. Skriver n/media/tacke-over.png och rutan till film.rs (OVER).

  uv run --with pillow --with numpy --with scipy --with opencv-python-headless n/filt.py [prov.jpg]
"""
import sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image
from scipy import ndimage
N = Path(__file__).resolve().parent; O = N.parents[4] / "assets/rekvisita/tacket/original"; KAM = (1930., 500., .98); K = 1.5
b = cv2.imread(str(O / "tacket-over-algen.jpeg")); u = cv2.imread(str(O / "tacket-over-algen-underlag.png"))
sift = cv2.SIFT_create(6000); ka, da = sift.detectAndCompute(b, None); ku, du = sift.detectAndCompute(u, None)
par = [m for m, q in cv2.BFMatcher().knnMatch(da, du, k=2) if m.distance < .7 * q.distance]
T, inl = cv2.estimateAffine2D(np.float32([ka[m.queryIdx].pt for m in par]), np.float32([ku[m.trainIdx].pt for m in par]), ransacReprojThreshold=4)
print("träffar", int(inl.sum()), "av", len(par), T.round(3).tolist())
# underlaget → bildrutan i 1920 → världen
a = 2 / 3 / KAM[2]; V = np.array([[a, 0, (420 - 960) / KAM[2] + KAM[0]], [0, a, (140 - 540) / KAM[2] + KAM[1]]]); W = V @ np.vstack([T, [0, 0, 1]])
g = cv2.cvtColor(cv2.bilateralFilter(b, 9, 30, 5), cv2.COLOR_BGR2RGB).astype(np.float32); R, G, B = g[..., 0], g[..., 1], g[..., 2]; hel = cv2.cvtColor(b, cv2.COLOR_BGR2RGB).astype(np.float32)
H, Wi = R.shape; yy, xx = np.mgrid[:H, :Wi]
rod = (R > 185) & (R - G > 62) & (R - B > 70) & (xx > .38 * Wi)
def storst(m): l, k = ndimage.label(m); return l == 1 + np.argmax(ndimage.sum(m, l, range(1, k + 1)))
stor = storst(ndimage.binary_opening(rod, iterations=5)); flik = ndimage.binary_opening(rod & ~stor, iterations=3) & (yy < .3 * H) & (xx > .6 * Wi) & (xx < .72 * Wi)      # biten ovanför mössans spets
m = ndimage.binary_closing(np.pad(stor, 60), iterations=8)[60:-60, 60:-60] | flik
k = cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (181, 181)); stang = cv2.morphologyEx(np.pad(m, 200).astype(np.uint8), cv2.MORPH_CLOSE, k)[200:-200, 200:-200] > 0
m |= stang & (yy < .43 * H) & (xx > .585 * Wi) & ~((R - G > 25) & (R < 170) & (xx < .64 * Wi)); m = ndimage.binary_fill_holes(m)
m = storst(cv2.morphologyEx(m.astype(np.uint8), cv2.MORPH_OPEN, cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (61, 61))) > 0); m = cv2.GaussianBlur(m.astype(np.float32), (0, 0), 3) > .5
akta = ndimage.binary_erosion(stor | flik, iterations=4) & ndimage.binary_erosion(m, iterations=20) & ~ndimage.binary_dilation(m & ~(stor | flik), iterations=22); _, (iy, ix) = ndimage.distance_transform_edt(~akta, return_indices=True); rgb = hel[iy, ix]
fyllt = ndimage.binary_opening(m & ~akta, iterations=7); fyllt = ndimage.binary_dilation(fyllt, iterations=9)[..., None]; rgb = np.where(fyllt, cv2.GaussianBlur(rgb, (0, 0), 9), rgb)
rgb = np.clip(rgb * np.array([1.07, 1.19, 1.13]), 0, 255)      # underlaget var redan kvällsdämpat, filmen dämpar en gång till
algen = ndimage.binary_dilation(storst(ndimage.binary_opening((R - B > 35) & (R < 175) & (xx < .62 * Wi) & (xx > .33 * Wi) & (yy < .7 * H), iterations=5)), iterations=14)      # mot älgen ingen vit kant
w, h = 900, 800; X0, Y0 = 1750., 200.; S = np.array([[K, 0, -X0 * K], [0, K, -Y0 * K]]) @ np.vstack([W, [0, 0, 1]]); ut = (int(w * K), int(h * K))
v = lambda q: cv2.warpAffine(q.astype(np.float32), S, ut, flags=cv2.INTER_AREA)
al = np.clip(v(cv2.GaussianBlur(m.astype(np.float32), (0, 0), 1.2)), 0, 1); rgb = v(rgb); fri = 1 - np.clip(v(algen), 0, 1); fri[int(50 * K):int(435 * K), :int(385 * K)] = 0
inne = ndimage.distance_transform_edt(al >= .5); linje = cv2.GaussianBlur(np.clip(3.6 * K + .5 - inne, 0, 1).astype(np.float32), (0, 0), 1)[..., None]; rgb = rgb * (1 - linje * np.array([.1, .3, .28]))      # kantlinjen, jämn hela vägen
d = ndimage.distance_transform_edt(al < .5); kant = cv2.GaussianBlur((np.clip(5.5 * K + .5 - d, 0, 1) * fri).astype(np.float32), (0, 0), .8)
A = al + (1 - al) * kant; f = (rgb * al[..., None] + 255 * ((1 - al) * kant)[..., None]) / np.maximum(A, 1e-4)[..., None]
im = Image.fromarray(np.dstack([f, 255 * A]).round().clip(0, 255).astype(np.uint8)); bb = im.getbbox(); im.crop(bb).save(N / "media/tacke-over.png")
print("OVER", [round(X0 + bb[0] / K, 1), round(Y0 + bb[1] / K, 1), round((bb[2] - bb[0]) / K, 1), round((bb[3] - bb[1]) / K, 1)], "bild", im.crop(bb).size)
if len(sys.argv) > 1: q = Image.new("RGBA", im.size, (120, 170, 200, 255)); q.alpha_composite(im); q.convert("RGB").save(sys.argv[1])
