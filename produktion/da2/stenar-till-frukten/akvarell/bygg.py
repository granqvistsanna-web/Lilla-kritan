# Akvarellprovet för Stenar till frukten (Sanna 21/12: "try creating new bg and tree and dino texture in water color style we tried in test").
# Flow-bilderna (Nano Banana 2.1, 0 krediter): bakgrund-flow.jpg (dagens bakgrund + 101:s akvarelldal som stil), palm-flow.jpg
# (palm3-flow-v2.jpg + 101:s akvarellträd som stil). Det här skriptet gör samma filer som flow/matt.py och flow/klase.py, i akvarell/:
#   palm.png, palm-utan-klase.png (vänstra klasen bortplockad), klase-hel.png / klase-utan2.png / klase-bit.png (klasen ur palmen själv,
#   så att den har exakt samma stil; biten = de nedersta druvorna), bakgrund.jpg, och matt.json med samma nycklar (stenarna ur flow/matt.json).
# Friläggningen är akvarellprovets (101 utkast-5/akvarell-klipp.py): alfa ur avståndet till vitt och färgen räknad tillbaka från papperet,
# så att kanten inte blir vit; små hål (ljusa fläckar i målningen) fylls, glipor mellan bladen blir genomskinliga.
#   python3 akvarell/bygg.py   (från scenmappen)
import json, os
import numpy as np
from PIL import Image
from scipy import ndimage
HAR = os.path.dirname(os.path.abspath(__file__))
P = lambda f: os.path.join(HAR, f)

def klipp(rgb, t0=0.04, t1=0.13):
    c = rgb.astype(float) / 255.
    d = np.sqrt(((1 - c) ** 2).sum(-1))
    a = np.clip((d - t0) / (t1 - t0), 0, 1)
    fast = ndimage.binary_opening(a > 0.5, iterations=2)
    lab, n = ndimage.label(fast); st = ndimage.sum(fast, lab, range(1, n + 1))
    fast = np.isin(lab, 1 + np.flatnonzero(st > 2000))              # bort med prickar och brus
    hal, n = ndimage.label(ndimage.binary_fill_holes(fast) & ~fast); hs = ndimage.sum(np.ones_like(hal), hal, range(1, n + 1))
    fast = fast | np.isin(hal, 1 + np.flatnonzero(hs < 600))       # små ljusa fläckar fylls
    nara = ndimage.binary_dilation(fast, iterations=3)
    a = np.where(fast, 1., np.where(nara, a, 0.))
    a = ndimage.gaussian_filter(a, 0.6)
    f = np.where(a[..., None] > 0.02, np.clip((c - (1 - a[..., None])) / np.maximum(a[..., None], 0.02), 0, 1), c)
    return np.dstack([f, a]), fast

def u8(x): return (np.clip(x, 0, 1) * 255).astype(np.uint8)
def beskar(rgba, mask, m=6):
    ys, xs = np.nonzero(mask); y0, y1, x0, x1 = max(0, ys.min() - m), ys.max() + 1, max(0, xs.min() - m), min(mask.shape[1], xs.max() + 1 + m)
    return rgba[y0:y1, x0:x1], mask[y0:y1, x0:x1]

M = json.load(open(os.path.join(HAR, '../flow/matt.json')))
ut = {'stenar': M['stenar']}   # utan &lang: dagens lila stenar ur flow/; de färgade akvarellstenarna (akvarell/stenar.py) behålls
if os.path.exists(P('matt.json')) and json.load(open(P('matt.json'))).get('stenar', [{}])[0].get('fil', '').startswith('sten1-'): ut['stenar'] = json.load(open(P('matt.json')))['stenar']

# palmen
rgba, mask = klipp(np.asarray(Image.open(P('palm-flow.jpg')).convert('RGB')))
rgba, mask = beskar(rgba, mask)
Image.fromarray(u8(rgba)).save(P('palm.png'))
h, w = mask.shape
c = rgba[..., :3] * 255
rod = (c[..., 0] > 140) & (c[..., 0] > c[..., 1] + 70) & (c[..., 0] > c[..., 2] + 50) & mask
rad = np.nonzero(mask[h - 3])[0]; fx = float(rad.mean())
lab, n = ndimage.label(ndimage.binary_closing(rod, iterations=8))
st = ndimage.sum(rod, lab, range(1, n + 1)); stora = [i + 1 for i in range(n) if st[i] > 0.25 * st.max()]
vk = min(stora, key=lambda i: np.nonzero(lab == i)[1].mean())
ys, xs = np.nonzero((lab == vk) & rod)
kx, ky = float(xs.mean()), int(ys.max())
ut['palm'] = {'fil': 'palm.png', 'w': w, 'h': h, 'klase': [round(kx, 1), ky], 'fot': [round(fx, 1), h], 'klase_bred': int(xs.max() - xs.min())}

