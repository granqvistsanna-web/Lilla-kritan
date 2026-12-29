#!/usr/bin/env python3
"""Sakerna till ABC väska A ur Flow-bilderna, med verktygen ur abc-vaska-d/skript/klipp.py: teckningen hittas på färgen, Flows egen kant tas bort
och en ny vit kant på 1 % av höjden läggs på. T är den valda tagningen.

  uv run --with pillow --with numpy --with scipy produktion/youtube/alfabet/abc-vaska-a/skript/klipp.py
"""
from PIL import Image
import sys
from pathlib import Path
import numpy as np
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "abc-vaska-d/skript"))
from klipp import las, farg, storst, ut, spara
bara = sys.argv[1:]      # klipp.py armband … : bara de sakerna
T = {"armpuffar": 2, "puff": 1, "armband": 2, "alligator-gummi": 1, "luftmadrass": 2, "anka-uppblasbar": 1}
hel = lambda a, gra=22, k=1: storst(farg(a, gra), k)
bild = lambda mapp, namn=None: las(f"{mapp}/original/{namn or mapp}-{T[namn or mapp]}.jpeg")

def slut(m, r=16):      # den ljusa ventilen vid kanten: konturen sluts med r px
    p = np.pad(m, r + 2); y, x = np.ogrid[-r:r + 1, -r:r + 1]; return ndimage.binary_fill_holes(ndimage.binary_closing(p, x * x + y * y <= r * r))[r + 2:-r - 2, r + 2:-r - 2]
def armpuffar(): a = bild("armpuffar"); m = hel(a, k=2); lab, n = ndimage.label(m); q = np.asarray(ut(a, slut(lab == 1) | slut(lab == 2))[0]); spara(ihop(q), "armpuffar/cut/armpuffar.png")
def ihop(q):      # puffarna låg isär i bilden: den högra läggs lite in bakom den vänstra, så att paret blir en sak i klöven
    lab, n = ndimage.label(q[..., 3] > 0); mitt = [ndimage.center_of_mass(lab == i)[1] if (lab == i).sum() > 9999 else 1e9 for i in range(1, n + 1)]; v, h = 1 + np.argsort(mitt)[:2]
    del_ = lambda i: Image.fromarray(np.where((lab == i)[..., None], q, 0).astype(np.uint8)); bh = np.nonzero((lab == h).any(0))[0]; dx = int(np.nonzero((lab == v).any(0))[0].max() - bh.min() - 0.13 * (bh.max() - bh.min()))
    ny = Image.new("RGBA", (q.shape[1], q.shape[0]), (0, 0, 0, 0)); ny.alpha_composite(del_(h).transform(ny.size, Image.AFFINE, (1, 0, -dx, 0, 1, 0))); ny.alpha_composite(del_(v)); return ny.crop(ny.getbbox())
def puff():      # utan ventilen: raderna där den sitter blandas ur raden ovanför och raden under, bara längst till höger
    a = bild("armpuffar", "puff"); m = hel(a); y, x = np.nonzero(m); x0, x1, y0, y1 = x.min(), x.max(), y.min(), y.max(); h = y1 - y0; u, n, k = y0 + int(.42 * h), y0 + int(.585 * h), x0 + int(.86 * (x1 - x0))
    f = np.linspace(0, 1, n - u)[:, None, None]; a[u:n, k:] = a[u, k:] * (1 - f) + a[n, k:] * f; spara(ut(a, slut(hel(a)))[0], "armpuffar/cut/puff.png")
def alligator(): a = bild("alligator-gummi"); spara(ut(a, hel(a))[0], "alligator-gummi/cut/alligator-gummi.png")
def luftmadrass(): a = bild("luftmadrass"); spara(ut(a, hel(a, 9))[0], "luftmadrass/cut/luftmadrass.png")
def anka(): a = bild("anka-uppblasbar"); spara(ut(a, hel(a))[0], "anka-uppblasbar/cut/anka-uppblasbar.png")
def armband():      # kulorna hittas på färgen, och bara det stora hålet i mitten förblir öppet
    a = bild("armband"); m = storst(ndimage.binary_closing(a.max(2) - a.min(2) > 30, iterations=5), 1); full = ndimage.binary_fill_holes(m); lab, n = ndimage.label(full & ~m)
    spara(ut(a, full & (lab != 1 + np.argmax(ndimage.sum(full, lab, range(1, n + 1)))))[0], "armband/cut/armband.png")
for f in (armpuffar, puff, alligator, luftmadrass, anka, armband):
    if not bara or f.__name__ in bara: f()
