#!/usr/bin/env python3
"""Klipper bokstavsvagnen (074) i lager ur EN bild, som röda veteranbilen (assets/rekvisita/bil-rod-veteran/klipp.py):
  cut/vagn.png                 hela vagnen (kanten redan lagd och tunnad)
  cut/hjul-fram.png, cut/hjul-bak.png   däcken som cirklar (en roterad cirkel täcker samma pixlar)
Ingen frampanel: bokstaven står bakom hela vagnen, och sidan döljer bokstavens fot.
Skriver måtten till cut/matt.json (hjulens mitt och radie, marken, den röda lådan, dragstången).

  python3 assets/rekvisita/bokstavsvagn/klipp.py     # ur bokstavsvagn.png (urklippt med egen_kant.py + tunn_kant.py)
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).parent
im = np.array(Image.open(HAR / "bokstavsvagn.png").convert("RGBA"))
# Dragstången förlängs LANG px, så att den första vagnens stång når fram till bilens bakre stänkskärm i scenen (bilens reservhjul
# sticker ut högre upp, så vagnen kan inte stå närmare). Bara stången finns i kolumnerna STANG (mätt), och de sträcks ut.
# Mellan vagnarna ligger stångens längre del bakom nästa vagn.
STANG, LANG = (1735, 1800), 1254
bit = Image.fromarray(im[:, STANG[0]:STANG[1]]).resize((STANG[1] - STANG[0] + LANG, im.shape[0]), Image.LANCZOS)
im = np.concatenate([im[:, :STANG[0]], np.array(bit), im[:, STANG[1]:]], axis=1)
rgb, al = im[..., :3].astype(int), im[..., 3] > 128
H, W = al.shape
ys, xs = np.nonzero(al)
topp, botten = ys.min(), ys.max()

# däcken: de två största runda svarta ytorna
svart = al & (rgb.max(2) < 95)
lab, n = ndimage.label(ndimage.binary_closing(svart, iterations=4))
ytor = []
for i in range(1, n + 1):
    m = lab == i
    if m.sum() < 0.004 * H * W: continue
    y, x = np.nonzero(m)
    b, h = x.max() - x.min(), y.max() - y.min()
    if abs(b - h) < 0.12 * b:
        ytor.append(((x.max() + x.min()) / 2, (y.max() + y.min()) / 2, (b + h) / 4 - 9))   # lite innanför däckets kant, så att stänkskärmen inte följer med
ytor.sort()
assert len(ytor) == 2, f"hittade {len(ytor)} hjul"
bak, fram = ytor   # dragstången pekar åt höger, mot bilen: framhjulet till höger

# fyllningen (allt som inte är kantens vita) och den röda lådans överkant
vit = (rgb.min(2) > 228) & ((rgb.max(2) - rgb.min(2)) < 22)
f = al & ~vit
fy, fx = np.nonzero(f)
rod = f & (rgb[..., 0] > 150) & (rgb[..., 1] < 120)
ry, rx = np.nonzero(rod)
# dragstången: grå, omättad, till höger om den röda lådan
gra = f & (rgb.max(2) - rgb.min(2) < 25) & (rgb.min(2) > 120) & (np.arange(W)[None, :] > rx.max() + 20)
gy, gx = np.nonzero(gra)

yy, xx = np.mgrid[:H, :W]
def hjul(c): return (xx - c[0]) ** 2 + (yy - c[1]) ** 2 <= c[2] ** 2
ut = HAR / "cut"; ut.mkdir(exist_ok=True)
def spara(namn, mask):
    a = im.copy(); a[~mask] = 0; Image.fromarray(a).save(ut / namn)
spara("hjul-bak.png", hjul(bak)); spara("hjul-fram.png", hjul(fram))
spara("vagn.png", al)
matt = {"w": W, "h": H, "hjul": [[round(fram[0], 1), round(fram[1], 1)], [round(bak[0], 1), round(bak[1], 1)]], "hjulR": round((fram[2] + bak[2]) / 2, 1),
        "mark": round(max(fram[1] + fram[2], bak[1] + bak[2]), 1),
        "lada": [int(rx.min()), int(ry.min()), int(rx.max()), int(ry.max())],          # den röda lådan
        "drag": [int(gx.min()), int(gy.min()), int(gx.max()), int(gy.max())],           # dragstången
        "bild": [int(xs.min()), int(topp), int(xs.max()), int(botten)]}
(ut / "matt.json").write_text(json.dumps(matt, indent=1) + "\n")
print(json.dumps(matt))
