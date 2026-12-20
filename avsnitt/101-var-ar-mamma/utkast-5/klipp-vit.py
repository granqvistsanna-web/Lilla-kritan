"""Klipper ut en Flow-bild på vit botten (TUSCH_MALAD, scenprov.rs): bara det vita som hänger ihop med bildens kant blir genomskinligt,
så att vitt inuti (vattenfallet) står kvar. Mjuk kant ur avståndet till vitt, beskärs till innehållet, och en vit kopia (-vit.png)
med samma alfa till maskerna i 3D.
uv run --with pillow --with numpy klipp-vit.py in.jpeg ut.png [--ingen-beskarning]"""
import sys, numpy as np
from PIL import Image, ImageDraw, ImageFilter
a = sys.argv
inn, ut = a[1], a[2]
im = Image.open(inn).convert('RGB')
c = np.asarray(im, float) / 255.
d = np.sqrt(((1 - c) ** 2).sum(-1))
nara_vit = Image.fromarray(((d < 0.13) * 255).astype(np.uint8)).copy()   # copy: fromarray ger en låst bild som floodfill inte ändrar
# fyll det vita från kanten (värde 128), punkt för punkt längs kanten
w, h = nara_vit.size
for x, y in [(x, 0) for x in range(0, w, 40)] + [(x, h - 1) for x in range(0, w, 40)] + [(0, y) for y in range(0, h, 40)] + [(w - 1, y) for y in range(0, h, 40)]:
    if nara_vit.getpixel((x, y)) == 255: ImageDraw.floodfill(nara_vit, (x, y), 128)
ute = Image.fromarray(((np.asarray(nara_vit) == 128) * 255).astype(np.uint8)).filter(ImageFilter.MaxFilter(5))
ute = np.asarray(ute, float) / 255.
mjuk = np.clip((d - 0.05) / 0.12, 0, 1)
al = np.where(ute > 0.5, mjuk, 1.)
al = np.asarray(Image.fromarray((al * 255).astype(np.uint8)).filter(ImageFilter.GaussianBlur(0.8)), float) / 255.
# kantens färg utan det vita: blandningen med vitt räknas bort (annars blir tunna blad bleka med en ljus ring)
ren = np.where(al[..., None] > 0.02, (c - (1 - al[..., None])) / np.maximum(al[..., None], 0.02), c)
ren = np.where((ute > 0.5)[..., None], np.clip(ren, 0, 1), c)
rgba = np.dstack([ren, al])
if '--ingen-beskarning' not in a:
    ys, xs = np.where(al > 0.05)
    rgba = rgba[max(ys.min() - 4, 0):ys.max() + 5, max(xs.min() - 4, 0):xs.max() + 5]
Image.fromarray((rgba * 255).astype(np.uint8), 'RGBA').save(ut)
vit = rgba.copy(); vit[..., :3] = 1.
Image.fromarray((vit * 255).astype(np.uint8), 'RGBA').save(ut.replace('.png', '-vit.png'))
print(ut, rgba.shape[1], 'x', rgba.shape[0])
