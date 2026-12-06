# Svanens delar ur skillnaden mellan hela svanen (svan-faceless.png) och kroppen utan hals, ben och vinge (svan-body.png).
import sys, json
sys.path.insert(0, '/Users/sannagranqvist/Documents/Lilla-kritan/verktyg')
from PIL import Image; import numpy as np
from scipy import ndimage
from egen_kant import kant_mask
O = np.asarray(Image.open('svan-faceless.png').convert('RGB')).astype(int)
E = np.asarray(Image.open('svan-body.png').convert('RGB')).astype(int)
Mo = kant_mask(O, 12)
Mb = np.asarray(Image.open('cut/svan-body.png'))[..., 3] > 128
X = ndimage.binary_opening(Mo & ~Mb, iterations=3)
lab, n = ndimage.label(X)
sz = ndimage.sum(X, lab, range(1, n + 1))
big = [1 + i for i in np.argsort(-sz)[:2]]
yy, xx = np.mgrid[:1024, :1024]
hals = next(lab == i for i in big if (np.nonzero(lab == i)[0].min() < 300))
ben = next(lab == i for i in big if (np.nonzero(lab == i)[0].min() > 700))
delar = {'hals': hals, 'ben-a': ben & (xx < 507), 'ben-b': ben & (xx >= 507)}
# vingen: ligger på kroppen, skillnaden är svag (gräddvit mot ljusare gräddvit), så lägre gräns och fyll hålen
d = np.abs(O - E).sum(2)
w = (d > 40) & Mb & ndimage.binary_erosion(Mb, iterations=20)
w = ndimage.binary_closing(ndimage.binary_opening(w, iterations=2), iterations=4)
l2, n2 = ndimage.label(w); w = l2 == 1 + np.argmax(ndimage.sum(w, l2, range(1, n2 + 1)))
w = ndimage.binary_dilation(ndimage.binary_fill_holes(w), iterations=2)
delar['vinge'] = w
rigg = {"storlek": 1024, "kropp": "cut/svan-body.png", "delar": {}}
grann = ndimage.binary_dilation(Mb, iterations=12)
for namn, m in delar.items():
    m = ndimage.binary_fill_holes(m)
    ut = np.zeros((1024, 1024, 4), np.uint8); ut[m, :3] = O[m]; ut[m, 3] = 255
    Image.fromarray(ut).save(f'cut/svan-{namn}.png')
    if namn == 'vinge':   # leden i vingens främre övre del (axeln), vingen lyfts bakåt-uppåt
        ys, xs = np.nonzero(m); led = [int(xs.min() + 0.15 * (xs.max() - xs.min())), int(ys.min() + 0.25 * (ys.max() - ys.min()))]
    else:
        ys, xs = np.nonzero(m & grann); led = [int(xs.mean()), int(ys.mean())]
    rigg["delar"][namn] = {"fil": f"cut/svan-{namn}.png", "vridpunkt": led, **({"fram": True} if namn == 'vinge' else {})}
    print(namn, 'led', led, 'px', int(m.sum()))
json.dump(rigg, open('svan-rigg.json', 'w'), indent=2)
