# Sälens delar ur Sannas valda bild (original/salen-3.jpeg), utan ny bild ur Flow: framfenorna klipps bort längs kroppens egen
# kontur (en mjuk kurva genom kanten ovanför och under fenorna), bakfenorna sitter kvar på kroppen (som valens stjärtfena).
# Hela figuren skalas 1,17 så att den fyller 1024-rutan som de andra (topp 185, fötter 932, mitten 512).
# Kör från repots rot; sedan armar_uvw.py (fenorna), tunn_kant 10 / 6,5 och klapparm.py. Se prompter.md.
import json, sys
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0, 'verktyg'); import tunn_kant
M = 'assets/karaktarer/salen-selma/premium'; K = 1.17
src = Image.open(f'{M}/original/selma-faceless.jpg').convert('RGB')
im = src.transform((1024, 1024), Image.AFFINE, (1/K, 0, 508 - 512/K, 0, 1/K, 828 - 932/K), Image.BICUBIC, fillcolor=(255, 255, 255))
a = np.asarray(im).astype(int)
bla = a[..., 2] - a[..., 0] > 18
hel = ndimage.binary_fill_holes(ndimage.binary_closing(bla, iterations=3))
lab, n = ndimage.label(hel); s = ndimage.sum(hel, lab, range(1, n + 1)); hel = lab == 1 + np.argmax(s)
hel = ndimage.binary_opening(hel, iterations=3)
# kroppens kant utan fenor
rader = np.array([y for y in list(range(400, 512, 4)) + list(range(700, 772, 4))])
kropp = hel.copy()
yy = np.arange(1024)
for sida in (0, 1):
    kant = np.array([np.nonzero(hel[y])[0][0 if sida == 0 else -1] for y in rader])
    p = np.polyfit(rader - 600, kant, 4); print('rest', np.abs(np.polyval(p, rader - 600) - kant).max())
    for y in range(512, 700):
        g = int(round(np.polyval(p, y - 600)))
        if sida == 0: kropp[y, :g] = False
        else: kropp[y, g + 1:] = False
def spara(mask, fil, rgb=a, kant=None, mapp='cut'):
    ut = np.zeros((1024, 1024, 4), np.uint8); ut[..., :3] = rgb; ut[..., 3] = mask * 255
    ut[~mask, :3] = 255
    if kant:
        c, al = tunn_kant.ny_alfa(ut, kant); ut = np.dstack([c, (al * 255).astype(np.uint8)]).astype(np.uint8)
    Image.fromarray(ut).save(f'{M}/{mapp}/{fil}.png', optimize=True)
# konturlinjen där fenorna satt: samma mörkare krita som resten av kanten
rgb = a.copy()
inne = ndimage.distance_transform_edt(kropp)
kontur = np.median(a[(inne > 2) & (inne < 6) & (yy[:, None] < 500)], axis=0); print('kontur', kontur)
# ljusa fläckar: magen och nosen (inte blå, inne i kroppen)
ljus = kropp & (a.min(2) > 190) & (inne > 8)
ljus = ndimage.binary_closing(ljus, iterations=3); lab, n = ndimage.label(ljus); s = ndimage.sum(ljus, lab, range(1, n + 1)); o = np.argsort(s)[::-1]
mage, nos = [ndimage.binary_fill_holes(ndimage.binary_opening(lab == o[i] + 1, iterations=3)) for i in (0, 1)]
for nm, m in (('mage', mage), ('nos', nos)):
    ys, xs = np.nonzero(m); print(nm, xs.min(), xs.max(), ys.min(), ys.max())
bit = a[250:346, 400:496]; bit = np.concatenate([bit, bit[:, ::-1]], 1); bit = np.concatenate([bit, bit[::-1]], 0)
tex = np.tile(bit, (6, 6, 1))[:1024, :1024]
tom = rgb.copy()
for m in (mage, nos):
    d = ndimage.distance_transform_edt(~m); u = (d <= 8) & (inne > 9); tom[u] = tex[u]
for mapp, k in (('cut', 10), ('cut-tunn', 6.5)):
    spara(kropp, 'selma-body', rgb, k, mapp); spara(kropp, 'selma-body-tom', tom, k, mapp); spara(hel, 'selma-faceless', a, k, mapp)
    for nm, m in (('mage', mage), ('nos', nos)):
        d = ndimage.distance_transform_edt(~m); al = np.clip(1 - (d - 1) / 3, 0, 1) * (inne > 6)
        near = a.copy(); Image.fromarray(np.dstack([near, al * 255]).astype(np.uint8)).save(f'{M}/{mapp}/selma-{nm}.png', optimize=True)
json.dump({'storlek': 1024, 'kropp': 'cut/selma-body.png', 'delar': {'arm-l': {'fil': 'cut/selma-arm-l.png', 'vridpunkt': [190, 592]}, 'arm-r': {'fil': 'cut/selma-arm-r.png', 'vridpunkt': [834, 592]}}},
          open(f'{M}/selma-rigg.json', 'w'), indent=2)
