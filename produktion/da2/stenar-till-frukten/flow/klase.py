# Klasen som eget kort (Sanna 20/12: "to improve eating this is fruit with and without 2 grapes"):
# klase-hel.png och klase-utan2.png frilagda med samma beskärning (de är ritade på samma plats), och palmens vänstra klase
# raderad ur palm.png (palm-utan-klase.png), så att den nya klasen kan bytas när Rosie nappar. Måtten skrivs till matt.json.
#   python3 flow/klase.py   (från scenmappen, efter matt.py)
import json, os, sys
import numpy as np
from scipy import ndimage
sys.argv = sys.argv[:1]
HAR = os.path.dirname(os.path.abspath(__file__))
from importlib.util import spec_from_file_location, module_from_spec
def verktyg():   # las, spara och frilagg ur matt.py utan att köra resten
    src = open(os.path.join(HAR, 'matt.py')).read().split('ut = {}')[0]; g = {'__file__': os.path.join(HAR, 'matt.py')}; exec(src, g); return g
V = verktyg()
from PIL import Image
def las_a(f): return np.array(Image.open(os.path.join(HAR, f)).convert('RGBA'))    # bilderna har redan genomskinlig bakgrund
# enklare klase (Sanna 20/12: "use simpler fruit instead"): klase2-hel och klase2-bit (de tre druvorna hon nappar, ritade på samma plats);
# efter bettet är klasen den hela minus druvorna (ett hack), och druvorna följer med in i munnen
hel, bit = las_a('klase2-hel-orig.webp'), las_a('klase2-bit-orig.webp')
mb = ndimage.binary_dilation(bit[..., 3] > 40, iterations=2)
utan = hel.copy(); utan[..., 3] = np.where(mb, 0, utan[..., 3])
lab, n = ndimage.label(utan[..., 3] > 40); ys_, xs_ = np.nonzero(lab); topp = lab[ys_.min(), xs_[ys_ == ys_.min()][0]]
utan[..., 3] = np.where(ndimage.binary_dilation(lab == topp, iterations=1), utan[..., 3], 0)   # bara det som sitter kvar i klasen, inget svävande
kvar = utan[..., 3] > 128; snitt = kvar & ndimage.binary_dilation((hel[..., 3] > 128) & ~kvar, iterations=3)
utan[snitt, :3] = (122, 26, 40)   # snittet får druvornas mörka kontur
mh, mu = hel[..., 3] > 128, utan[..., 3] > 128
m = mh | mu; ys, xs = np.nonzero(m); y0, y1, x0, x1 = ys.min() - 4, ys.max() + 5, xs.min() - 4, xs.max() + 5
Image.fromarray(hel[y0:y1, x0:x1]).save(os.path.join(HAR, 'klase-hel.png')); Image.fromarray(utan[y0:y1, x0:x1]).save(os.path.join(HAR, 'klase-utan2.png')); Image.fromarray(bit[y0:y1, x0:x1]).save(os.path.join(HAR, 'klase-bit.png'))
yb, xb = np.nonzero(bit[y0:y1, x0:x1, 3] > 128)
mh = mh[y0:y1, x0:x1]; rodh = mh & (hel[y0:y1, x0:x1, 0] > 120)
ys, xs = np.nonzero(rodh)
K = {'hel': 'klase-hel.png', 'utan': 'klase-utan2.png', 'w': int(x1 - x0), 'h': int(y1 - y0), 'ank': [round(float(xs.mean()), 1), int(ys.max())], 'bred': int(xs.max() - xs.min()), 'bit': 'klase-bit.png', 'bit_mitt': [round(float(xb.mean()), 1), round(float(yb.mean()), 1)], 'bit_bred': int(xb.max() - xb.min())}
# palmens vänstra klase (samma val som matt.py) raderas
palm = V['las'](os.path.join(HAR, 'palm.png')); h, w = palm.shape[:2]; a = palm[..., 3] > 0
rod = (palm[..., 0].astype(int) > 150) & (palm[..., 1] < 110) & (palm[..., 2] < 110) & a
lab, n = ndimage.label(ndimage.binary_closing(rod, iterations=10))
st = ndimage.sum(rod, lab, range(1, n + 1)); stora = [i + 1 for i in range(n) if st[i] > 0.25 * st.max()]
vk = min(stora, key=lambda i: np.nonzero(lab == i)[1].mean())
klase = ndimage.binary_dilation(ndimage.binary_fill_holes(lab == vk), iterations=7)
# bara klasen och dess mörka kontur, inte bladen: gröna pixlar lämnas kvar
gron = (palm[..., 1].astype(int) > palm[..., 0].astype(int) + 10)
palm[klase & ~gron, 3] = 0
V['spara'](palm, os.path.join(HAR, 'palm-utan-klase.png'))
ys, xs = np.nonzero(lab == vk)
M = json.load(open(os.path.join(HAR, 'matt.json')))
M['palm']['utan_klase'] = 'palm-utan-klase.png'; M['palm']['klase_bred'] = int(xs.max() - xs.min())
M['klase'] = K
json.dump(M, open(os.path.join(HAR, 'matt.json'), 'w'), indent=1, ensure_ascii=False)
print(K, M['palm']['klase_bred'])
