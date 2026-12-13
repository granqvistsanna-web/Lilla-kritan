"""Fågelskrämman, tagning 4 (utan egen vit kant): färgytan ur den vita bakgrunden. Kanten läggs sedan med tunn_kant.py 18. Från repots rot."""
import numpy as np
from PIL import Image
from scipy import ndimage
F = 'assets/rekvisita/fagelskramma/'
a = np.asarray(Image.open(F + 'original/fagelskramma-v4.jpeg').convert('RGB')).astype(int)
m = ndimage.binary_opening(a.min(2) < 236, iterations=2)
lab, n = ndimage.label(ndimage.binary_dilation(m, iterations=12))
m &= lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, n + 1)))
m = ndimage.binary_fill_holes(m)
ys, xs = np.nonzero(m); P = 40
al = ndimage.binary_dilation(m, iterations=24)
r = np.dstack([np.where(m[..., None], a, 255), al * 255]).astype('uint8')
Image.fromarray(r).crop((int(xs.min()) - P, int(ys.min()) - P, int(xs.max()) + P, int(ys.max()) + P)).save(F + 'cut/fagelskramma.png')
