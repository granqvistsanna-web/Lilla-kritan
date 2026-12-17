"""Högaffeln och bajshögen: färgytan ur den vita bakgrunden (tagning N), kanten läggs sedan med tunn_kant.py. Från repots rot:
   python3 avsnitt/090-…/grind2/klipp.py [N] [sak]   (sak: hogaffel, standard tagning 3; bajshog)"""
import sys
import numpy as np
from PIL import Image
from scipy import ndimage
N = sys.argv[1] if len(sys.argv) > 1 else '3'; SAK = sys.argv[2] if len(sys.argv) > 2 else 'hogaffel'; F = f'assets/rekvisita/{SAK}/'
a = np.asarray(Image.open(F + f'original/{SAK}-v{N}.jpeg').convert('RGB')).astype(int)
m = ndimage.binary_opening(a.min(2) < (235 if SAK == 'bajshog' else 225), iterations=2)
lab, n = ndimage.label(ndimage.binary_dilation(m, iterations=12 if SAK == 'hogaffel' else 40))   # bajshögen: stanklinjerna hör till högen
m &= lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, n + 1)))
m = ndimage.binary_fill_holes(m)
ys, xs = np.nonzero(m); P = 40
al = ndimage.binary_dilation(m, iterations=24)
r = np.dstack([np.where(m[..., None], a, 255), al * 255]).astype('uint8')
Image.fromarray(r).crop((int(xs.min()) - P, int(ys.min()) - P, int(xs.max()) + P, int(ys.max()) + P)).save(F + f'cut/{SAK}.png')
