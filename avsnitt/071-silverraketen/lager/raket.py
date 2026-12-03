"""Silverraketen (Sannas B) som urklipp med vit kant enligt vita-kanter, och ett hål där fönstret är.
Kanten räknas om till N px runt färgen (1 % av raketens höjd, kant.js lägger på 3 px i scenen). Kritkornet och blänken
i silvret behålls (tunn_kant.py skulle göra de vita blänken grå). Fönstret blir genomskinligt, så att den solgula insidan
och katten ritas bakom raketen.
  python3 avsnitt/071-silverraketen/lager/raket.py          # silverraketen
  python3 avsnitt/071-silverraketen/lager/raket.py hund     # hundens raket (Silverracet 2026-12-03): samma form, mörkare stålsilver med ljusa silverfenor
Skriver assets/rekvisita/silverraketen/cut/raket.png (hund: assets/rekvisita/hundraketen/cut/raket.png) och raket.json (mått i bildens pixlar: fönstrets mitt och radie,
munstycket där röken kommer ut, fyllningens mitt)."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

ROT = Path(__file__).resolve().parents[3]
SRC = ROT / 'assets/rekvisita/silverraketen/original/raket-sleek-utan-glitter-3.jpeg'   # sleek, utan glitter (Sanna 2026-12-03 "Use version 3"); förut raket-b-sanna.jpg (aldre/raket-agg.png)
HUND = sys.argv[1:] == ['hund']
UT = ROT / f"assets/rekvisita/{'hundraketen' if HUND else 'silverraketen'}/cut"; UT.mkdir(parents=True, exist_ok=True)

_im = Image.open(SRC).convert('RGB')
if _im.height > 1200: _im = _im.resize((round(_im.width * 866 / _im.height), 866), Image.LANCZOS)   # Flow 2K: samma storlek som förut (raketen ca 825 px hög), så att scenernas skalor gäller
rgb = np.asarray(_im).astype(float)
# helt i silver (Sanna 2026-12-02: "use fully silver rocket without red"): nosen och fenorna, som är korallröda i bilden, får
# en lite mörkare silverton. Ljusheten (kornet, skuggorna, linjerna) behålls, bara färgen byts. Mjuk mask efter hur röd pixeln är.
r_, g_, b_ = rgb[..., 0], rgb[..., 1], rgb[..., 2]
rod = np.clip((r_ - np.maximum(g_, b_) - 2) / 18, 0, 1)
lum = 0.3 * r_ + 0.59 * g_ + 0.11 * b_
ref = np.median(lum[rod > 0.9]) if (rod > 0.9).any() else 1.0   # den sleeka raketen har ingen röd färg
SILVER = np.array([170, 179, 194])                                     # en aning mörkare än skrovet, så att nos och fenor syns
ny = np.clip(SILVER * (lum / ref)[..., None], 0, 255)
if HUND:   # två silverraketer i olika toner (Sanna 2026-12-03: "maybe 2 silver rockets? a bit different shades"; turkos förut, aldre/raket-turkos.png):
    # hundens skrov är ett mörkare, blåare stålsilver, och nosen och fenorna ljust silver, alltså omvänt mot kattens raket, så att de skiljs åt
    mn0, sat0 = rgb.min(2), rgb.max(2) - rgb.min(2)
    gra = np.clip((40 - sat0) / 20, 0, 1) * (mn0 < 226) * (1 - rod)
    STAL, LJUS = np.array([146, 160, 184]), np.array([214, 220, 230])
    skrov = np.clip(STAL * (lum / np.median(lum[gra > 0.9]))[..., None], 0, 255)
    ljus = np.clip(LJUS * (lum / ref)[..., None], 0, 255)
    rgb = rgb * (1 - gra[..., None] - rod[..., None]) + skrov * gra[..., None] + ljus * rod[..., None]
else:
    rgb = rgb * (1 - rod[..., None]) + np.nan_to_num(ny) * rod[..., None]
mn, sat = rgb.min(2), rgb.max(2) - rgb.min(2)
vit = (mn > 228) & (sat < 22)
farg = ndimage.binary_opening(~vit, iterations=1)
lab, n = ndimage.label(farg); s = ndimage.sum(farg, lab, range(1, n + 1))
farg = np.isin(lab, 1 + np.nonzero(s > 0.01 * s.max())[0])           # bort med klipplinjen och prickar
fyll = ndimage.binary_fill_holes(ndimage.binary_closing(farg, iterations=6)) | farg

# fönstret: den vita skivan i mitten (flood från fönstrets mitt)
H, W = mn.shape; cx = W // 2
# den största vita ytan som inte når bildkanten (bakgrunden gör det)
lab2, n2 = ndimage.label(vit); kant_lab = set(np.unique(np.r_[lab2[0], lab2[-1], lab2[:, 0], lab2[:, -1]]))
storlek = ndimage.sum(vit, lab2, range(1, n2 + 1)); kand = [(storlek[i - 1], i) for i in range(1, n2 + 1) if i not in kant_lab]
fonster = lab2 == max(kand)[1]
fy, fx = np.nonzero(fonster); fm = [float(fx.mean()), float(fy.mean())]; fr = float(np.sqrt(fonster.sum() / np.pi))

hojd = np.nonzero(fyll.any(1))[0]; N = round(0.01 * (hojd[-1] - hojd[0]))
k = 4
jamn = ndimage.gaussian_filter(fyll.astype(float), 1.5)
stor = np.asarray(Image.fromarray((jamn * 255).astype(np.uint8)).resize((W * k, H * k), Image.BILINEAR)) > 127
d = ndimage.distance_transform_edt(~stor) / k
ner = lambda m: m.reshape(H, k, W, k).mean((1, 3))
inne, alfa = ner(stor), ner(d <= N)
# färgen: originalet inne i fyllningen, vitt i kanten
ut = rgb * inne[..., None] + 255 * (1 - inne[..., None])
# hålet i fönstret: mjuk kant på 1,5 px, en pixel in under den grå ringen så att ingen vit skarv syns
hal = ndimage.gaussian_filter(ndimage.binary_dilation(fonster, iterations=2).astype(float), 0.8)
alfa = alfa * (1 - hal)
bild = Image.fromarray(np.dstack([ut.clip(0, 255), alfa * 255]).astype(np.uint8))
bb = bild.getbbox(); bild = bild.crop(bb); bild.save(UT / 'raket.png', optimize=True)

# munstycket: mitten av den grå foten längst ner mellan fenorna
fot_y = max(y for y in range(H) if fyll[y, cx]) - bb[1]
yy, xx = np.nonzero(fyll); mitt = [float(xx.mean() - bb[0]), float(yy.mean() - bb[1])]
json.dump({'w': bild.width, 'h': bild.height, 'kant': N, 'fonster': [round(fm[0] - bb[0], 1), round(fm[1] - bb[1], 1)], 'fonsterR': round(fr, 1),
           'munstycke': [cx - bb[0], fot_y], 'mitt': [round(v, 1) for v in mitt]}, open(UT / 'raket.json', 'w'), indent=1)
print(UT / 'raket.png', bild.size, 'kant', N, 'fönster', fm, fr)
