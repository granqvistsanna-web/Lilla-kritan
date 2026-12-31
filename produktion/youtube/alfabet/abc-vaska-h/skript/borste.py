"""Hårborsten ur Flow-bilden (harborste-3.jpeg): ren form och jämn vit kant. Kör: uv run --with pillow --with numpy --with scipy --with opencv-python-headless skript/borste.py <repots rot>"""
import sys, numpy as np, cv2
from PIL import Image
from scipy import ndimage
D = sys.argv[1] + "/assets/rekvisita/harborste/"
g = np.asarray(Image.open(D + "original/harborste-3.jpeg").convert("RGB")).astype(np.float32); k = 1420 / 2400; g = cv2.resize(g, None, fx=k, fy=k, interpolation=cv2.INTER_AREA) if g.shape[1] != 1420 else g
sat = g.max(-1) - g.min(-1); m = sat > 26; m = ndimage.binary_opening(m, iterations=1); l, n = ndimage.label(ndimage.binary_dilation(m, iterations=2)); m &= l == 1 + np.argmax(ndimage.sum(m, l, range(1, n + 1)))
m = np.pad(m, 40); g = np.pad(g, ((40, 40), (40, 40), (0, 0)), mode="edge"); d = ndimage.distance_transform_edt(~m); hel = ndimage.binary_closing(np.pad(ndimage.binary_fill_holes(d < 11), 20), iterations=12)[20:-20, 20:-20]      # vit kant 11 px, mellanrummen mellan borsten fylls med vitt
hel = cv2.GaussianBlur(hel.astype(np.float32), (0, 0), 4) > .5
al = cv2.GaussianBlur(m.astype(np.float32), (0, 0), .8); inn = ndimage.binary_erosion(m, iterations=2); _, (iy, ix) = ndimage.distance_transform_edt(~inn, return_indices=True); f = np.where(inn[..., None], g, g[iy, ix])
A = cv2.GaussianBlur(hel.astype(np.float32), (0, 0), .9); rgb = f * al[..., None] + 255 * (1 - al[..., None])
im = Image.fromarray(np.dstack([rgb, 255 * A]).round().clip(0, 255).astype(np.uint8)); im = im.crop(im.getbbox()); im.save(D + "cut/harborste-2.png"); print(im.size, "bredd 710 ger höjd", round(710 * im.height / im.width))
