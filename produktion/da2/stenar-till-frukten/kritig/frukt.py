# Fruktdelarna (Sanna 21/12: "more fruit assets that can be picked apart for easier animation"): Flow-arket frukt/frukt-flow.jpg
# (Nano Banana 2.1, 0 krediter, kritig/klase-hel.png som förlaga) klipps ut del för del till frukt/*.png med alfa.
# Alfa ur avståndet till papperets färg (mätt i kanten), färgen räknad tillbaka från papperet, så att kanten inte blir ljus.
#   python3 kritig/frukt.py   (från scenmappen)
import json, os
import numpy as np
from PIL import Image
from scipy import ndimage
HAR = os.path.dirname(os.path.abspath(__file__)); P = lambda f: os.path.join(HAR, 'frukt', f)
b = np.asarray(Image.open(P('frukt-flow.jpg')).convert('RGB')).astype(float)
kant = np.concatenate([b[:20].reshape(-1, 3), b[-20:].reshape(-1, 3), b[:, :20].reshape(-1, 3), b[:, -20:].reshape(-1, 3)])
papper = np.median(kant, 0)
d = np.abs(b - papper).max(-1)
alfa = np.clip((d - 10) / 50, 0, 1)
fast = ndimage.binary_dilation(alfa > 0.3, iterations=6)
lab, n = ndimage.label(fast)
delar = []
for i, sl in enumerate(ndimage.find_objects(lab)):
    m = lab[sl] == i + 1
    if m.sum() < 2000: continue
    a = alfa[sl] * m
    c = (b[sl] - papper * (1 - a[..., None])) / np.maximum(a[..., None], 1e-3)   # färgen utan papperet
    g = b[sl][..., 1].mean() - b[sl][..., 0].mean()
    y0, x0 = sl[0].start, sl[1].start
    delar.append(dict(sl=sl, a=a, c=c, yta=int(m.sum()), gron=g > -20, mitt=[x0 + sl[1].stop - sl[1].start >> 1, y0]))
delar.sort(key=lambda e: -e['yta'])
ut, nb, nk = {}, 0, 0
storst = delar[0]['yta']
for e in delar:
    if e['gron']: namn = 'stjalk'
    elif e['yta'] == storst: namn = 'klase'
    elif e['yta'] > 0.25 * storst: nk += 1; namn = f'tre-{nk}'
    else: nb += 1; namn = f'druva-{nb}'
    rgba = np.dstack([np.clip(e['c'], 0, 255), e['a'] * 255]).astype(np.uint8)
    Image.fromarray(rgba).save(P(namn + '.png'))
    h, w = e['a'].shape; ut[namn] = {'w': w, 'h': h, 'x': int(e['sl'][1].start), 'y': int(e['sl'][0].start)}
json.dump(ut, open(P('frukt.json'), 'w'), indent=1)
print(len(ut), 'delar:', ', '.join(ut))
