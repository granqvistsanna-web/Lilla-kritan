#!/usr/bin/env python3
"""Sjömansmössan ur Flow-bilden av älgen i sjömansmössa (ABC väska F). Bilden är riggens ruta (1024). Mössan och de två banden blir egna delar:
banden hängs om till mössans högra ände, utanför ögat, och svänger i kod kring sin övre ände. Dubbel upplösning, rutorna i cut/sjomansmossa.json (riggpx).

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/sjomansmossa/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
HAR = Path(__file__).resolve().parents[1]; N, KANT, LYFT = 2048, 14, 24      # LYFT: riggpx uppåt, så att ögonbrynen syns
a = np.asarray(Image.open(HAR / "original/algen-sjomansmossa-1.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]; yy, xx = np.mgrid[:N, :N]
stor = lambda m: (lambda l, n: l == 1 + np.argmax(ndimage.sum(m, l, range(1, n + 1))))(*ndimage.label(m))
marin = (b - r > 45) & (b < 190); rod = (r - g > 95) & (r > 150) & (yy < 340) & (abs(xx - 1026) < 110)
bl = (b - r > 4) & (yy > 280) & (yy < 540) & (xx > 640) & (xx < 1400)
rad = lambda P: (lambda im: (ImageDraw.Draw(im).polygon(P, fill=255), np.asarray(im) > 0)[1])(Image.new("L", (N, N)))
mossa = stor(ndimage.binary_fill_holes(ndimage.binary_closing(bl | rod | (marin & (yy < 640) & (yy > 480)), iterations=9))); band = marin & (yy > 590)
sned = 632 - 32 * ((xx - 1019) / 322) ** 2      # bandets underkant
mossa = ndimage.gaussian_filter((ndimage.binary_opening(mossa & (yy < sned + 3), iterations=6) | ndimage.binary_dilation(ndimage.binary_fill_holes(rod), iterations=3)).astype(float), 3) > .5; mossa = stor(mossa)
def ut(m, kant=True):
    inre = ndimage.binary_erosion(m, iterations=2); i = ndimage.distance_transform_edt(~inre, return_distances=False, return_indices=True); f = np.where(inre[..., None], a, a[i[0], i[1]]); k = ndimage.gaussian_filter(m.astype(float), 1.1)[..., None]
    return np.dstack([f * k + 255 * (1 - k), 255 * np.maximum(np.clip(KANT + .5 - ndimage.distance_transform_edt(~m), 0, 1) * kant, k[..., 0])])
def spara(q, namn, lyft=0):
    im = Image.fromarray(q.round().clip(0, 255).astype("uint8")); x0, y0, x1, y1 = im.getbbox(); x0, y0 = x0 // 2 * 2, y0 // 2 * 2; im.crop((x0, y0, x1, y1)).save(HAR / f"cut/{namn}.png"); return [x0 / 2, y0 / 2 - lyft, (x1 - x0) / 2, (y1 - y0) / 2]
j = {"flow": "original/algen-sjomansmossa-1.jpeg", "lyft": LYFT, "rigg_ruta": spara(ut(mossa, yy < 520), "mossa", LYFT)}
# banden: Flows band faller över kinden och är ihopvuxna upptill, så ett rakt band görs i samma marinblå, med kluven ände och kritkorn
bv, bh = 168, 400; big = Image.new("L", (bv * 4, bh * 4)); ImageDraw.Draw(big).polygon([(4 * x, 4 * y) for x, y in ((58, 20), (110, 20), (118, 200), (132, 372), (88, 336), (42, 376), (52, 200))], fill=255)
v = np.zeros((N, N), bool); v[:bh, :bv] = ndimage.gaussian_filter(np.asarray(big.resize((bv, bh), Image.LANCZOS)).astype(float), 3) > 128; korn = ndimage.gaussian_filter(np.random.default_rng(5).normal(size=(N, N)), (7, 1.2)); a[:bh, :bv] = np.array([44, 76, 138]) + 26 * korn[:bh, :bv, None]
morkt = v & ~ndimage.binary_erosion(v, iterations=5); a[morkt] = (32, 55, 106); j["band"] = spara(ut(v), "band"); j["band_topp"] = [84 / 2 - j["band"][0], 24 / 2 - j["band"][1]]
hel = Image.new("RGBA", (N, N)); im = Image.open(HAR / "cut/mossa.png"); q = j["rigg_ruta"]; bd = Image.open(HAR / "cut/band.png"); tx, ty = j["band_topp"]
for x, y, g_ in ((654, 278, 10), (662, 276, 24)):
    ark = Image.new("RGBA", (N, N)); ark.alpha_composite(bd, (round(2 * (x - tx)), round(2 * (y - ty)))); hel.alpha_composite(ark.rotate(g_, center=(2 * x, 2 * y), resample=Image.BICUBIC))
hel.alpha_composite(im, (int(2 * q[0]), int(2 * q[1]))); bb = hel.getbbox(); bb = (bb[0] // 2 * 2, bb[1] // 2 * 2, bb[2], bb[3]); hel.crop(bb).save(HAR / "cut/mossa-hel.png"); json.dump({"rigg_ruta": [bb[0] / 2, bb[1] / 2, (bb[2] - bb[0]) / 2, (bb[3] - bb[1]) / 2]}, open(HAR / "cut/mossa-hel.json", "w"))
for n in ("sjomansmossa", "mossa"): json.dump(j, open(HAR / f"cut/{n}.json", "w"))
print(j)
