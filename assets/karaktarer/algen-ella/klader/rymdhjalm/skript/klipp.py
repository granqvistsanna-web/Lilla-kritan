#!/usr/bin/env python3
"""Rymdhjälmen ur Flow-bilden av älgen i rymdhjälm (ABC väska R), som hjälmen i M (../../hjalm/skript/klipp.py). Bilden är riggens ruta (1024).
Ringen är vit: den hittas som det ljusa och grålila runt det bruna ansiktet, inom rutan RUTA, och de två röda knapparna.
Skriver cut/rymdhjalm.png i dubbel upplösning med genomskinlig öppning, cut/rymdhjalm.json (rutan i riggen, och öppningens ruta) och
cut/rymdhjalm-glas.png: öppningen som en ljusblå, genomskinlig skiva med två reflexer (samma ruta), till glaset som glider upp och ner.

  uv run --with pillow --with numpy --with scipy assets/karaktarer/algen-ella/klader/rymdhjalm/skript/klipp.py
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).resolve().parents[1]
ELLA = HAR.parents[1]
TAGNING, KANT, N = 2, 7, 2048
STORRE, UPP = 1.09, 9          # ringen görs större och flyttas upp (riggpx), så att ögonbrynen (y 308) syns innanför den
a = np.asarray(Image.open(HAR / f"original/algen-rymdhjalm-{TAGNING}.jpeg").convert("RGB").resize((N, N), Image.LANCZOS)).astype(np.float32)
yy, xx = np.mgrid[:N, :N]
kalla = [(yy + 2 * UPP - 840) / STORRE + 840, (xx - 1019) / STORRE + 1019]
a = np.stack([ndimage.map_coordinates(a[..., i], kalla, order=1, mode="nearest") for i in range(3)], -1); r, g, b = a[..., 0], a[..., 1], a[..., 2]
mjuk = lambda m, s=1.2: ndimage.gaussian_filter(m.astype(np.float32), s)
def storsta(m, n=1):
    lab, k = ndimage.label(m); s = ndimage.sum(m, lab, range(1, k + 1)); return np.isin(lab, 1 + np.argsort(s)[::-1][:n])
def fargad(namn):
    d = np.asarray(Image.open(ELLA / f"premium/cut-krita/{namn}.png").convert("RGBA").resize((N, N), Image.LANCZOS))
    return ndimage.binary_fill_holes((d[..., 3] > 128) & (d[..., :3].min(2) < 235))
# öppningen: det mörka (bruna) och mulen innanför ringen, fyllt från mitten av ansiktet
neutral = (np.abs(r - b) < 45) & (a.min(2) > 140)
inne = ~ndimage.binary_dilation(neutral, iterations=2); lab, _ = ndimage.label(inne); hal = ndimage.binary_fill_holes(lab == lab[840, 1018])
hal = mjuk(ndimage.binary_dilation(ndimage.binary_opening(hal, iterations=6), iterations=2), 4) > 0.5
# ringens utsida: det neutrala som hänger ihop med hålets kant; upptill möter den Flows vita klistermärkeskant, så där tas den grålila linjen
lila = ndimage.binary_closing((b - r > 6) & (a.min(2) > 150) & (a.min(2) < 226), iterations=5)
lila = storsta(lila & (ndimage.distance_transform_edt(~hal) < 165) & ~hal, 6)
v = np.linspace(-np.pi, np.pi, 721)[:-1]; cy, cx = ndimage.center_of_mass(hal); rad = []
for t in v:      # yttersta grålila linjen åt varje håll
    q = np.arange(200, 620); px, py = (cx + q * np.cos(t)).round().astype(int), (cy + q * np.sin(t)).round().astype(int); m = lila[py, px]
    rad.append(q[m].max() if m.any() else np.nan)
rad = np.array(rad, float); rad[np.abs(np.sin(v)) < 0.34] = np.nan      # där sitter knapparna: ringens kant räknas fram mellan sidorna
ok = ~np.isnan(rad); rad = np.interp(np.arange(720), np.nonzero(ok)[0], rad[ok], period=720)
rad = ndimage.gaussian_filter1d(ndimage.median_filter(rad, 41, mode="wrap"), 5, mode="wrap")
vin, avst = np.arctan2(yy - cy, xx - cx), np.hypot(yy - cy, xx - cx)
skiva = avst <= np.interp(vin.ravel(), v, rad, period=2 * np.pi).reshape(N, N) + 1
knapp = storsta(ndimage.binary_closing((r > 170) & (g < 110) & (b < 130) & (r - g > 85), iterations=4), 2); knapp = ndimage.binary_dilation(ndimage.binary_fill_holes(knapp), iterations=3)
form = (skiva & ~hal) | knapp
helt = [fargad(n) for n in ("ella-body-tom", "ella-horn-l", "ella-horn-r", "ella-ear-l", "ella-ear-r")]; figur = np.any(helt, 0)
vit = mjuk(ndimage.distance_transform_edt(~(form | hal)) < 2 * KANT, 1) * ~ndimage.binary_dilation(figur | hal, iterations=2)
vit = vit * storsta(vit > 0.02)      # bara bågen mellan hornen
k = mjuk(form); u = vit * (1 - k); al = k + u
saknas = skiva & ~hal & ~knapp & ~neutral & (np.abs(yy - cy) < 170); _, (iy, ix) = ndimage.distance_transform_edt(saknas | knapp | ~(skiva & ~hal), return_indices=True); a[saknas] = a[iy, ix][saknas]
rgb = (a * k[..., None] + 255 * u[..., None]) / np.maximum(al, 1e-3)[..., None]
ys, xs = np.nonzero(al > 0.01); x0, y0, x1, y1 = xs.min() - 2, ys.min() - 2, xs.max() + 3, ys.max() + 3
klipp = lambda q: Image.fromarray(q.clip(0, 255).round().astype(np.uint8)[y0:y1, x0:x1])
klipp(np.dstack([rgb, 255 * al])).save(HAR / "cut/rymdhjalm.png")
# glaset: går in lite under ringen
glas = mjuk(ndimage.binary_dilation(hal, iterations=8)); hx = np.nonzero(hal)[1]; hy = np.nonzero(hal)[0]
s = (xx - hx.min()) / np.ptp(hx) + 0.55 * (yy - hy.min()) / np.ptp(hy)
ref = mjuk(((s > 0.24) & (s < 0.36)) | ((s > 0.41) & (s < 0.45)), 3)
klipp(np.dstack([np.full((N, N), v_) + (255 - v_) * ref for v_ in (205, 232, 246)] + [255 * glas * (0.16 + 0.3 * ref)])).save(HAR / "cut/rymdhjalm-glas.png")
ruta = lambda x, y, x2, y2: [float(q) / 2 for q in (x, y, x2 - x, y2 - y)]
j = {"flow": f"original/algen-rymdhjalm-{TAGNING}.jpeg", "rigg_ruta": ruta(x0, y0, x1, y1), "oppning": ruta(hx.min(), hy.min(), hx.max() + 1, hy.max() + 1)}
json.dump(j, open(HAR / "cut/rymdhjalm.json", "w")); print(j)
