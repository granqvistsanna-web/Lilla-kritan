# Delar segelbat-gul-hel.png i skrov, mast och segel (089, 2026-12-16), så att seglet kan bukta och masten flyttas framåt för pandan.
# Varje del är bildens egna pixlar, med en ny vit kant (lika tjock som bildens, 16 px). Masten förlängs nedåt bakom skrovet (lång rot).
#   uv run --with pillow --with numpy --with scipy python3 verktyg/dela_segelbat.py
import numpy as np
from PIL import Image
from scipy.ndimage import label, binary_dilation, binary_fill_holes, binary_opening
D = 'assets/rekvisita/segelbat-gul/cut/'
a = np.array(Image.open(D + 'segelbat-gul-hel.png').convert('RGBA'))
rgb = a[..., :3].astype(int); al = a[..., 3] > 128
r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
vit = (rgb.min(-1) > 215)
fyll = al & ~vit
rund = lambda k: np.hypot(*np.mgrid[-k:k + 1, -k:k + 1]) <= k
def storst(m):
    l, n = label(m); s = np.bincount(l.ravel()); s[0] = 0; return l == s.argmax()
rod = storst(binary_opening(fyll & (r - g > 70) & (r > 170), rund(2)))
brun = storst(binary_opening(fyll & ~rod & (r - b > 40) & (g < 150) & (g > 90), rund(2)))
# masten är rak: fyll varje rad mellan dess vänstra och högra kant (den ljusa mitten räknas annars inte som brun)
for y in np.where(brun.any(1))[0]:
    x = np.where(brun[y])[0]; brun[y, x.min():x.max() + 1] = True
gul = storst(binary_opening(fyll & (g >= 150) & (r > 190) & (r - b > 90) & ~rod & ~binary_dilation(brun, rund(3)), rund(2)))
# kanten mellan färgfälten (den lite mörkare kritlinjen) räknas till delen den ligger närmast
rod = binary_fill_holes(binary_dilation(rod, rund(4)) & fyll & ~binary_dilation(brun, rund(1)))
gul = binary_fill_holes(binary_dilation(gul, rund(4)) & fyll & ~rod & ~brun)
ys, xs = np.where(brun); print('mast x', xs.min(), xs.max(), 'y', ys.min(), ys.max())
print('skrov y', np.where(gul)[0].min(), np.where(gul)[0].max(), 'segel x', np.where(rod)[1].min(), np.where(rod)[1].max())
KANT = 16
def del_(m, namn, extra=None):
    src = a
    if extra is not None: m, src = extra
    o = np.zeros_like(a)
    o[m] = src[m]; o[m, 3] = 255
    k = binary_dilation(m, rund(KANT)) & ~m
    o[k] = (255, 255, 255, 255)
    im = Image.fromarray(o); im.save(D + f'segelbat-gul-{namn}.png'); print(namn, im.getbbox())
del_(gul, 'skrov'); del_(rod, 'segel')
# masten: förläng 120 px nedåt med sin egen nedersta rad, bakom skrovet
ys = np.where(brun)[0]; y1 = ys.max() - 6; m2 = brun.copy(); s2 = a.copy(); rad = brun[y1 - 30]
for d in range(1, 121):
    m2[y1 + d] |= rad; s2[y1 + d][rad] = a[y1 - 30 - (d % 24)][rad]
del_(None, 'mast', (m2, s2))
