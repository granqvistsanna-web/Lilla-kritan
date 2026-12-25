#!/usr/bin/env python3
"""Pannlampan ur Flow-bilden av älgen i pannlampa (ABC väska K), som halmhatten i B (packa-b/fframes/bygg-hatt.py).
Flow ritade om älgen utan ansikte (../algen-utan-ansikte.png) på samma plats, så bilden / 2 är riggens ruta (1024).
Lampan är det som skiljer bilden från älgen utan lampa.

Flow ritade bandet mitt över ögonen (riggens ögon y 360, ögonbryn y 308; bandet låg på y 302–356). Därför lyfts
lampan LYFT riggpx över ögonen, så att bandets underkant hamnar vid ögonbrynens överkant. Utanför ögonen lyfts
bandet mindre (LYFT_UTE), så att det går i en båge ner längs huvudets sidor i stället för att bli en smal skära
uppe på hjässan. Bandet klipps mot kroppens färg (det går runt huvudet). Lampan sticker upp lite över hjässan
och får en vit kant där, som urklippens kant.
Skriver cut/pannlampa-<n>.png i dubbel upplösning och dess ruta i riggen i cut/pannlampa-<n>.json.

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/pannlampa/skript/klipp.py [tagning]
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
ELLA = HAR.parents[1]
LYFT, LYFT_UTE = 55, 14          # riggpx uppåt: över ögonen, och längst ut vid bandets ändar
INNE, UTE = 125, 215             # riggpx från mitten: hela lyftet innanför INNE, LYFT_UTE från UTE
KANT = 7           # den vita kantens bredd i riggpx (som ella-body)
n = sys.argv[1] if len(sys.argv) > 1 else "1"
a = np.asarray(Image.open(HAR / f"original/algen-pannlampa-{n}.jpeg").convert("RGB")).astype(float)
H, W = a.shape[:2]
utan = np.asarray(Image.open(HAR.parent / "algen-utan-ansikte.png").convert("RGB").resize((W, H), Image.LANCZOS)).astype(float)

olik = ndimage.binary_opening(np.abs(a - utan).max(2) > 45, iterations=3)
lab, k = ndimage.label(ndimage.binary_closing(olik, iterations=12))
yta = ndimage.sum(olik, lab, range(1, k + 1))
topp = np.array([c[0] for c in ndimage.center_of_mass(olik, lab, range(1, k + 1))]) < 0.45 * H
# bandets två halvor och lampan blir egna bitar: alla stora bitar på huvudet hör hit
lampa = np.isin(lab, 1 + np.nonzero((yta > 0.03 * yta[topp].max()) & topp)[0])
# lampans plommonring är tunn och liknar älgens bruna i rött och grönt: ta den på färgen, nära resten
r, g, b = a[..., 0], a[..., 1], a[..., 2]
ring = (r - g > 25) & (b - g > 15) & (r < 200) & ndimage.binary_dilation(lampa, iterations=30)
lampa = ndimage.binary_fill_holes(ndimage.binary_closing(lampa | ring, iterations=8))

# älgens kropp i riggen, i dubbel upplösning
kropp = np.asarray(Image.open(ELLA / "premium/cut-krita/ella-body-tom.png").convert("RGBA").resize((W, H), Image.LANCZOS)).astype(float)
kropp_farg = ndimage.binary_fill_holes((kropp[..., 3] > 128) & (kropp[..., :3].min(2) < 235))

ys, xs = np.nonzero(lampa)
mitt = (xs.min() + xs.max()) / 2
u = np.clip((np.abs(np.arange(W) - mitt) / 2 - INNE) / (UTE - INNE), 0, 1)
lyft = 2 * (LYFT + (LYFT_UTE - LYFT) * u * u * (3 - 2 * u))          # per kolumn, mjuk övergång
yy, xx = np.mgrid[:H, :W].astype(float)
hamta = lambda m, ordning: ndimage.map_coordinates(m, [yy + lyft[None, :], xx], order=ordning, mode="nearest")
lampa = hamta(lampa.astype(float), 1) > 0.5
rgb = np.stack([hamta(a[..., i], 1) for i in range(3)], -1)
# själva lampan (skivan kring bandets mitt) får sticka ut över hjässan, bandet klipps mot kroppens färg
hojd = lampa.sum(0)
skiva = np.abs(np.arange(W) - mitt) < 0.5 * (hojd > 1.25 * np.median(hojd[hojd > 0])).sum() + 6
lampa &= kropp_farg | skiva[None, :]
alfa = ndimage.gaussian_filter(lampa.astype(float), 1.2)
vit = ndimage.gaussian_filter(ndimage.binary_dilation(lampa & skiva[None, :], iterations=2 * KANT).astype(float), 1.0) * ~ndimage.binary_dilation(kropp_farg, iterations=2)      # bara kring lampan

ut = np.zeros((H, W, 4)); ut[..., :3] = 255; ut[..., 3] = 255 * vit
m = alfa[..., None]; ut[..., :3] = ut[..., :3] * (1 - m) + rgb * m; ut[..., 3] = np.maximum(ut[..., 3], 255 * alfa)
ys, xs = np.nonzero(ut[..., 3] > 2)
x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3
Image.fromarray(ut.round().astype(np.uint8)).crop((x0, y0, x1, y1)).save(HAR / f"cut/pannlampa-{n}.png")
ruta = [float(v) for v in (x0 / 2, y0 / 2, (x1 - x0) / 2, (y1 - y0) / 2)]
json.dump({"flow": f"original/algen-pannlampa-{n}.jpeg", "lyft": LYFT, "rigg_ruta": ruta}, open(HAR / f"cut/pannlampa-{n}.json", "w"))
print(f"pannlampa-{n}.png", x1 - x0, "x", y1 - y0, "ruta i riggen", ruta)
