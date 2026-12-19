# Klipper Sannas Flow-bilder (19/12) för DA-1-scenskissen: grottans klippvägg och öppning, de tre äggen.
# Ingen vit kant bakas in: iBild i scener.js lägger på den tunna pappersvita kanten och line boil.
#   python3 klipp.py      (numpy, scipy, PIL)
import numpy as np, json
from PIL import Image
from scipy import ndimage

def las(f): return np.asarray(Image.open(f).convert('RGB')).astype(float)
def urklipp(A, m):   # mjuk ytterkant: vitt räknas bort ur kantpixlarna (som flygodlan/klipp.py)
    band = m & ~ndimage.binary_erosion(m, iterations=3)
    al = np.where(m, 1.0, 0.0); al[band] = np.clip((255 - A.min(2)) / 60.0, 0, 1)[band]
    al = ndimage.gaussian_filter(al, 0.4) * m
    k = np.maximum(al, 1e-3)[..., None]; RGB = np.where(band[..., None], np.clip((A - (1 - k) * 255) / k, 0, 255), A)
    return np.dstack([RGB, al * 255]).astype(np.uint8)
spara = lambda a, f: Image.fromarray(a).save(f, optimize=True)
info = {}

# grottans vägg: allt som inte är vitt, öppningen (vitt inneslutet i klippan) blir genomskinlig
A = las('original/vagg-sanna-1.jpg'); H, W = A.shape[:2]
sak = (255 - A.min(2)) > 15
l, n = ndimage.label(sak); stor = ndimage.sum(sak, l, range(1, n + 1)); sak = np.isin(l, 1 + np.where(stor > 150)[0])
m = ndimage.binary_dilation(sak, iterations=1)
spara(urklipp(A, m), 'grotta-vagg.png')
# öppningen når ner till klippans fot: stäng den med en linje längs foten innan inneslutet vitt räknas
ys, xs = np.where(m); fotY = int(np.percentile(ys, 99.5)) - 10; stangd = m.copy(); rad = np.where(m[fotY])[0]; stangd[fotY:fotY + 6, rad.min():rad.max()] = True
vitt, vn = ndimage.label(~stangd); kant = set(np.unique(np.r_[vitt[0], vitt[-1], vitt[:, 0], vitt[:, -1]]))
inne = [i for i in range(1, vn + 1) if i not in kant]; hal = vitt == max(inne, key=lambda i: (vitt == i).sum())   # största inneslutna vita fältet; små glipor mellan grässtråna räknas inte
hal[fotY:] = False; hal = ndimage.binary_dilation(hal, iterations=8); hal[fotY + 3:] = False   # insidan går in en bit under klippans kant
spara(np.dstack([np.full((H, W, 3), 255), hal * 255]).astype(np.uint8), 'grotta-oppning.png')
ys, xs = np.where(m); hy, hx = np.where(hal)
info['grotta'] = {'bild': [W, H], 'fot': [int((xs.min() + xs.max()) / 2), int(ys.max())], 'oppning': [int(hx.min()), int(hy.min()), int(hx.max()), int(hy.max())]}

# äggen: tre separata, var och en i egen bild, fot = mitt nere
A = las('original/agg-sanna-1.jpg')
sak = (255 - A.min(2)) > 12; sak = ndimage.binary_fill_holes(ndimage.binary_closing(sak, iterations=3))
l, n = ndimage.label(sak); stor = ndimage.sum(sak, l, range(1, n + 1)); ids = 1 + np.argsort(stor)[::-1][:3]
lista = []
for i in sorted(ids, key=lambda i: np.where(l == i)[1].mean()):
    m = ndimage.binary_dilation(l == i, iterations=1); ys, xs = np.where(m)
    y0, y1, x0, x1 = ys.min() - 4, ys.max() + 5, xs.min() - 4, xs.max() + 5
    a = urklipp(A, m)[y0:y1, x0:x1]; f = f'agg-{len(lista) + 1}.png'; spara(a, f)
    lista.append({'fil': f, 'storlek': [int(x1 - x0), int(y1 - y0)]})
info['agg'] = lista
json.dump(info, open('saker.json', 'w'), indent=1); print(json.dumps(info))

# bergväggen bakom grottan (Flow, Nano Banana 2.1, 19/12, tagning 1): allt som inte är vitt; den går ut ur bilden uppe, till höger och nere
A = las('original/bergvagg-flow-v1.jpeg')
sak = (255 - A.min(2)) > 15
l, n = ndimage.label(sak); stor = ndimage.sum(sak, l, range(1, n + 1)); sak = np.isin(l, 1 + np.where(stor > 150)[0])
spara(urklipp(A, ndimage.binary_dilation(sak, iterations=1)), 'bergvagg.png')
