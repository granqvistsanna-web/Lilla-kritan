# Klipper Sannas framvy (hel-sanna-1.jpg, 1376×768) i lager för framriggen, i samma ruta som bilden:
#   huvud, hals, kropp, ben-v, ben-h (frambenen), bak-v, bak-h (bakfötterna), svans (spetsen).
# Konturen är för lik fyllningen för att dela på, så delarna klipps med mätta former (rutnätet i prov/).
# Skarvarna är mjuka: halsen tonas ut nedåt över bröstet, kroppens underkant tonas ut över benens toppar.
# Benen, bakfötterna och svansen ligger bakom kroppen och har rötter uppåt/inåt ur bildens egna pixlar.
# Ritordning (bakifrån): svans, bak-v, bak-h, ben-v, ben-h, kropp, hals, huvud.
import numpy as np, json
from PIL import Image
from scipy import ndimage

A = np.asarray(Image.open('hel-sanna-1.jpg').convert('RGB')).astype(float)
H, W = A.shape[:2]; Y, X = np.mgrid[:H, :W]
sat = A.max(2) - A.min(2)
fig = ndimage.binary_fill_holes(sat > 30)
l, n = ndimage.label(fig); fig = l == np.argmax(ndimage.sum(fig, l, range(1, n + 1))) + 1
fig = ndimage.binary_opening(fig, iterations=1)

# ren ytterkant utan vit bård (som lager2/lyft.py): alfa i kantbandet ur hur långt färgen är från papperets vita, vitt räknas bort
m = ndimage.binary_dilation(fig, iterations=1)
band = m & ~ndimage.binary_erosion(m, iterations=4)
vit = np.median(A[~ndimage.binary_dilation(m, iterations=40)], axis=0)
al = np.where(m, 1.0, 0.0); nyck = np.clip((vit.min() - A.min(2)) / 95.0, 0, 1); al[band] = nyck[band]
al = ndimage.gaussian_filter(al, 0.35) * m
RGB = A.copy(); k = np.maximum(al, 1e-3)[..., None]
RGB[band] = np.clip((A[band] - (1 - k[band]) * vit) / k[band], 0, 255)

ramp = lambda v, a, b: np.clip((v - a) / (b - a), 0, 1)   # 0 vid a, 1 vid b

# huvudet: ellips runt skallen + kammen ovanpå; underkanten är huvudets egen kontur
huvud = (((X - 690) / 126) ** 2 + ((Y - 180) / 119) ** 2 <= 1) | ((Y < 150) & (X > 560))
huvud = (huvud & fig).astype(float)

# halsen: från under huvudet (gömd topp) ner över bröstet, tonas ut 400–445; taggarna på sidorna följer med upptill
hx0 = np.where(Y < 345, 600, 610); hx1 = np.where(Y < 330, 800, 768)
hals = ((X >= hx0) & (X <= hx1) & (Y >= 255) & (Y <= 445) & fig).astype(float) * (1 - ramp(Y, 400, 445))

# frambenen och bakfötterna: under y 560 i sina kolumner (rötterna 560–600 är kroppens pixlar och göms bakom kroppen)
benv = (fig & (X >= 572) & (X <= 667) & (Y >= 560)).astype(float)
benh = (fig & (X >= 703) & (X <= 803) & (Y >= 560)).astype(float)
bakv = (fig & (X < 576) & (Y >= 560)).astype(float)
bakh = (fig & (X > 800) & (Y >= 560) & ~((X > 845) & (Y < 600))).astype(float)
# svansspetsen till höger, roten inåt under kroppen
svans = (fig & (X > 826) & (Y >= 470) & (Y < 600)).astype(float) * ramp(X, 826, 840)   # roten tonas in, så den aldrig syns som en kant

# kroppen: allt under huvudet, utom svansspetsen; underkanten tonas ut 588–612 över benen och bakfötterna,
# mellan frambenen behåller den sin riktiga kontur
kropp = (fig & (Y >= 280)).astype(float)
kropp *= 1 - ((X > 845) & (Y < 600))
underben = np.maximum(1 - ramp(X, 655, 675), ramp(X, 695, 715))   # mjukt i sidled också, annars syns en lodrät skarv i magen
kropp = kropp * (1 - underben * ramp(Y, 588, 612))
# magen (krämfärgen) och dess kontur tonas aldrig: den ligger framför benen, bara det rosa ovanför benen tonas
krem = fig & (A[..., 0] > 232) & (A[..., 1] > 185) & (Y > 300) & (Y < 660)
cl, cn = ndimage.label(krem); krem = cl == np.argmax(ndimage.sum(krem, cl, range(1, cn + 1))) + 1
mage = ndimage.gaussian_filter(ndimage.binary_dilation(ndimage.binary_fill_holes(krem), iterations=7).astype(float), 1.0)
kropp = np.maximum(kropp, mage * fig)
kropp = np.maximum(kropp, 0)

def spara(namn, mask):
    mask = ndimage.gaussian_filter(mask, 0.6)
    a = (al * np.clip(mask, 0, 1) * 255).astype(np.uint8)
    Image.fromarray(np.dstack([RGB.astype(np.uint8), a])).save(namn + '.png')
    ys, xs = np.nonzero(a > 8); return [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]

lador = {}
for namn, mk in [('svans', svans), ('bak-v', bakv), ('bak-h', bakh), ('ben-v', benv), ('ben-h', benh), ('kropp', kropp), ('hals', hals), ('huvud', huvud)]:
    lador[namn] = spara(namn, mk)
json.dump({'storlek': [W, H], 'ordning': list(lador), 'ruta': lador}, open('lager.json', 'w'), indent=1)
print(json.dumps(lador))
