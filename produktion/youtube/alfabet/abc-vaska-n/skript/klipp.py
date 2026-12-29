#!/usr/bin/env python3
"""Sakerna till ABC väska N ur Flow-bilderna (assets/rekvisita/<sak>/original/), med D:s klippverktyg: teckningen hittas på färgen
och får en ny vit kant på 1 % av höjden. Nappen blir två filer: från sidan och framifrån (i munnen).

  uv run --with pillow --with numpy --with scipy produktion/youtube/alfabet/abc-vaska-n/skript/klipp.py [napp nasduk …]
"""
import sys
from pathlib import Path
import numpy as np
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).resolve().parents[2] / "abc-vaska-d/skript"))
from klipp import farg, las, spara, storst, ut

def oppna(im, kant):
    """hålen genom saken (ringen) blir genomskinliga, med samma vita kant inåt"""
    q = np.asarray(im).copy(); f = q[..., :3].astype(int); vit = (q[..., 3] > 250) & (f.min(2) > 205) & (f.max(2) - f.min(2) < 22); lab, n = ndimage.label(ndimage.binary_opening(vit, iterations=6))
    for i in range(1, n + 1):
        m = lab == i
        if m.sum() > 1500 and q[..., 3][ndimage.binary_dilation(m, iterations=14)].min() > 0:      # bara hål som inte är ytterkanten
            m = ndimage.binary_closing(np.pad(m, 20), iterations=16)[20:-20, 20:-20]; q[..., :3][m] = 255; q[..., 3] = (255 * (1 - np.clip(ndimage.distance_transform_edt(m) - kant, 0, 1))).clip(0, q[..., 3])
    from PIL import Image; return Image.fromarray(q)
def napp():
    a = las("napp/original/napp-1.jpeg"); lab, _ = ndimage.label(storst(farg(a), 2)); v, h = np.argsort([np.nonzero(lab == i)[1].mean() for i in (1, 2)]) + 1
    for i, n in ((v, "napp"), (h, "napp-fram")):
        im, _ = ut(a, lab == i); spara(oppna(im, 4), f"napp/cut/{n}.png")
def nasduk(): a = las("nasduk/original/nasduk-1.jpeg"); spara(ut(a, storst(farg(a, 16)))[0], "nasduk/cut/nasduk.png")
def noshorning():
    """Flow ritade ett veck tvärs över ansiktet, där ögonen ska sitta: det suddas"""
    a = las("gosedjur-noshorning/original/gosedjur-noshorning-1.jpeg"); m = storst(farg(a)); Y0, Y1, X0, X1 = 384, 478, 330, 690
    horn = ndimage.binary_dilation(ndimage.binary_opening(a[..., 0] > a[..., 2] + 6, iterations=2), iterations=9); mjuk = ndimage.gaussian_filter(a, (5, 14, 0)); u = np.linspace(0, 1, Y1 - Y0)[:, None, None]
    lugn = mjuk[Y0 - 1, X0:X1][None] * (1 - u) + mjuk[Y1, X0:X1][None] * u; g = a[290:290 + Y1 - Y0, X0:X1].mean(2); lugn = lugn + np.clip(g - ndimage.gaussian_filter(g, 4), -9, 9)[..., None]
    k = np.zeros((1024, 1024)); k[Y0:Y1, X0:X1] = 1; k[horn] = 0; k = ndimage.gaussian_filter(k, 3)[Y0:Y1, X0:X1, None]; b = a.copy(); b[Y0:Y1, X0:X1] = a[Y0:Y1, X0:X1] * (1 - k) + lugn * k
    spara(ut(b.clip(0, 255), m)[0], "gosedjur-noshorning/cut/gosedjur-noshorning.png")
def ta(n, t): a = las(f"{n}/original/{n}-{t}.jpeg"); spara(ut(a, storst(farg(a)))[0], f"{n}/cut/{n}.png")
VALDA = {"nudlar-skal": 1, "nattlampa": 1, "sangbord": 1}

if __name__ == "__main__":
    for n in sys.argv[1:] or ["napp", "nasduk", "noshorning", *VALDA]: globals()[n]() if n in globals() else ta(n, VALDA[n])
