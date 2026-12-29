#!/usr/bin/env python3
"""Nattmössan ur Flow-bilderna (ABC väska N). original/algen-nattmossa-1.jpeg är älgen i mössan, nattmossa-ensam-1.jpeg samma mössa utan älgen,
så att delarna bakom hornen finns. Fyra bilder i cut/, i dubbel upplösning: nattmossa (kullen med kanten), kant (bara kanten, läggs framför hornen), spets (den hängande spetsen, ligger under
kullen och svänger kring spets_faste) och tofs (svänger kring tofs_faste). Alla mått i nattmossa.json är riggpx (1024).

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/nattmossa/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
HAR = Path(__file__).resolve().parents[1]; N, KANT, S, DX, DY, LYFT = 2048, 11, 1.025, -10.7, 3., 42      # Flow ritade älgen lite mindre; LYFT: uppåt, så att ögonbrynen syns
a = np.asarray(Image.open(HAR / "original/nattmossa-ensam-1.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)).astype(float); yy, xx = np.mgrid[:N, :N]; F = N / 620
stor = lambda m: (lambda l, n: l == 1 + np.argmax(ndimage.sum(m, l, range(1, n + 1))))(*ndimage.label(m))
m = stor(ndimage.binary_opening(ndimage.binary_closing(a.max(2) - a.min(2) > 15, iterations=4), iterations=3)); m = ndimage.gaussian_filter(ndimage.binary_fill_holes(m).astype(float), 3) > .5
vik = np.interp(yy / F, [0, 60, 80, 130, 160, 185, 205, 230], [398, 398, 402, 409, 404, 412, 424, 424]) * F      # vecket där spetsen börjar
gul = ndimage.binary_opening((a[..., 0] - a[..., 2] > 85) & (yy > 375 * F), iterations=3); gul = stor(ndimage.binary_closing(gul, iterations=8)); topp = np.nonzero(gul.any(1))[0][0]
LED, RAD = (457, 184), 45      # leden bakom högra örat, rund så att kanten inte bryts när spetsen svänger
ned = (xx / F - LED[0]) * .32 + (yy / F - LED[1]) * .95; rund = np.hypot(xx / F - LED[0], yy / F - LED[1]) < RAD
kulle = m & ((ned < 0) | rund | (xx < vik)); tofs = m & (yy > topp); spets = m & (xx > vik) & ((ned > 0) | rund) & (yy < topp + 26)
brett = kulle & (xx < vik + 4) & (yy / F > np.interp(xx / F, [200, 228, 245, 270, 330, 380, 410, 430], [142, 139, 137, 136, 141, 153, 169, 190]))      # den gräddvita kanten, som hornen sticker upp bakom
def ut(form, hel=None):
    form = ndimage.gaussian_filter(form.astype(float), 2) > .5; k = ndimage.gaussian_filter(form.astype(float), 1.1); kant = np.clip(KANT + .5 - ndimage.distance_transform_edt(~form), 0, 1)
    if hel is not None: kant = kant * ~ndimage.binary_erosion(hel, iterations=2)      # ingen vit linje mitt i mössan, bara runt om
    inre = ndimage.binary_erosion(form, iterations=3); i = ndimage.distance_transform_edt(~inre, return_distances=False, return_indices=True); f = np.where(inre[..., None], a, a[i[0], i[1]]); al = np.maximum(k, kant)
    return np.dstack([(f * k[..., None] + 255 * (al - k)[..., None]) / np.maximum(al, 1e-3)[..., None], 255 * al])
P = lambda x, y: [round(S * x + DX, 1), round(S * y + DY - LYFT, 1)]
def spara(q, namn):
    im = Image.fromarray(q.round().clip(0, 255).astype("uint8")); x0, y0, x1, y1 = im.getbbox(); im.crop((x0, y0, x1, y1)).save(HAR / f"cut/{namn}.png"); return P(x0 / 2, y0 / 2) + [round(S * (x1 - x0) / 2, 1), round(S * (y1 - y0) / 2, 1)]
j = {"flow": ["original/algen-nattmossa-1.jpeg", "original/nattmossa-ensam-1.jpeg"], "modell": "Nano Banana 2.1", "rigg_ruta": spara(ut(kulle, m), "nattmossa"), "kant": spara(ut(brett, m), "kant"), "spets": spara(ut(spets, m), "spets"), "tofs": spara(ut(tofs, m), "tofs"),
     "spets_faste": P(LED[0] * F / 2, LED[1] * F / 2), "tofs_faste": P(float(np.nonzero(gul[topp + 6])[0].mean()) / 2, float(topp) / 2 + 4)}
json.dump(j, open(HAR / "cut/nattmossa.json", "w")); print(j)
