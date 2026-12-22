# 105: urklipp ur Flow-bilder på vitt med en tunn, jämn vit kant (ca 1 % av höjden) i stället för Flows tjocka.
#   python3 avsnitt/105-blunda-blunda/kod/klipp.py in.jpeg ut.png [namn1 namn2 …: flera saker på ett ark, vänster till höger, ut = mapp]
import sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd

def saker(a):
    mn, mx = a.min(2), a.max(2)
    m = (mx - mn > 34) | (mn < 120)                                   # färg eller mörkt, inte kantens vita eller den grå klipplinjen
    m = nd.binary_opening(nd.binary_closing(m, iterations=3), iterations=2)
    lab, n = nd.label(m); s = nd.sum(m, lab, range(1, n + 1))
    return lab, [i + 1 for i in np.nonzero(s > 0.05 * s.max())[0]]

def klipp(im, m, ut):
    m = nd.binary_fill_holes(m); ys = np.nonzero(m)[0]; r = max(4, round(0.011 * (ys.max() - ys.min())))
    kant = nd.distance_transform_edt(~m) <= r
    kant = np.asarray(Image.fromarray((kant * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(2))) > 127
    a = np.asarray(im).copy(); utanfor = ~nd.binary_erosion(m, iterations=1); a[utanfor & (a.min(2) > 150) | ~m] = 255
    b = Image.fromarray(np.dstack([a, np.asarray(Image.fromarray((kant * 255).astype('uint8')).filter(ImageFilter.GaussianBlur(0.8)))]))
    b.crop(b.getbbox()).save(ut); print(ut, b.getbbox(), 'kant', r)

if __name__ == '__main__':
    src, ut, namn = sys.argv[1], Path(sys.argv[2]), sys.argv[3:]
    im = Image.open(src).convert('RGB'); lab, ids = saker(np.asarray(im).astype(int))
    if not namn: klipp(im, np.isin(lab, ids), ut); sys.exit()
    ut.mkdir(parents=True, exist_ok=True)
    ids.sort(key=lambda i: np.nonzero(lab == i)[1].mean())
    for n, i in zip(namn, ids): klipp(im, lab == i, ut / f'{n}.png')