# klasen: druvorna (röda) och deras tuschkonturer, inte bladen
gron = (c[..., 1] > c[..., 0] + 5) & mask
klase = ndimage.binary_dilation(ndimage.binary_fill_holes(lab == vk), iterations=6) & mask & ~gron
lb, n = ndimage.label(klase); klase = lb == np.argmax(ndimage.sum(klase, lb, range(1, n + 1))) + 1   # den sammanhängande klasen
hel = np.zeros_like(rgba); hel[klase] = rgba[klase]
ys2, xs2 = np.nonzero(klase); y0, y1, x0, x1 = ys2.min() - 4, ys2.max() + 5, xs2.min() - 4, xs2.max() + 5
# biten: tre hela druvor framme nere till vänster (som i dag, Sanna 20/12), den nedersta och två i raden ovanför. Akvarellens
# ljusfläckar delar druvorna, så de går inte att räkna ut ur färgen: cirklarna är mätta för hand i klase-hel.png (x, y, radie).
DRUVOR = [(88, 220, 31), (85, 180, 33), (42, 177, 24)]
yy_, xx_ = np.mgrid[:h, :w]
bitm = np.zeros_like(klase)
for x, y, r in DRUVOR: bitm |= (xx_ - x0 - x) ** 2 + (yy_ - y0 - y) ** 2 < (r + 2) ** 2
bitm &= klase
bit = np.zeros_like(rgba); bit[bitm] = rgba[bitm]
utanm = klase & ~ndimage.binary_dilation(bitm, iterations=2)
lb, n = ndimage.label(utanm); utanm = lb == np.argmax(ndimage.sum(utanm, lb, range(1, n + 1))) + 1   # inget svävande kvar
utan = np.zeros_like(rgba); utan[utanm] = rgba[utanm]
snitt = utanm & ndimage.binary_dilation(klase & ~utanm, iterations=3)
utan[snitt, :3] = np.array([92, 40, 32]) / 255.                  # snittet får tuschens mörkbruna kontur
for arr, fil in [(hel, 'klase-hel.png'), (utan, 'klase-utan2.png'), (bit, 'klase-bit.png')]:
    Image.fromarray(u8(arr[y0:y1, x0:x1])).save(P(fil))
rh = rod[y0:y1, x0:x1] & klase[y0:y1, x0:x1]; yy, xx = np.nonzero(rh); yb, xb = np.nonzero(bitm[y0:y1, x0:x1])
ut['klase'] = {'hel': 'klase-hel.png', 'utan': 'klase-utan2.png', 'w': int(x1 - x0), 'h': int(y1 - y0), 'ank': [round(float(xx.mean()), 1), int(yy.max())],
               'bred': int(xx.max() - xx.min()), 'bit': 'klase-bit.png', 'bit_mitt': [round(float(xb.mean()), 1), round(float(yb.mean()), 1)], 'bit_bred': int(xb.max() - xb.min())}
# palmen utan vänstra klasen
pu = rgba.copy(); pu[ndimage.binary_dilation(klase, iterations=5) & ~gron, 3] = 0
Image.fromarray(u8(pu)).save(P('palm-utan-klase.png')); ut['palm']['utan_klase'] = 'palm-utan-klase.png'

# bakgrunden: horisonten = tuschlinjen där ängen börjar (raden under kullarna där nästan hela raden är ängsgrön)
b = np.asarray(Image.open(P('bakgrund-flow.jpg')).convert('RGB')).astype(float)
# himlens översta 220 rader tonas mot en jämn färg, så att himlen ovanför bilden (index.html, introt och låga vinklar) inte får en skarv
topp = np.median(b[:12].reshape(-1, 3), 0); k = np.clip(1 - np.arange(220) / 220, 0, 1)[:, None, None] ** 1.5
b[:220] = b[:220] * (1 - k) + topp * k
Image.fromarray(b.astype(np.uint8)).save(P('bakgrund.jpg'), quality=93)
a = b.astype(int); H = a.shape[0]
# horisonten = den raka tuschlinjen där ängen börjar: raden i mittbandet med flest mörka tuschpixlar (kullarnas linjer lutar)
mork = (a.sum(-1) < 420).mean(1); y0 = int(H * 0.35)
ut['bakgrund'] = 'bakgrund.jpg'
ut['horisont'] = y0 + int(np.argmax(mork[y0:int(H * 0.65)])) + 2
# ängens färger (index.html ritar marken under kameran i dem) och himlens översta färg (introt tittar upp i himlen)
hx = lambda v: '#%02x%02x%02x' % tuple(int(round(x)) for x in v)
ang = a[int(H * 0.6):].reshape(-1, 3); l = ang @ [0.3, 0.59, 0.11]
ut['ang'] = [hx(np.median(ang, 0)), hx(np.median(ang[l < np.percentile(l, 25)], 0)), hx(np.median(ang[l > np.percentile(l, 75)], 0))]
ut['himmel'] = hx(np.median(a[:12].reshape(-1, 3), 0))
# marken under kameran: en bit av ängen (nedre delen av bilden, utan grästuvorna), speglad så att den går att upprepa (ang-tex.jpg)
bit_ = b[int(H * 0.62):int(H * 0.86), int(a.shape[1] * 0.08):int(a.shape[1] * 0.72)]
bit_ = np.asarray(Image.fromarray(bit_.astype(np.uint8)).resize((1024, 1024), Image.BICUBIC)).astype(float)
rad_ = np.concatenate([bit_, bit_[:, ::-1]], 1); tex_ = np.concatenate([rad_, rad_[::-1]], 0)
Image.fromarray(tex_.astype(np.uint8)).save(P('ang-tex.jpg'), quality=90); ut['ang_tex'] = 'ang-tex.jpg'
json.dump(ut, open(P('matt.json'), 'w'), indent=1, ensure_ascii=False)
print(json.dumps(ut))
# kritgräs vid palmens fot och tuvorna till ängen (akvarell/gras.py), på de nya palmerna
for f in ['palm-utan-gras.png', 'palm-utan-klase-utan-gras.png']:
    if os.path.exists(P(f)): os.remove(P(f))
import subprocess, sys; subprocess.run([sys.executable, P('gras.py')], check=True)
# mer djup: mättare palm och kullar (akvarell/djup.py, Sanna 21/12)
subprocess.run([sys.executable, P('djup.py'), '--ny'], check=True)
