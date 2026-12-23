"""Älgens svans (2026-12-23): kort, knubbig och brun som en droppe, i kroppens egen krita, med lång rundad rot in under
kroppen, mörk kritkontur och samma vita kant som de andra delarna. Ingen genererad bild: färgen och kornet är en ruta ur ella-body.png.
Kör: python3 skript/svans.py (skriver cut-tunn/ella-tail.png och, med kritskugga.py:s mjuka skuggor, cut-krita/ella-tail.png)."""
import numpy as np
from pathlib import Path
from PIL import Image
from scipy.ndimage import gaussian_filter, distance_transform_edt
from kritskugga import jobb
H = Path(__file__).parent.parent; N = 1024
yy, xx = np.mgrid[0:N, 0:N].astype(float)
ROT, V = np.array([655., 668.]), np.radians(31)                       # rotens mitt och svansens riktning (31 grader under vågrätt, rakt ut ur kroppens kant)
u = (xx - ROT[0]) * np.cos(V) + (yy - ROT[1]) * np.sin(V); v = -(xx - ROT[0]) * np.sin(V) + (yy - ROT[1]) * np.cos(V)
def cirkel(cu, cv, r): return r - np.hypot(u - cu, v - cv)
def kon(u0, r0, u1, r1):                                              # rundad kon mellan två cirklar
    k = np.clip((u - u0) / (u1 - u0), 0, 1); return r0 + (r1 - r0) * k - np.hypot(u - (u0 + (u1 - u0) * k), v)
# rot -> knubbig droppe som smalnar av till en mjuk spets, lite böjd nedåt (inga knölar i spetsen: då ser den ut som en tass)
v = v - 12 * np.clip((u - 110) / 70, 0, 1) ** 2
d = np.maximum.reduce([kon(0, 24, 85, 25), kon(85, 25, 126, 33), kon(126, 33, 180, 10)])
d = gaussian_filter(d, 4) + gaussian_filter(np.random.default_rng(11).normal(size=(N, N)), 3.5) * 5      # lite skakig kritkant
inne = distance_transform_edt(d > 0)
b = np.asarray(Image.open(H / 'cut-tunn/ella-body.png').convert('RGB')).astype(float)
ruta = b[545:655, 268:344]; ruta = np.block([[[ruta], [ruta[:, ::-1]]], [[ruta[::-1]], [ruta[::-1, ::-1]]]])      # ren brun krita, speglad så att den går ihop
farg = np.tile(ruta, (N // ruta.shape[0] + 1, N // ruta.shape[1] + 1, 1))[:N, :N]
korn = gaussian_filter(np.random.default_rng(4).random((N, N)), 1.0); korn = (korn - korn.mean()) / korn.std()
kant = np.clip((8.5 + 1.3 * korn - inne) / 2.0, 0, 1) * np.clip((u - 55) / 25, 0, 1)                         # konturen, inte på roten
KONTUR = np.array([116., 52., 34.])
farg = farg * (1 - 0.8 * kant[..., None]) + KONTUR * 0.8 * kant[..., None]
for cv, a, z in ((-10, 112, 150), (4, 104, 164), (16, 118, 152)):       # tre mjuka kritstreck längs svansen
    s = np.clip((2.4 + 0.8 * korn - np.abs(v - cv * (1 - 0.5 * np.clip((u - 120) / 60, 0, 1)))) / 1.5, 0, 1) * ((u > a) & (u < z))
    farg = farg * (1 - 0.45 * s[..., None]) + KONTUR * 0.45 * s[..., None]
ut = distance_transform_edt(d <= 0); KANT = 6.5
al = np.clip(KANT + 0.5 - gaussian_filter(ut, 1.2), 0, 1); f = np.clip(gaussian_filter((d > 0).astype(float), 0.7), 0, 1)[..., None]
Image.fromarray(np.dstack([farg * f + 255 * (1 - f), al * 255]).clip(0, 255).astype('uint8')).save(H / 'cut-tunn/ella-tail.png')
jobb('ella-tail')
