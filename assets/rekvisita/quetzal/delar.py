# Quetzalens stjärt som egen del bakom kroppen (Kritans ABC Q: stjärten sveper och kittlar quokkan). Kör i mappen; originalet cut/quetzal.png är orört.
# Snittet följer kroppens rundning vid stjärtroten. Stjärten får en lång rot in under kroppen i sin egen gröna krita, så att inget glapp syns när den vrids (±5°).
import numpy as np
from PIL import Image, ImageDraw
a = np.asarray(Image.open('cut/quetzal.png').convert('RGBA')).astype(float); h, w = a.shape[:2]
m = Image.new('L', (w, h)); d = ImageDraw.Draw(m)
d.polygon([(468, 505), (452, 531), (430, 555), (407, 571), (380, 640), (400, 822), (810, 822), (810, 560), (600, 560)], fill=255)   # stjärten: utanför kroppens kant
sn = np.asarray(m) > 128
kropp, stj = a.copy(), a.copy(); kropp[sn, 3] = 0; stj[~sn, 3] = 0
yy, xx = np.mgrid[:h, :w].astype(float); p, q = np.array([438., 545.]), np.array([385., 470.]); v = q - p
t = np.clip(((xx - p[0]) * v[0] + (yy - p[1]) * v[1]) / (v @ v), 0, 1); dr = np.hypot(xx - (p[0] + t * v[0]), yy - (p[1] + t * v[1])); rot = dr < 33
vit = (dr < 62) & (stj[..., 3] < 128) & (a[..., 3] > 128); stj[vit] = (255, 255, 255, 255)   # vit kant runt roten, annars syns en springa i den vita kanten
ren = a[430:470, 400:440, :3]; r = np.concatenate([ren, ren[::-1]], 0); r = np.concatenate([r, r[:, ::-1]], 1); k = np.tile(r, (h // 80 + 1, w // 80 + 1, 1))[:h, :w]
ny = rot & (vit | (stj[..., 3] < 128)) & (a[..., 3] > 0); stj[ny, :3] = k[ny]; stj[ny, 3] = 255
for n, b in (('kropp', kropp), ('stjart', stj)): Image.fromarray(b.clip(0, 255).astype(np.uint8)).save(f'cut/quetzal-{n}.png', optimize=True)
