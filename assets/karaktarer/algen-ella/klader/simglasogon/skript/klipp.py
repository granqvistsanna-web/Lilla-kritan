#!/usr/bin/env python3
"""Simglasögonen ur Flow-bilderna av älgen i simglasögon (ABC väska S), som pannlampan i K (../../pannlampa/skript/klipp.py).
Flow ritade om älgen utan ansikte på samma plats, så bilden / 2 är riggens ruta (1024). Riggens ögon: (404, 360) och (614, 360),
ögonbrynen y 308. Två tagningar, två lägen:
  tagning 1, i pannan  -> cut/simglasogon.png       lyfta LYFT över ögonen, vit kant över hjässan. Flows band hamnar utanför
                                                    hjässan efter lyftet, så bandet läggs om längs kroppens kant (BAND brett) i samma blå
  tagning 2, för ögonen -> cut/simglasogon-nere.png  glasens mitt på riggens ögon, linserna genomskinliga så att ögonen syns
I dubbel upplösning, med rutan i riggen i .json bredvid. Ansiktet ritas ovanpå glasögonen i båda lägena:
ögonen ska synas svarta mot den ljusblå linsen. Hoppa över ögonbrynen när glasögonen är nere.

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/simglasogon/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
ELLA = HAR.parents[1]
LYFT, BAND = 50, 34          # riggpx: glasen uppåt, och bandets bredd längs huvudets kant
OGON = ((404., 360.), (614., 360.))
LINS = 0.88                  # linsens täckning när glasögonen är nere
KANT = 7                     # den vita kantens bredd i riggpx (som ella-body)
N = 2048
yy, xx = np.mgrid[:N, :N].astype(np.float32)
kropp = np.asarray(Image.open(ELLA / "premium/cut-krita/ella-body-tom.png").convert("RGBA").resize((N, N), Image.LANCZOS)).astype(np.float32)
kropp_farg = ndimage.binary_fill_holes((kropp[..., 3] > 128) & (kropp[..., :3].min(2) < 235))

def fargad(del_):
    d = np.asarray(Image.open(ELLA / f"premium/cut-krita/{del_}.png").convert("RGBA").resize((N, N), Image.LANCZOS))
    return (d[..., 3] > 128) & (d[..., :3].min(2) < 235)
horn = fargad("ella-horn-l") | fargad("ella-horn-r")

def storsta(m, antal):
    lab, k = ndimage.label(m)
    s = ndimage.sum(m, lab, range(1, k + 1))
    return np.isin(lab, 1 + np.argsort(s)[::-1][:antal])

def las(n):
    a = np.asarray(Image.open(HAR / f"original/algen-simglasogon-{n}.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)).astype(np.float32)
    r, g, b = a[..., 0], a[..., 1], a[..., 2]
    bagar = storsta(ndimage.binary_closing((r > 185) & (r - b > 95) & (g > 80) & (g < 175) & (r - g > 60), iterations=4), 1)
    glas = ndimage.binary_fill_holes(bagar)
    lins = storsta(glas & ~bagar, 2)
    band = storsta(ndimage.binary_closing((b - r > 45) & (b > 110) & ~glas, iterations=5), 2)
    lab, _ = ndimage.label(lins)
    mitt = sorted(((c[1], c[0]) for c in ndimage.center_of_mass(lins, lab, [1, 2])))
    print(f"tagning {n}: linser", [(round(x / 2), round(y / 2)) for x, y in mitt], "glas y", np.nonzero(glas)[0].min() // 2, np.nonzero(glas)[0].max() // 2)
    return a, glas, lins, band, mitt

def skriv(namn, n, bild, kx, ky, genomskinlig, uppe):
    a, glas, lins, band, _ = bild
    hamta = lambda m: ndimage.map_coordinates(np.asarray(m, np.float32), [ky, kx], order=1, mode="nearest")
    g2 = hamta(glas) > 0.5
    rgb = np.stack([hamta(a[..., i]) for i in range(3)], -1)
    if uppe:
        x = np.nonzero(g2)[1]; utanfor = np.abs(xx - (x.min() + x.max()) / 2) > (x.max() - x.min()) / 2 - 30      # börjar bakom glaset
        b2 = kropp_farg & (ndimage.shift(kropp_farg.astype(np.float32), (2 * BAND, 0), order=0) < 0.5) & utanfor & (yy < 2 * 372) & ~g2
        ljus = kropp[..., :3].mean(2); korn = (ljus - ndimage.gaussian_filter(ljus, 12))[..., None] * 0.35         # kroppens kritkorn
        rgb = np.where(b2[..., None], np.median(a[ndimage.binary_erosion(band, iterations=6)], 0) + korn.clip(-14, 14), rgb)
    else:
        b2 = (hamta(band) > 0.5) & kropp_farg
    form = g2 | b2
    alfa = ndimage.gaussian_filter(form.astype(np.float32), 1.2)
    if genomskinlig: alfa *= 1 - ndimage.gaussian_filter(hamta(lins), 1.5) * (1 - LINS)
    ut = np.zeros((N, N, 4), np.float32); ut[..., :3] = 255
    if uppe:      # vit kant bara där glasen sticker upp över kroppen, inte på hornen
        ut[..., 3] = ndimage.gaussian_filter((ndimage.distance_transform_edt(~g2) < 2 * KANT).astype(np.float32), 1.0) * ~ndimage.binary_dilation(kropp_farg | horn, iterations=2)
    k, u = alfa[..., None], ut[..., 3:] * (1 - alfa[..., None])
    ut[..., :3] = (rgb * k + ut[..., :3] * u) / np.maximum(k + u, 1e-3); ut[..., 3] = 255 * (k + u)[..., 0]
    ys, xs = np.nonzero(ut[..., 3] > 2)
    x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3
    Image.fromarray(ut.clip(0, 255).round().astype(np.uint8)[y0:y1, x0:x1]).save(HAR / f"cut/{namn}.png")
    ruta = [float(v) / 2 for v in (x0, y0, x1 - x0, y1 - y0)]
    json.dump({"flow": f"original/algen-simglasogon-{n}.jpeg", "rigg_ruta": ruta}, open(HAR / f"cut/{namn}.json", "w"))
    print(namn, "ruta i riggen", ruta)

# uppe
bild = las(1)
skriv("simglasogon", 1, bild, xx, yy + 2 * LYFT, False, True)

# nere: glasens mitt på ögonen
bild = las(2)
(ax, ay), (cx, cy) = bild[4]
s = 2 * (OGON[1][0] - OGON[0][0]) / (cx - ax)
print("skala i sidled", round(s, 3))
skriv("simglasogon-nere", 2, bild, (xx - (OGON[0][0] + OGON[1][0])) / s + (ax + cx) / 2, yy - 2 * OGON[0][1] + (ay + cy) / 2, True, False)
