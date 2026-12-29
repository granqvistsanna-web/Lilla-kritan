#!/usr/bin/env python3
"""Badmössan ur Flow-bilden av älgen i badmössa (ABC väska A). Bilden är riggens ruta (1024). Mössan sitter för lågt i bilden: ögonbrynen ligger på
y 308. Därför lyfts underkanten LYFT px och överkanten UPP px, kolumn för kolumn, så att mössan ändå följer huvudets form. Remmen ritas om så att den
börjar vid den nya kanten, och knappen är bildens. Ett eget lager med vit kant. Skriver cut/badmossa.png i dubbel upplösning och rutan i riggen i .json.

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/badmossa/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
TAGNING, N, KANT, LYFT, UPP = 4, 2048, 8, 52, 12
KNAPP = (511, 560, 19)      # mitten och radien i riggen
a = np.asarray(Image.open(HAR / f"original/algen-badmossa-{TAGNING}.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)).astype(np.float32)
r, g, b = a[..., 0], a[..., 1], a[..., 2]; yy, xx = np.mgrid[:N, :N]; mjuk = lambda m, s=1.2: ndimage.gaussian_filter(m.astype(np.float32), s)
def storsta(m): lab, k = ndimage.label(m); return lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, k + 1)))
rod = (r > 165) & (g < 105) & (b < 100) & (yy < 2 * 400) & (yy > 2 * 210)
form = ndimage.binary_fill_holes(storsta(ndimage.binary_opening(ndimage.binary_closing(rod, iterations=8), iterations=3)))
# kolumn för kolumn: [topp, botten] → [topp − UPP, botten − LYFT]
kol = np.nonzero(form.any(0))[0]; topp = np.array([np.argmax(form[:, x]) for x in kol], float); bott = np.array([N - 1 - np.argmax(form[::-1, x]) for x in kol], float)
jamn = lambda v: ndimage.gaussian_filter1d(v, 6, mode="nearest"); topp, bott = jamn(topp), jamn(bott); inne = 5      # kantens blandade färg skärs bort
t2, b2 = topp - 2 * UPP, bott - 2 * LYFT; ny = np.zeros((N, N), bool); farg = np.zeros_like(a)
for i, x in enumerate(kol):
    if b2[i] - t2[i] < 4: continue
    y = np.arange(int(np.ceil(t2[i])), int(b2[i]) + 1); u = topp[i] + inne + (y - t2[i]) * (bott[i] - topp[i] - 2 * inne) / (b2[i] - t2[i])
    ny[y, x] = True; farg[y, x] = ndimage.map_coordinates(a[:, x], [np.repeat(u[:, None], 3, 1), np.tile([0, 1, 2], (len(u), 1))], order=1)
ny = mjuk(ny, 3) > 0.5; k = mjuk(ny); al = np.maximum(k, np.clip(KANT + 0.5 - ndimage.distance_transform_edt(~ny), 0, 1))
inre = ndimage.binary_erosion(ny, iterations=3); _, (iy, ix) = ndimage.distance_transform_edt(~inre, return_indices=True); f = farg[iy, ix]
mossa = np.dstack([(f * k[..., None] + 255 * (al - k)[..., None]) / np.maximum(al, 1e-3)[..., None], 255 * al])
# remmen: en mjuk båge från kanten, längs kinderna och under hakan
S = 2; R = Image.new("RGBA", (N * S, N * S), (0, 0, 0, 0)); d = ImageDraw.Draw(R); kx = [q / 2 for q in kol]; v0, h0 = kx[0] + 40, kx[-1] - 40; y0 = 318
def bez(p, n=160): t = np.linspace(0, 1, n)[:, None]; p = np.array(p, float); return (1 - t) ** 3 * p[0] + 3 * (1 - t) ** 2 * t * p[1] + 3 * (1 - t) * t * t * p[2] + t ** 3 * p[3]
kurva = np.vstack([bez([(v0, y0), (v0 - 26, 450), (v0 + 80, 558), (512, 560)]), bez([(512, 560), (h0 - 80, 558), (h0 + 26, 450), (h0, y0)])])
for bredd, ton in ((13, (214, 205, 198, 255)), (9, (250, 248, 245, 255))):
    for x, y in kurva: q = 2 * S; d.ellipse([q * x - bredd / 2 * q, q * y - bredd / 2 * q, q * x + bredd / 2 * q, q * y + bredd / 2 * q], fill=ton)
R = R.resize((N, N), Image.LANCZOS); cx, cy, kr = (2 * q for q in KNAPP); m = Image.fromarray((255 * np.clip(kr + .5 - np.hypot(xx - cx, yy - cy), 0, 1)).astype(np.uint8))
R.paste(Image.fromarray(a.astype(np.uint8)), (0, 0), m); R.alpha_composite(Image.fromarray(mossa.clip(0, 255).round().astype(np.uint8)))
ut = np.asarray(R); ys, xs = np.nonzero(ut[..., 3] > 2); x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3
Image.fromarray(ut[y0:y1, x0:x1]).save(HAR / "cut/badmossa.png")
j = {"flow": f"original/algen-badmossa-{TAGNING}.jpeg", "modell": "Nano Banana 2.1", "lyft": LYFT, "rigg_ruta": [round(float(q) / 2, 2) for q in (x0, y0, x1 - x0, y1 - y0)], "bild": [int(x1 - x0), int(y1 - y0)]}
json.dump(j, open(HAR / "cut/badmossa.json", "w")); print(j)
