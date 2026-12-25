#!/usr/bin/env python3
"""Väggen i 118, samma recept som ../../117-raven-och-kaninen-gor-tvartom/fframes/vaggen.py (jämn färg, svagt kritkorn, prickar och blad ton i ton),
men skarvlös: 2664 × 1888 px går runt i båda leden, så att väggen kan läggas efter sig själv längs hela remsan. → media/vagg-<namn>.png
Bilden har några px extra runt om (upprepade), så att skarven inte syns som en hårfin linje, olika många per färg (fframes kräver egna mått)."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
FARGER = {"teal": "#3E9C97", "plommon": "#8A76B4", "gron": "#7FAE62"}     # väntar på Sanna
W, H, r = 148 * 18, 118 * 16, np.random.default_rng(118)
def brus(n, m):     # n × m rutor som går runt
    b = np.pad(r.normal(size=(m, n)).astype("f4"), 4, mode="wrap")
    b = np.asarray(Image.fromarray(b).resize((W, H), Image.BICUBIC, box=(4, 4, 4 + n, 4 + m))); return b / b.std()
m = Image.new("L", (W * 2, H * 2)); d = ImageDraw.Draw(m)
for j in range(16):
    for i in range(18):
        x0, y0 = 2 * (34 + 148 * i + 74 * (j % 2) + r.uniform(-4, 4)), 2 * (60 + 118 * j + r.uniform(-4, 4))
        if (i + j) % 2: d.ellipse([x0 - 13, y0 - 13, x0 + 13, y0 + 13], fill=255); continue
        for v in (-48, 0, 48):
            blad = Image.new("L", (90, 90)); ImageDraw.Draw(blad).ellipse([36, 4, 54, 42], fill=255); blad = blad.rotate(-v + r.uniform(-5, 5), Image.BICUBIC); m.paste(255, (int(x0) - 45, int(y0) - 45), blad)
m = np.asarray(m.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.8))) / 255.
assert max(m[0].max(), m[-1].max(), m[:, 0].max(), m[:, -1].max()) < 0.02, "mönstret når skarven"
fin, grov = brus(W // 2, H // 2), brus(10, 7)
m = m * np.clip(0.85 + 0.22 * fin, 0, 1)
ljus = 1 + 0.011 * fin + 0.008 * grov
for i, (namn, hexa) in enumerate(FARGER.items()):
    f = np.array([int(hexa[k:k + 2], 16) for k in (1, 3, 5)], float); ut = (f + (255 - f) * 0.17 * m[..., None]) * ljus[..., None]
    ut = np.pad(ut.clip(0, 255).astype("uint8"), ((0, 2 + i), (0, 2 + i), (0, 0)), mode="wrap")
    Image.fromarray(ut).save(Path(__file__).parent / "media" / f"vagg-{namn}.png")
