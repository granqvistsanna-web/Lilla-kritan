# Dinorna vid horisonten (Sanna 21/12: "add some other dinos in the faraway horisont like a back drop"): Flow-arket horisont/dinor-flow.jpg
# (Nano Banana 2.1, 0 krediter, projektet da2-horisontdinor, variant 2, kritig/bakgrund-flow.jpg som förlaga för stilen) klipps ut en dino i taget
# till horisont/dino-N.png (sorterade vänster → höger, uppifrån), alfa ur avståndet till papperets färg som frukt.py.
#   python3 kritig/horisont.py   (från scenmappen)
import json, os
import numpy as np
from PIL import Image
from scipy import ndimage
HAR = os.path.dirname(os.path.abspath(__file__)); P = lambda f: os.path.join(HAR, 'horisont', f)
b = np.asarray(Image.open(P('dinor-flow.jpg')).convert('RGB')).astype(float)
kant = np.concatenate([b[:20].reshape(-1, 3), b[-20:].reshape(-1, 3), b[:, :20].reshape(-1, 3), b[:, -20:].reshape(-1, 3)])
papper = np.median(kant, 0)
d = np.abs(b - papper).max(-1)
alfa = np.clip((d - 12) / 45, 0, 1)
fast = ndimage.binary_dilation(alfa > 0.3, iterations=8)
lab, n = ndimage.label(fast)
delar = []
for i, sl in enumerate(ndimage.find_objects(lab)):
    m = lab[sl] == i + 1
    if m.sum() < 5000: continue
    a = alfa[sl] * ndimage.binary_dilation(m, iterations=2)
    c = (b[sl] - papper * (1 - a[..., None])) / np.maximum(a[..., None], 1e-3)
    delar.append(dict(sl=sl, a=a, c=c))
delar.sort(key=lambda e: (e['sl'][1].start))
ut = {}
for k, e in enumerate(delar, 1):
    rgba = np.dstack([np.clip(e['c'], 0, 255), e['a'] * 255]).astype(np.uint8)
    Image.fromarray(rgba).save(P(f'dino-{k}.png'))
    h, w = e['a'].shape; ut[f'dino-{k}'] = {'w': w, 'h': h}
json.dump(ut, open(P('horisont.json'), 'w'), indent=1)
print(len(ut), 'dinor:', ut)
