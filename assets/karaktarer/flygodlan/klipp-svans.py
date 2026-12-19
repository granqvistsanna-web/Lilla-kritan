# Svansen ur kroppen (efter klipp.py): svans.png bakom kroppen, kroppen utan svansen utanför leden, så att svansen kan vicka lite.
#   python3 klipp-svans.py     (läser original/kropp-med-svans.png = kropp.png från klipp.py)
# Rund led som i klipp.py: svansen har kroppens yta inom cirkeln runt vridpunkten under sig, kroppen behåller cirkeln, så inget glipar.
import numpy as np, json
from PIL import Image
from scipy import ndimage
K = np.asarray(Image.open('original/kropp-med-svans.png')).astype(float); H, W = K.shape[:2]; Y, X = np.mgrid[:H, :W]
a = K[..., 3] / 255
SNITT = [(663, 600), (672, 700)]                                     # svansroten, ryggen → där svansen möter låret
(x0, y0), (x1, y1) = SNITT; linjeX = x0 + (Y - y0) * (x1 - x0) / (y1 - y0)
ute = (a > 0) & (X > linjeX) & (Y < 702)
ute = ndimage.binary_opening(ute, iterations=1)
LED = (683, 650, 46)
r = np.hypot(X - LED[0], Y - LED[1]); ss = lambda v, p, q: (lambda t: t * t * (3 - 2 * t))(np.clip((v - p) / (q - p), 0, 1))
svansA = np.maximum(ute * 1.0, (a > 0) * (1 - ss(r, LED[2] - 14, LED[2] - 2)))
kroppA = 1 - ute * ss(r, LED[2] - 6, LED[2])                          # utanför cirkeln försvinner svansen ur kroppen
mj = lambda m: ndimage.gaussian_filter(m, 0.6)
Image.fromarray(np.dstack([K[..., :3], a * mj(svansA) * 255]).astype(np.uint8)).save('svans.png')
Image.fromarray(np.dstack([K[..., :3], a * np.clip(mj(kroppA), 0, 1) * 255]).astype(np.uint8)).save('kropp.png')
L = json.load(open('lager.json')); L['led']['svans'] = list(LED)
ys, xs = np.nonzero(a * mj(svansA) > 0.03); L['ruta']['svans'] = [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]
json.dump(L, open('lager.json', 'w'), indent=1); print(L['ruta']['svans'])
