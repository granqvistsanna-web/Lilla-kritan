#!/usr/bin/env python3
"""Väggen i 117 (Sanna 2026-12-25: "add color wall bg with subtle pattern"): jämn färg med svagt kritkorn och ett litet mönster ton i ton.
2600 × 1330 px i världens mått (x −340 … 2260, y −436 … 894). Väggen slutar i ett kritstreck på y 862 (Sanna: "instead of list edge … like crayon stroke"). → media/vagg-<namn>.png"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
FARGER = {"teal": "#3E9C97"}     # vald av Sanna 2026-12-25; lila #A58FC4 och gul #EDBE55 provades (../grepp/vaggfarger.jpg)
W, H, STRECK, r = 2600, 1330, 1298, np.random.default_rng(117)
def brus(s): b = np.asarray(Image.fromarray(r.normal(size=(H // s + 2, W // s + 2)).astype("f4")).resize((W, H), Image.BICUBIC)); return b / b.std()
m = Image.new("L", (W * 2, H * 2)); d = ImageDraw.Draw(m)     # mönstret: en prick och tre små blad, varannan rad förskjuten
for j, y in enumerate(range(60, H, 118)):
    for i, x in enumerate(range(-40 + 74 * (j % 2), W + 80, 148)):
        x0, y0 = 2 * (x + r.uniform(-4, 4)), 2 * (y + r.uniform(-4, 4))
        if (i + j) % 2: d.ellipse([x0 - 13, y0 - 13, x0 + 13, y0 + 13], fill=255); continue
        for v in (-48, 0, 48):
            blad = Image.new("L", (90, 90)); ImageDraw.Draw(blad).ellipse([36, 4, 54, 42], fill=255); blad = blad.rotate(-v + r.uniform(-5, 5), Image.BICUBIC); m.paste(255, (int(x0) - 45, int(y0) - 45), blad)
m = np.asarray(m.resize((W, H), Image.LANCZOS).filter(ImageFilter.GaussianBlur(0.8))) / 255.
fin, grov = brus(2), brus(260)
m = m * np.clip(0.85 + 0.22 * fin, 0, 1)                       # kritan täcker inte helt
ljus = 1 + 0.011 * fin + 0.008 * grov
# nederkanten: ett tjockt kritstreck i nästan samma ton, två drag över varandra, med vaxkorn där papperet lyser igenom
def langs(sx, sy): b = np.asarray(Image.fromarray(r.normal(size=(H // sy + 3, W // sx + 3)).astype("f4")).resize((W, H), Image.BICUBIC)); return b / b.std()
yy = np.arange(H)[:, None]; tand = langs(3, 3)
def drag(mitt, tjock, tryck):
    c = mitt + np.interp(np.arange(W), np.linspace(0, W, 26), r.uniform(-4, 4, 26)); b = tjock / 2 * (1 + np.interp(np.arange(W), np.linspace(0, W, 90), r.uniform(-.14, .14, 90)))
    return 1 / (1 + np.exp(-3.2 * (tryck - 2.6 * np.clip(np.abs(yy - c) / b, 0, 3) ** 3 + 0.75 * tand + 0.5 * langs(70, 3))))
streck = np.maximum(drag(STRECK, 34, 1.5), 0.9 * drag(STRECK - 7, 20, 1.0))
alfa = np.maximum(np.clip(STRECK - 2 - yy, 0, 1), streck)
for i, (namn, hexa) in enumerate(FARGER.items()):
    f = np.array([int(hexa[k:k + 2], 16) for k in (1, 3, 5)], float); ut = f + (255 - f) * 0.17 * m[..., None]
    ut = ut * (1 - 0.10 * streck[..., None])
    ut = np.dstack([ut * ljus[..., None], alfa * 255]).clip(0, 255).astype("uint8")[: H - i]      # varje bild ett eget mått (fframes)
    Image.fromarray(ut).save(Path(__file__).parent / "media" / f"vagg-{namn}.png")
