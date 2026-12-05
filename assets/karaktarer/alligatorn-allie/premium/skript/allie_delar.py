# Allies delar: som verktyg/delar.py --egen-kant, men svansen och högra benet sitter ihop i skillnaden (svansen når ner till
# foten), så de delas här: svansen = allt över y 830 eller till höger om x 725, benet resten. Kör delar.py först (den klipper
# cut/allie-faceless.png och cut/allie-body.png). Skriver cut/allie-{arm-l,arm-r,leg-l,leg-r,tail}.png och allie-rigg.json.
#   python3 skript/allie_delar.py <premium-mapp>
import json, sys
import numpy as np
from PIL import Image
from scipy import ndimage
mapp = sys.argv[1]
hel = np.asarray(Image.open(f'{mapp}/cut/allie-faceless.png'))
A, B = hel[..., 3] > 128, np.asarray(Image.open(f'{mapp}/cut/allie-body.png'))[..., 3] > 128
lem = ndimage.binary_opening(A & ~ndimage.binary_dilation(B, iterations=6), iterations=2)
yy, xx = np.mgrid[:1024, :1024]
lab, n = ndimage.label(lem)
delar = {}
for i in range(1, n + 1):
    d = lab == i
    if d.sum() < 1500: continue
    ys, xs = np.nonzero(d)
    if ys.mean() < 760: delar['arm-l' if xs.mean() < 512 else 'arm-r'] = d
    elif xs.mean() < 512: delar['leg-l'] = d
    else:
        svans = d & ((yy < 830) | (xx > 725))
        delar['tail'], delar['leg-r'] = svans, d & ~svans
nara = ndimage.binary_dilation(B, iterations=20)
rigg = {}
for namn, d in delar.items():
    led = d & nara
    py, px = np.nonzero(led if led.any() else d)
    ytan = (ndimage.binary_dilation(d, iterations=45) & A) | d
    if namn == 'tail': ytan &= (yy < 836) | (xx > 725)   # inte benets bit
    if namn == 'leg-r': ytan &= ~((yy < 830) & (xx > 700))
    bild = hel.copy(); bild[~ytan, 3] = 0
    Image.fromarray(bild).save(f'{mapp}/cut/allie-{namn}.png')
    rigg[namn] = {'fil': f'cut/allie-{namn}.png', 'vridpunkt': [int(px.mean()), int(py.mean())]}
    print(namn, rigg[namn]['vridpunkt'], d.sum())
json.dump({'storlek': 1024, 'kropp': 'cut/allie-body.png', 'delar': rigg}, open(f'{mapp}/allie-rigg.json', 'w'), indent=2)
