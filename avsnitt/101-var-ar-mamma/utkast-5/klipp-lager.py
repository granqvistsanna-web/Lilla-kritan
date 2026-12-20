"""Klipper ut ett Flow-lager ur en platt nyckelfärg (LAGER=1, lager.rs).
uv run --with pillow --with numpy klipp-lager.py in.jpeg ut.png <nyckel hex> [--skala 2] [--ingen-beskarning]
Alfa ur avståndet till nyckelfärgen (mjuk kant), kantfärgen räknas fram ur blandningen (ingen grön/rosa ring), beskärs till innehållet."""
import sys, numpy as np
from PIL import Image, ImageFilter
a = sys.argv
inn, ut, nyckel = a[1], a[2], a[3].lstrip('#')
skala = float(a[a.index('--skala') + 1]) if '--skala' in a else 1.
k = np.array([int(nyckel[i:i + 2], 16) for i in (0, 2, 4)], float) / 255.
im = Image.open(inn).convert('RGB')
if skala != 1: im = im.resize((round(im.width * skala), round(im.height * skala)), Image.LANCZOS)
c = np.asarray(im, float) / 255.
d = np.sqrt(((c - k) ** 2).sum(-1))
lo, hi = float(a[a.index("--lo") + 1]) if "--lo" in a else 0.4, float(a[a.index("--hi") + 1]) if "--hi" in a else 0.8
al = np.clip((d - lo) / (hi - lo), 0, 1)
al = al * al * (3 - 2 * al)
# ta bort små öar och hål i alfa: lätt oskärpa och skärpning igen
am = Image.fromarray((al * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.2))
# kanten äts in lite (ingen ring av nyckeln)
ero = float(a[a.index('--ata') + 1]) if '--ata' in a else 0.62
al = np.clip((np.asarray(am, float) / 255. - ero) * 1.8 + 0.5, 0, 1)
if '--ata' in a: al = np.asarray(Image.fromarray((al * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(2.5)), float) / 255.
# kantens färg tas från de helt täckta pixlarna innanför (utbredd med oskärpa), inte ur blandningen med nyckeln
fast = np.asarray(Image.fromarray(((d > hi + 0.1) * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(3)), float) / 255.
rgb = c.copy()
w = fast.copy(); acc = c * fast[..., None]
for rad in (2, 4, 8, 16):
    bw = np.asarray(Image.fromarray((w * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(rad)), float) / 255.
    bc = np.dstack([np.asarray(Image.fromarray((acc[..., q] * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(rad)), float) / 255. for q in range(3)])
    fyll = (w < 0.5) & (bw > 0.02) & (al < 0.98)
    rgb[fyll] = bc[fyll] / bw[fyll][:, None]
    w = np.where(fyll, 1., w); acc = rgb * w[..., None]
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
if k[1] > 0.5 and k[0] < 0.5: g = np.minimum(g, (r + b) / 2 + 0.01)
if k[0] > 0.5 and k[2] > 0.5 and k[1] < 0.5: r = np.minimum(r, g); b = np.minimum(b, g + 0.03)
if k[2] > 0.5 and k[0] < 0.5: b = np.minimum(b, np.maximum(r, g) + 0.02)
# bara i kanten: inne i bilden får nyckelns färg finnas (gräset runt dammen)
inne = np.asarray(Image.fromarray((fast * 255).astype(np.uint8)).filter(ImageFilter.MinFilter(9)).filter(ImageFilter.GaussianBlur(3)), float)[..., None] / 255.
if '--despill-alla' in a: inne = inne * 0
rgb = np.dstack([r, g, b]) * (1 - inne) + rgb * inne
# kantpixlar som fortfarande drar åt nyckeln: ta färgen från grannar längre in
ut_im = Image.fromarray(np.dstack([rgb * 255, al * 255]).astype(np.uint8), 'RGBA')
if '--ingen-beskarning' not in a:
    bb = ut_im.getchannel('A').point(lambda v: 255 if v > 8 else 0).getbbox()
    ut_im = ut_im.crop(bb)
    print('ruta', bb, 'storlek', ut_im.size)
ut_im.save(ut)
