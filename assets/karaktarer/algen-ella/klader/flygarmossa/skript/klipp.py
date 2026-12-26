#!/usr/bin/env python3
"""Flygarmössan ur Flow-bilden av älgen i flygarmössa (ABC väska L). Bilden är riggens ruta (1024). Kullen med brättet och de två lapparna blir egna delar i
samma ruta: lapparna vrids kring PIVOT och ritas bakom kullen. Skriver cut/{flygarmossa,lapp-l,lapp-r}.png i dubbel upplösning och cut/flygarmossa.json.

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/flygarmossa/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
HAR = Path(__file__).resolve().parents[1]; ELLA = HAR.parents[1]; N, KANT, LYFT = 2048, 14, 36      # LYFT: riggpx uppåt, så att ögonbrynen syns
PIVOT = [[333, 320], [687, 320]]        # riggpx, före lyftet
a = np.asarray(Image.open(HAR / "original/algen-flygarmossa-1.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)).astype(float); r, g, b = a[..., 0], a[..., 1], a[..., 2]; yy, xx = np.mgrid[:N, :N]
stor = lambda m, k=1: (lambda l, n: np.isin(l, 1 + np.argsort(ndimage.sum(m, l, range(1, n + 1)))[::-1][:k]))(*ndimage.label(m))
rod = stor(ndimage.binary_closing((r - g > 85) & (r > 165) & (g < 105), iterations=4)); rod = ndimage.binary_fill_holes(ndimage.binary_dilation(rod, iterations=4))
kram = ndimage.binary_opening((b > 172) & (r - b > 22) & (yy > 440), iterations=3) & ndimage.binary_dilation(rod, iterations=260) & (yy < 1140) & (xx > 560) & (xx < 1480)
lab, n = ndimage.label(kram); nara = ndimage.binary_dilation(rod, iterations=14); kram = np.isin(lab, [i for i in range(1, n + 1) if (nara & (lab == i)).sum() > 500 and (lab == i).sum() > 3000 and not (np.nonzero(lab == i)[0].min() < 445)])
print("kräm", [int((lab == i).sum()) for i in range(1, n + 1)])
hel = ndimage.binary_closing(rod | ndimage.binary_dilation(kram, iterations=7), iterations=10); hel = ndimage.gaussian_filter(hel.astype(float), 7) > .5
figur = np.any([np.asarray(Image.open(ELLA / f"premium/cut-krita/{n}.png").convert("RGBA").resize((N, N)))[..., 3] > 128 for n in ("ella-body-tom", "ella-horn-l", "ella-horn-r", "ella-ear-l", "ella-ear-r")], 0)
def ut(m, namn, kant, bild):
    k = ndimage.gaussian_filter(m.astype(float), 1.2); d, i = ndimage.distance_transform_edt(~m, return_indices=True); u = np.clip(KANT + .5 - d, 0, 1) * kant * (1 if namn != "flygarmossa" else ~ndimage.binary_dilation(figur, iterations=3)); f = bild[i[0], i[1]]
    al = np.maximum(k, ndimage.gaussian_filter(u.astype(float), 1)); rgb = f * k[..., None] + 255 * (1 - k[..., None]); rgb = np.where((k > .02)[..., None] & (u < .1)[..., None], f, rgb)
    return Image.fromarray(np.dstack([rgb, 255 * al]).round().clip(0, 255).astype("uint8"))
band = stor(kram)      # brättet
p = [(2 * x, 2 * y) for x, y in PIVOT]; cirk = [np.hypot(xx - x, yy - y) for x, y in p]; under = yy > p[0][1]
bandet = ndimage.binary_dilation(band, iterations=12)
kulle = hel & (~under | bandet | (cirk[0] < 30) | (cirk[1] < 30)) & ~(under & ~bandet & (np.minimum(*cirk) >= 30)); lappar = [hel & (yy > p[0][1] - 30) & ((xx < 1020) if i == 0 else (xx > 1020)) & (under | (cirk[i] < 34)) & ~(bandet & ~(cirk[i] < 34)) for i in (0, 1)]
# vita kanten på lapparna: bara utåt och nedåt, inte mot kinden
def utat(m, i):
    q = m if i == 0 else m[:, ::-1]; v = (np.cumsum(q, 1) == 0) | (np.cumsum(q[::-1], 0)[::-1] == 0) & (xx < np.nonzero(q[int(np.nonzero(q)[0].max()) - 30])[0].max()); v &= yy > p[0][1]; return v if i == 0 else v[:, ::-1]
delar = {"flygarmossa": ut(stor(kulle), "flygarmossa", np.ones_like(hel), a)} | {f"lapp-{'lr'[i]}": ut(stor(m), "lapp", utat(stor(m), i), a) for i, m in enumerate(lappar)}
ys, xs = np.nonzero(ndimage.binary_dilation(hel, iterations=KANT + 4)); ruta = (int(xs.min()) // 2 * 2, int(ys.min()) // 2 * 2, int(xs.max()) // 2 * 2 + 2, int(ys.max()) // 2 * 2 + 2)
for n, im in delar.items(): im.crop(ruta).save(HAR / f"cut/{n}.png")
j = {"flow": "original/algen-flygarmossa-1.jpeg", "lyft": LYFT, "rigg_ruta": [ruta[0] / 2, ruta[1] / 2 - LYFT, (ruta[2] - ruta[0]) / 2, (ruta[3] - ruta[1]) / 2], "pivot": [[x, y - LYFT] for x, y in PIVOT]}; json.dump(j, open(HAR / "cut/flygarmossa.json", "w")); print(j)
