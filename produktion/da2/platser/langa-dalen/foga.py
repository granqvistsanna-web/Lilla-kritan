#!/usr/bin/env python3
"""Fogar ihop de fyra målade delarna av den långa dalen till en målning.
Kör: python3 foga.py   → hela.jpg. Delarna (delar/del-N.jpg) är målade i Flow efter forlaga/v2-del-N.png och ligger därför på samma plats som i förlagan.
Skarven: i överlappet följer den en slingrande väg där bilderna är som mest lika, med en smal mjuk kant, så att konturer inte blir dubbla."""
import numpy as np
from pathlib import Path
from PIL import Image
P = Path(__file__).parent; FW, FH = 821, 352; X0 = [0, 573, 1146, 1719]
D = [Image.open(P / f'delar/del-{i}.jpg').convert('RGB') for i in (1, 2, 3, 4)]
H = max(d.height for d in D); s = H / FH; w = round(FW * s); x = [round(a * s) for a in X0]
D = [np.asarray(d.resize((w, H), Image.LANCZOS), np.float32) for d in D]
hel = np.zeros((H, x[3] + w, 3), np.float32); hel[:, :w] = D[0]
for i in (1, 2, 3):
    ov = x[i - 1] + w - x[i]; a, b = hel[:, x[i]:x[i] + ov], D[i]
    # samma ton i skarven: skillnaden i överlappet, rad för rad och utjämnad, fördelas ut över den nya delen
    d = (a - b[:, :ov]).mean(1); k = H // 6 * 2 + 1; d = np.stack([np.convolve(np.pad(d[:, c], k // 2, 'edge'), np.ones(k) / k, 'valid') for c in range(3)], 1)
    ut = np.clip(1 - (np.arange(w) - ov) / (w - ov) / 0.7, 0, 1)[None, :, None]; b = b + d[:, None] * ut
    # vägen där skillnaden är minst (dynamisk programmering, i en fjärdedels storlek)
    q = 4; e = np.asarray(Image.fromarray(np.abs(a - b[:, :ov]).mean(2)).resize((ov // q, H // q), Image.BOX)) ** 2 + 1; m = e.shape[1]; e[:, :m // 10] = e[:, -m // 10:] = 1e6; c = e.copy()
    for y in range(1, len(c)): p = np.pad(c[y - 1], 1, constant_values=1e12); c[y] += np.minimum(np.minimum(p[:-2], p[1:-1]), p[2:])
    v = [int(c[-1].argmin())]
    for y in range(len(c) - 2, -1, -1): j = v[-1]; lo = max(0, j - 1); v.append(lo + int(c[y, lo:j + 2].argmin()))
    vag = np.interp(np.arange(H), np.arange(len(c)) * q, np.array(v[::-1]) * q); m = np.clip((np.arange(ov)[None] - vag[:, None]) / (H * 0.03) + 0.5, 0, 1)[..., None]
    hel[:, x[i]:x[i] + ov] = a * (1 - m) + b[:, :ov] * m; hel[:, x[i] + ov:x[i] + w] = b[:, ov:]
    print(f'skarv {i}: x {x[i] + int(vag.min())}–{x[i] + int(vag.max())}, medelskillnad längs vägen {np.sqrt(e[np.arange(len(e)), v[::-1]]).mean():.1f}')
hel = hel[:, round(w * 0.108):]   # den yttersta palmen bort: den är en spegelbild av den bredvid
Image.fromarray(np.clip(hel, 0, 255).astype(np.uint8)).save(P / 'hela.jpg', quality=94); print(hel.shape[1], H)
# vattnet i dammen som eget lager (vatten.png + vatten.json med läget): de målade ljusa strecken glider sakta i prov.js
B = np.clip(hel, 0, 255); r, g, b = B[..., 0], B[..., 1], B[..., 2]; m = (b > g + 2) & (b > r + 14); m[:int(H * 0.6)] = False; m[:, :hel.shape[1] // 2] = False
from PIL import ImageFilter
ys, xs = np.nonzero(m); x0, y0 = max(0, int(np.percentile(xs, 0.5)) - H // 8), int(H * 0.6); m = m[y0:int(H * 0.8), x0:int(np.percentile(xs, 99.5)) + H // 8]   # bara runt dammen
m = Image.fromarray((m * 255).astype(np.uint8)).filter(ImageFilter.MedianFilter(5)); k = max(3, H // 220 * 2 + 1); K = H // 80 * 2 + 1; m = m.filter(ImageFilter.MaxFilter(K)).filter(ImageFilter.MinFilter(K)); bb = m.getbbox(); hx = (x0 + bb[0], y0 + bb[1], x0 + bb[2], y0 + bb[3]); m = m.filter(ImageFilter.MinFilter(k)).filter(ImageFilter.GaussianBlur(H / 450))
m = m.crop(bb); ut = Image.fromarray(B.astype(np.uint8)).crop(hx); ut.putalpha(m); ut.save(P / 'vatten.png')
(P / 'vatten.json').write_text(__import__('json').dumps({'x': hx[0] / hel.shape[1], 'y': hx[1] / H, 'b': (bb[2] - bb[0]) / hel.shape[1], 'h': (bb[3] - bb[1]) / H})); print('vattnet', hx)
