"""Skiljer stranden-v2.png i en platta utan vågstreck (stranden-v2-utan-vagor.png) och vågstrecken som eget genomskinligt lager
(stranden-v2-vagor.png), så att vågorna kan röra sig i en scen (061, Sanna 2026-11-30). Skriver också vagor.json: strecken som rutor
[x, y, b, h] och strandkanten (nederkanten av det vita skummet), allt i scenens 1920-koordinater.
  python3 assets/bakgrunder/stranden/skript/skilj_vagor.py"""
import json, os
import numpy as np
from PIL import Image
from scipy import ndimage as nd
D = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
a = np.array(Image.open(f'{D}/stranden-v2.png').convert('RGB')).astype(float); H, W, _ = a.shape
K = 1920 / W
sea = np.median(a[440:480], axis=(0, 1))
y0, y1 = 395, 528                                    # havet: under horisonten, ovanför skummet
ljus = np.clip((a[..., 0] - sea[0]) / (250 - sea[0]), 0, 1)   # röda kanalen: havet 66, strecken nästan vita
m = np.zeros((H, W)); m[y0:y1] = ljus[y0:y1]; 
m[y0:y1][a[y0:y1, :, 2] < 195] = 0
bl = nd.binary_dilation(m > 0.06, iterations=1)
# bara havet: strecken ligger mot havsblått runt om, skummet vid stranden hör inte hit
lab, n = nd.label(nd.binary_dilation(m > 0.12, iterations=6))
rutor, hall = [], np.zeros((H, W), bool)
for i, s in enumerate(nd.find_objects(lab), 1):
    if s[0].stop >= y1 - 1 or s[0].start <= y0 + 1 or s[1].stop - s[1].start < 22: continue
    hall |= lab == i; rutor.append([round(v * K, 1) for v in (s[1].start, s[0].start, s[1].stop - s[1].start, s[0].stop - s[0].start)])
bl &= nd.binary_dilation(hall, iterations=2)
ren = a.copy()
for y in range(y0, y1):
    ok = ~bl[y] & (a[y, :, 2] - a[y, :, 0] > 120); rad = np.median(a[y, ok], axis=0); r = np.random.RandomState(y)
    n = bl[y].sum(); ren[y, bl[y]] = rad + r.normal(0, 0.7, (n, 1))
Image.fromarray(ren.clip(0, 255).round().astype('uint8')).save(f'{D}/stranden-v2-utan-vagor.png')
al = np.where(hall, m, 0)
Image.fromarray(np.dstack([np.full((H, W, 3), 250), al * 255]).round().astype('uint8')).save(f'{D}/stranden-v2-vagor.png')
# strandkanten: sista raden (uppifrån) där det vita skummet slutar och sanden börjar
kant = []
for x in range(0, W, 8):
    k = a[520:600, x:x + 8].mean(axis=1); vit = np.where(k.min(axis=1) > 236)[0]
    kant.append([round((x + 4) * K, 1), round((520 + vit.max()) * K, 1) if len(vit) else None])
xs = [p[0] for p in kant if p[1]]; ys = nd.median_filter([p[1] for p in kant if p[1]], 5)
ys = nd.gaussian_filter1d(ys, 3)
json.dump({'rutor': rutor, 'kant': [[x, round(float(y), 1)] for x, y in list(zip(xs, ys))[::3]]}, open(f'{D}/vagor.json', 'w'))
print(len(rutor), rutor); print(min(ys), max(ys), len(xs))
