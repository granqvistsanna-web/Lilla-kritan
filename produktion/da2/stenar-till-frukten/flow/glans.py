# Glansfläckarna på stenarna (två ljusa ovaler per sten) som detaljstreck till kritan: en vriden ellips per fläck ur fläckens
# kovarians (PCA), i bildens pixlar, början uppe till vänster. Skriver in "detaljer" i flow/stenN-kontur.json.
import json, numpy as np
from PIL import Image
from scipy import ndimage
for i in (1, 2, 3):
    a = np.asarray(Image.open(f'flow/sten{i}.png').convert('RGBA')).astype(float)
    l = a[..., :3].mean(-1); inn = ndimage.binary_erosion(a[..., 3] > 250, iterations=15)
    m = ndimage.binary_opening(inn & (l > np.percentile(l[inn], 50) + 12), iterations=2)
    lab, n = ndimage.label(m); s = ndimage.sum(m, lab, range(1, n + 1)); drag = []
    for j in np.argsort(-s)[:2]:
        ys, xs = np.nonzero(lab == j + 1); cx, cy = xs.mean(), ys.mean()
        w, v = np.linalg.eigh(np.cov(np.vstack([xs - cx, ys - cy])))
        rb, ra = 2 * np.sqrt(w) * 0.92            # halvaxlarna (lite innanför fläckens kant)
        ang = np.degrees(np.arctan2(v[1, 1], v[0, 1]))
        u = np.array([np.cos(np.radians(ang)), np.sin(np.radians(ang))]) * ra
        p0, p1 = (cx - u[0], cy - u[1]), (cx + u[0], cy + u[1])
        drag.append(f'M{p0[0]:.1f} {p0[1]:.1f} A{ra:.1f} {rb:.1f} {ang:.1f} 1 1 {p1[0]:.1f} {p1[1]:.1f} A{ra:.1f} {rb:.1f} {ang:.1f} 1 1 {p0[0]:.1f} {p0[1]:.1f}')
    k = json.load(open(f'flow/sten{i}-kontur.json')); k['detaljer'] = drag; json.dump(k, open(f'flow/sten{i}-kontur.json', 'w'))
    print(i, drag)
