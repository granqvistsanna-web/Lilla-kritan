# Boets två målade grupper, ur Google Flow (jobb-plats.json, Nano Banana 2.1, 0 krediter): palmerna och bladbusken.
#   python3 bilder/boet.py   original/boet-<namn>.jpg -> boet-<namn>.webp + boet.json (bredd/höjd, och var foten står i sidled 0–1)
# Vitt blir genomskinligt, och kantens färg räknas tillbaka ur det vita pappret så att ingen ljus rand blir kvar.
import json, os
import numpy as np
from PIL import Image
from scipy import ndimage
B = os.path.dirname(os.path.abspath(__file__)); ut = json.load(open(f'{B}/boet.json')) if os.path.exists(f'{B}/boet.json') else {}
for n in ['palmer', 'blad']:
    if not os.path.exists(f'{B}/original/boet-{n}.jpg'): continue
    a = np.asarray(Image.open(f'{B}/original/boet-{n}.jpg').convert('RGB')).astype(float)
    papper = np.median(np.r_[a[:20].reshape(-1, 3), a[-20:].reshape(-1, 3)], axis=0); d = np.abs(papper - a).max(2)
    ink = ndimage.binary_opening(d > 26, iterations=2); lab, k = ndimage.label(ink); st = ndimage.sum(ink, lab, range(1, k + 1)); ink = np.isin(lab, 1 + np.flatnonzero(st > 0.02 * st.max()))
    hal, k = ndimage.label(ndimage.binary_fill_holes(ink) & ~ink); st = ndimage.sum(hal > 0, hal, range(1, k + 1)); sk = (a.shape[1] / 1376) ** 2; ink |= np.isin(hal, 1 + np.flatnonzero(st < 40 * sk))   # papperskorn i kritan fylls, gluggar mellan bladen blir kvar
    inre = ndimage.binary_erosion(ink, iterations=5); al = ndimage.gaussian_filter(ndimage.binary_erosion(ink, iterations=1).astype(float), 0.7)
    mork = ndimage.minimum_filter(a, (5, 5, 1)); i = ndimage.distance_transform_edt(~ndimage.binary_erosion(ink, iterations=2), return_distances=False, return_indices=True); a = np.where(inre[..., None], a, mork[i[0], i[1]])   # vita pappersprickar i kanten får konturens färg
    ys, xs = np.nonzero(al > 0.05); y0, y1, x0, x1 = ys.min(), ys.max() + 1, xs.min(), xs.max() + 1
    im = Image.fromarray(np.dstack([a, 255 * al]).astype('uint8')[y0:y1, x0:x1]); im.thumbnail((1600, 1600), Image.LANCZOS); im.save(f'{B}/boet-{n}.webp', quality=92)
    fot = np.nonzero(al[y1 - 30:y1, x0:x1].max(0) > 0.5)[0]; ut[n] = {'kv': round(float((x1 - x0) / (y1 - y0)), 4), 'fot': round(float(fot.mean() / (x1 - x0)), 3)}
json.dump(ut, open(f'{B}/boet.json', 'w')); print(ut)
