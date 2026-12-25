#!/usr/bin/env python3
"""Väggen i 112, kopia av 118:s (skarvlös), samma recept som ../../117-raven-och-kaninen-gor-tvartom/fframes/vaggen.py (jämn färg, svagt kritkorn, prickar och blad ton i ton),
men skarvlös: 2664 × 1888 px går runt i båda leden, så att väggen kan läggas efter sig själv längs hela remsan. → media/vagg-<namn>.png
Nederkanten är ett kritstreck 10 % mörkare än väggen (117:s, Sanna 2026-12-25: "like crayon stroke", "more same color as wall"), en egen remsa → media/streck-<namn>.png
Bilden har några px extra runt om (upprepade), så att skarven inte syns som en hårfin linje, olika många per färg (fframes kräver egna mått)."""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
FARGER = {"lila": "#9A86BE"}     # vald av Sanna 2026-12-25; kvällsblå #5C7FB4 och teal #3E9C97 provades (../rorelser/vaggfarger.jpg)
W, H, r = 148 * 18, 118 * 16, np.random.default_rng(112)
def brus(n, m, H=H):     # n × m rutor som går runt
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
# kritstrecket: två drag över varandra med vaxkorn där papperet lyser igenom, mitten 60 px ner i en remsa på 120
SH = 120; yy = np.arange(SH)[:, None]; tand = brus(W // 3, SH // 3, SH)
def runt(n, a): v = r.uniform(-a, a, n); return np.interp(np.arange(W), np.linspace(0, W, n + 1), np.append(v, v[0]))
def drag(mitt, tjock, tryck):
    c, b = mitt + runt(26, 4), tjock / 2 * (1 + runt(90, .14))
    return 1 / (1 + np.exp(-3.2 * (tryck - 2.6 * np.clip(np.abs(yy - c) / b, 0, 3) ** 3 + 0.75 * tand + 0.5 * brus(W // 72, SH // 3, SH))))
streck = np.maximum(drag(60, 34, 1.5), 0.9 * drag(53, 20, 1.0))
for i, (namn, hexa) in enumerate(FARGER.items()):
    f = np.array([int(hexa[k:k + 2], 16) for k in (1, 3, 5)], float); ut = (f + (255 - f) * 0.17 * m[..., None]) * ljus[..., None]
    ut = np.pad(ut.clip(0, 255).astype("uint8"), ((0, 2 + i), (0, 2 + i), (0, 0)), mode="wrap")
    Image.fromarray(ut).save(Path(__file__).parent / "media" / f"vagg-{namn}.png")
    s = np.dstack([np.broadcast_to(f * 0.9, (SH, W, 3)), streck * 255]).clip(0, 255).astype("uint8")
    Image.fromarray(np.pad(s, ((0, i), (0, 2 + i), (0, 0)), mode="wrap")).save(Path(__file__).parent / "media" / f"streck-{namn}.png")
