#!/usr/bin/env python3
"""Klipper röda veteranbilen (074) i lager ur EN bild, som v2-bilen (stil/art-direction-v2.md, "Fordon"):
  cut/bil-bak.png   hela bilen (kanten redan lagd och tunnad), utan hjulens däck
  cut/bil-fram.png  allt utom karets öppning: det gräddvita inuti och den bortre kanten ovanför
  cut/hjul-fram.png, cut/hjul-bak.png   däcken som cirklar (en roterad cirkel täcker samma pixlar)
Ingen ratt (Sanna 2026-12-06). Skriver måtten till cut/matt.json (hjulens mitt och radie, karet, marken).

  python3 assets/rekvisita/bil-rod-veteran/klipp.py            # ur bil-rod-veteran.png (urklippt med egen_kant.py + tunn_kant.py)
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

HAR = Path(__file__).parent
im = np.array(Image.open(HAR / "bil-rod-veteran.png").convert("RGBA"))
rgb, al = im[..., :3].astype(int), im[..., 3] > 128
H, W = al.shape
ys, xs = np.nonzero(al)
topp, botten = ys.min(), ys.max()

# däcken: de två största svarta ytorna i nedre halvan (reservhjulet bak ligger högre och är smalare)
svart = al & (rgb.max(2) < 95)
lab, n = ndimage.label(ndimage.binary_closing(svart, iterations=4))
ytor = []
for i in range(1, n + 1):
    m = lab == i
    if m.sum() < 0.004 * H * W: continue
    y, x = np.nonzero(m)
    b, h = x.max() - x.min(), y.max() - y.min()
    if abs(b - h) < 0.12 * b and y.mean() > (topp + botten) / 2:   # rund och långt ner
        ytor.append(((x.max() + x.min()) / 2, (y.max() + y.min()) / 2, (b + h) / 4 - 9))   # lite innanför däckets kant, så att stänkskärmen inte följer med runt
ytor.sort()
assert len(ytor) == 2, f"hittade {len(ytor)} hjul"
bak, fram = ytor   # bilen är vänd åt höger: bakhjulet till vänster

# karet: den gräddvita ytan i övre halvan (stänkskärmarna är också gräddvita men ligger lägre)
gradde = al & (rgb[..., 0] > 225) & (rgb[..., 1] > 190) & (rgb[..., 2] > 165) & ~((rgb.min(2) > 236) & (rgb.max(2) - rgb.min(2) < 14))
lab, n = ndimage.label(ndimage.binary_opening(gradde, iterations=3))
kar, basta = None, 0
for i in range(1, n + 1):
    m = lab == i; y = np.nonzero(m)[0]
    if y.mean() < (topp + botten) / 2 and m.sum() > basta: kar, basta = m, m.sum()
kar = ndimage.binary_fill_holes(ndimage.binary_closing(kar, iterations=6))
ky, kx = np.nonzero(kar)
oppning = np.zeros_like(al)
for x in range(kx.min(), kx.max() + 1):
    kol = np.nonzero(kar[:, x])[0]
    if len(kol): oppning[:kol.max() + 1, x] = True     # det gräddvita och allt ovanför det (den bortre kanten)

yy, xx = np.mgrid[:H, :W]
def hjul(c): return (xx - c[0]) ** 2 + (yy - c[1]) ** 2 <= c[2] ** 2
ut = HAR / "cut"; ut.mkdir(exist_ok=True)
def spara(namn, mask):
    a = im.copy(); a[~mask] = 0; Image.fromarray(a).save(ut / namn)   # allt utanför lagret töms, så filerna blir små
spara("hjul-bak.png", hjul(bak)); spara("hjul-fram.png", hjul(fram))
spara("bil-bak.png", al)
spara("bil-fram.png", al & ~oppning)
matt = {"w": W, "h": H, "hjul": [[round(fram[0], 1), round(fram[1], 1)], [round(bak[0], 1), round(bak[1], 1)]], "hjulR": round((fram[2] + bak[2]) / 2, 1),
        "mark": round(max(fram[1] + fram[2], bak[1] + bak[2]), 1), "mitt": round((fram[0] + bak[0]) / 2, 1),
        "kar": [int(kx.min()), int(ky.min()), int(kx.max()), int(ky.max())], "bild": [int(xs.min()), int(topp), int(xs.max()), int(botten)]}
(ut / "matt.json").write_text(json.dumps(matt, indent=1) + "\n")
print(json.dumps(matt))
