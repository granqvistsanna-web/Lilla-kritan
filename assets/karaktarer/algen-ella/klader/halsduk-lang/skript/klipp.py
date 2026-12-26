#!/usr/bin/env python3
"""Den långa halsduken ur Flow-bilden av älgen i halsduk (ABC väska D). Bilden är riggens ruta (1024). Två delar:
  cut/halsduk.png   slingan runt halsen (vänster halva speglad, så att den är hel bakom den fria änden, och fylld upp under mulen), ritas under ansiktet
  cut/ande-NN.png   den fria änden i N tvärgående skivor uppifrån och ner, som läggs längs en kurva i koden så att den fladdrar
Allt i dubbel upplösning; rutorna och måtten i cut/halsduk.json (riggpx).

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/halsduk-lang/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
HAR = Path(__file__).resolve().parents[1]; ELLA = HAR.parents[1]; N = 2048; KANT = 14
a = np.asarray(Image.open(HAR / "original/algen-halsduk-lang-2.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]; yy, xx = np.mgrid[:N, :N]
gul = (r > 170) & (g > 112) & (b < 118) & (r - b > 85); teal = (g - r > 30) & (g > 90); duk = (gul | teal) & (yy > 720) & (yy < 1830)
duk = ndimage.binary_closing(ndimage.binary_opening(duk, iterations=2), iterations=6); lab, n = ndimage.label(duk); duk = ndimage.binary_fill_holes(lab == 1 + np.argmax(ndimage.sum(duk, lab, range(1, n + 1))))
# den fria änden: handritad gräns mot slingan, i px av beskärningen (180, 380), skala 1024 / 700
P = [(626, 168), (666, 118), (740, 90), (780, 98), (800, 128), (813, 172), (831, 262), (848, 400), (850, 560), (862, 690), (880, 715), (872, 735), (740, 775), (706, 760), (700, 700), (680, 600), (682, 440), (694, 310), (690, 235), (664, 184), (640, 172)]
pol = Image.new("L", (N, N)); ImageDraw.Draw(pol).polygon([(2 * (x * 700 / 1024 + 180), 2 * (y * 700 / 1024 + 380)) for x, y in P], fill=255); ande = duk & (np.asarray(pol) > 0)
lab, n = ndimage.label(ande); ande = lab == 1 + np.argmax(ndimage.sum(ande, lab, range(1, n + 1)))
def ut(m, bild, kant, mjuk=False):
    inre = ndimage.binary_erosion(m, iterations=2); i = ndimage.distance_transform_edt(~inre, return_distances=False, return_indices=True); f = np.where(inre[..., None], bild, bild[i[0], i[1]])
    k = ndimage.gaussian_filter(m.astype(float), 1.2)[..., None]; al = np.maximum(np.clip(KANT * np.clip((yy - 1000) / 160, 0, 1) ** .7 + .5 - ndimage.distance_transform_edt(~m), 0, 1) * kant if mjuk else np.clip(KANT + .5 - ndimage.distance_transform_edt(~m), 0, 1) * kant, k[..., 0])
    return np.dstack([f * k + 255 * (1 - k), 255 * al])
# slingan: vänster halva, upp till den övre kanten också bakom mulen (en mjuk kurva genom de synliga kantpunkterna och mitten), sedan speglad kring x = 511
MX = 1022; sl = duk & (xx < MX + 2); topp = np.full(MX + 2, np.nan)
for x in range(300, 760):
    q = np.nonzero(sl[:, x])[0]
    if len(q): topp[x] = q.min()
bild = a.copy(); X0 = 806; Y0_ = np.nanmedian(topp[X0 - 60:X0 - 40]) + 14
for x in range(X0, MX + 2):
    u = (x - X0) / (MX - X0); y1 = int(Y0_ + 34 * (1 - (1 - u) ** 2)); q = np.nonzero(sl[:, x])[0]; y2 = q[q > y1 + 20].min() + 16 if (q > y1 + 20).any() else y1 + 60
    sl[:y1, x] = False; bild[y1:y2, x] = a[y2 + 4:y2 + 5, x]; bild[y1:y1 + 11, x] = (204, 148, 40); sl[y1:y2 + 20, x] = True
for x in range(MX - 50, MX + 2):      # randen i mitten lika bred som de andra
    q = np.nonzero(sl[:, x])[0]; bild[q.min() + 12:q.max() - 14, x] = bild[q.min() + 12:q.max() - 14, MX - 9]
sl = ndimage.gaussian_filter(ndimage.binary_fill_holes(sl).astype(float), 3) > .5; sl[:, MX - 6:MX + 2] = sl[:, MX - 7:MX - 6]
b0 = np.arange(N); sp = np.clip(2 * MX - b0, 0, N - 1); hel = np.where(xx > MX, sl[:, sp], sl); bh = np.where((xx > MX)[..., None], bild[:, sp], bild)
figur = np.any([np.asarray(Image.open(ELLA / f"premium/cut-krita/{n}.png").convert("RGBA").resize((N, N)))[..., 3] > 128 for n in ("ella-body-tom",)], 0)
S = ut(hel, bh, ~ndimage.binary_dilation(ndimage.binary_erosion(figur, iterations=8), iterations=2)); A = ut(ande, a, np.clip((yy - 1000) / 14, 0, 1), True)      # kanten börjar under vecket
def rutan(al): ys, xs = np.nonzero(al > 2); return [int(xs.min()) // 2 * 2, int(ys.min()) // 2 * 2, int(xs.max()) // 2 * 2 + 2, int(ys.max()) // 2 * 2 + 2]
im = lambda q, box: Image.fromarray(q.round().clip(0, 255).astype("uint8")).crop(tuple(box))
box = rutan(S[..., 3]); im(S, box).save(HAR / "cut/halsduk.png")
# skivorna: från veckets underkant (Y0) och neråt, var 34:e px med överlapp. Vecket ovanför är skiva 0
ys, xs = np.nonzero(ande); Y0, NED, ST, OV = 1010, int(ys.max()) + KANT + 4, 34, 12; X = [int(xs.min()) - 24, int(xs.max()) + 26]; mitt = float((np.nonzero(ande[Y0 + 60])[0][[0, -1]]).mean()); skivor = [[X[0], int(ys.min()) - 20, X[1], Y0 + OV]]
y = Y0
while y < NED: skivor.append([X[0], y - OV, X[1], min(NED, y + ST + OV)]); y += ST
for f in HAR.glob("cut/ande-*.png"): f.unlink()
for i, q in enumerate(skivor): im(A, q).save(HAR / f"cut/ande-{i:02d}.png")
hela = Image.fromarray(np.dstack([S]).round().clip(0, 255).astype("uint8")); hela.alpha_composite(Image.fromarray(A.round().clip(0, 255).astype("uint8"))); hb = rutan(np.asarray(hela)[..., 3]); hela.crop(tuple(hb)).save(HAR / "cut/halsduk-hel.png")
rr = lambda q: [q[0] / 2, q[1] / 2, (q[2] - q[0]) / 2, (q[3] - q[1]) / 2]
j = {"flow": "original/algen-halsduk-lang-2.jpeg", "rigg_ruta": rr(box), "rot": [mitt / 2, Y0 / 2], "steg": ST / 2, "over": OV / 2, "skivor": [rr(q) for q in skivor]}
json.dump(j, open(HAR / "cut/halsduk.json", "w")); json.dump({"rigg_ruta": rr(hb)}, open(HAR / "cut/halsduk-hel.json", "w")); print(j)
