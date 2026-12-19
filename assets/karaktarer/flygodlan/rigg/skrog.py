# Delarnas konturer (var 3:e kantpunkt) till skrog.js, så att dockan kan räkna lägsta punkt och kontrollen kan mäta utan getImageData (file://).
#   python3 rigg/skrog.py   (från assets/karaktarer/flygodlan)
import numpy as np, json
from PIL import Image
from scipy import ndimage
ut = {}
for n in ['kropp', 'svans', 'huvud', 'kake', 'vinge', 'vinge-vikt', 'ben-sta', 'fotter']:
    a = np.asarray(Image.open(n + '.png'))[..., 3] > 128
    kant = a & ~ndimage.binary_erosion(a)
    ys, xs = np.nonzero(kant); o = np.lexsort((xs, ys))[::3]
    ut[n] = [[int(x), int(y)] for x, y in zip(xs[o], ys[o])]
open('rigg/skrog.js', 'w').write('// gjord av skrog.py\nconst SKROG = ' + json.dumps(ut, separators=(',', ':')) + ';\n')
print({k: len(v) for k, v in ut.items()})
