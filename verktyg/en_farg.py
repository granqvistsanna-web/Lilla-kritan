"""Målar om en del av ett urklipp till EN kritfärg och behåller kritans streck (Sanna 2026-12-15: "a bit more one color or simple").
  uv run --with pillow --with numpy --with scipy python3 verktyg/en_farg.py in.png ut.png '#FFD23F' y0 y1 ['#E9332B' y0 y1 …]
Allt som inte är vit kant mellan raderna y0 och y1 (i andelar av höjden) får färgen. Brunt (master, korgar) lämnas om raden slutar med 'b'."""
import sys, numpy as np
from PIL import Image
from scipy import ndimage as nd
src, dst, *reg = sys.argv[1:]
im = np.array(Image.open(src).convert('RGBA')).astype(float); a = im[..., 3] > 128; rgb = im[..., :3]; H = len(im)
hsv = np.array(Image.fromarray(rgb.astype(np.uint8)).convert('HSV')).astype(float)
ute = ~a; vit = (rgb.min(2) > 246) & a; farg = a & ~vit
brun = (hsv[..., 0] > 12) & (hsv[..., 0] < 30) & (hsv[..., 1] > 70) & (hsv[..., 2] < 215)
brun = nd.binary_opening(brun, iterations=4); brun = nd.binary_dilation(brun, iterations=8)
L = rgb @ [.3, .59, .11]
for i in range(0, len(reg), 3):
    f = np.array([int(reg[i][j:j + 2], 16) for j in (1, 3, 5)], float); y0 = float(reg[i + 1]); y1 = reg[i + 2]; b = y1.endswith('b'); y1 = float(y1.rstrip('b'))
    m = farg.copy(); m[:int(y0 * H)] = False; m[int(y1 * H):] = False
    if b: m &= ~brun
    w = m.astype(float); med = nd.gaussian_filter(L * w, 9) / np.maximum(nd.gaussian_filter(w, 9), 1e-3)
    d = np.clip(L - med, -26, 22) * 0.9                                     # kritans streck
    inne = nd.distance_transform_edt(nd.binary_closing(m, iterations=6)); kant = np.exp(-inne / 16) * 20   # lite mörkare mot kanten, som kritan
    ny = np.clip(f + (d - kant)[..., None], 0, 255); rgb[m] = ny[m]
im[..., :3] = rgb; Image.fromarray(im.astype(np.uint8)).save(dst)
