#!/usr/bin/env python3
"""Mössan formad efter rävens huvud (Sanna 2026-12-25: "mössa need to fit better", "make hat lower"): kullen är nästan hälften så hög,
tofsen fortfarande rund, och kanten buktar lite ner på mitten. mossa-oronhal.png (934 × 910) → mossa-oronhal-rund.png.
Skriver ut storleken och hålens mitt, halvaxlar och vinkel (till ../fframes/src/video.rs och scener.mjs)."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
D = Path(__file__).resolve().parents[3] / "assets/rekvisita/mossa-oronhal/cut"
BUK = 30
FRAN, TILL = [0, 270, 650, 910], [0, 235, 445, 672]      # tofsen, kullen, kanten: y i bilden → y i den nya
im = np.asarray(Image.open(D / "mossa-oronhal.png").convert("RGBA")).astype(float); im[..., :3] *= im[..., 3:] / 255
h, w = im.shape[:2]; ut = np.zeros((TILL[-1] + BUK + 2, w, 4)); ny = np.arange(ut.shape[0])
for x in range(w):
    k = 1 + BUK * (1 - ((x - w / 2) / (w / 2)) ** 2) / TILL[-1]
    kalla = np.interp(ny / k, TILL, FRAN, right=h + 9)
    for c in range(4): ut[:, x, c] = np.interp(kalla, np.arange(h), im[:, x, c], right=0)
a = ut[..., 3:]; ut[..., :3] = np.where(a > 0, ut[..., :3] * 255 / np.maximum(a, 1e-6), 0)
bild = Image.fromarray(ut.clip(0, 255).astype("uint8")); bild.save(D / "mossa-oronhal-rund.png"); print("storlek", bild.size)
# hålen: genomskinligt som inte hänger ihop med utsidan
m = Image.new("L", (w + 2, bild.height + 2), 0); m.paste(bild.getchannel("A").point(lambda v: 255 if v > 127 else 0), (1, 1)); ImageDraw.floodfill(m, (0, 0), 128)
ys, xs = np.nonzero(np.asarray(m)[1:-1, 1:-1] == 0)
for namn, s in (("l", xs < w / 2), ("r", xs >= w / 2)):
    p = np.stack([xs[s], ys[s]]); l, v = np.linalg.eigh(np.cov(p)); print(namn, "mitt", p.mean(1).round(), "halvaxlar", (2 * l ** .5).round()[::-1], "vinkel", round(np.degrees(np.arctan2(v[1, 1], v[0, 1])) % 180, 1))
