"""Ålens bild på klossen: böjer den raka ålen (al-lang.png) i en S-kurva -> cut/al-slingrar.png. Samma ål som simmar i filmen.
Kör från repots rot: python3 produktion/youtube/alfabet/abc-aa-recept-3/al-kloss.py  (skriver ut måtten och ögats och munnens lägen till index.html)"""
import numpy as np
from PIL import Image
from scipy.spatial import cKDTree
from scipy.ndimage import map_coordinates
D = 'assets/rekvisita/al-abc/cut/'
T = np.array(Image.open(D + 'al-lang.png').convert('RGBA')).astype(float); T[..., :3] *= T[..., 3:] / 255
MY, HUV, ST = 125, 240, 1.1                       # som AT i index.html
s = np.arange(-30, HUV + (T.shape[1] - HUV) * ST + 30, 1.0)
mj = np.clip((s - 60) / 260, 0, 1); mj = mj * mj * (3 - 2 * mj)
v = 1.12 * mj * np.sin(2 * np.pi * (s - 60) / 940)
x, y = np.cumsum(np.cos(v)), np.cumsum(np.sin(v)); x -= x.min() - 160; y -= y.min() - 160
W, H = int(x.max() + 160), int(y.max() + 160)
Y, X = np.mgrid[0:H, 0:W]; P = np.stack([X.ravel(), Y.ravel()], 1); _, i = cKDTree(np.stack([x, y], 1)).query(P)
n = (P[:, 0] - x[i]) * -np.sin(v[i]) + (P[:, 1] - y[i]) * np.cos(v[i]); l = (P[:, 0] - x[i]) * np.cos(v[i]) + (P[:, 1] - y[i]) * np.sin(v[i])
si = s[i] + l; u = np.where(si < HUV, si, HUV + (si - HUV) / ST)
ut = np.stack([map_coordinates(T[..., c], [n + MY, u], order=1, cval=0) for c in range(4)], -1).reshape(H, W, 4)
ut[..., :3] = np.where(ut[..., 3:] > 0, ut[..., :3] * 255 / np.maximum(ut[..., 3:], 1), 0)
im = Image.fromarray(ut.clip(0, 255).astype('uint8')); b = im.getbbox(); im = im.crop(b); im.save(D + 'al-slingrar.png')
def p(u, w): j = np.argmin(abs(s - u)); return [round(float(x[j] - np.sin(v[j]) * (w - MY) - b[0])), round(float(y[j] + np.cos(v[j]) * (w - MY) - b[1]))]
print('storlek', im.size, 'öga', p(98, 100), 'mun', p(40, 160), p(78, 188), p(118, 166))
