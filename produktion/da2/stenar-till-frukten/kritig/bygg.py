# Kritprovet för Stenar till frukten (Sanna 21/12: "lets try a subtle crayon texture instead of akvarell"). En kopia av akvarell/bygg.py för krita.
# Flow-bilderna (Nano Banana 2.1, 0 krediter, projektet da2-stenar-till-frukten): bakgrund-flow.jpg (flow/bakgrund.jpg för kompositionen,
# assets/bakgrunder/angen/angen-v4.png för den mjuka vaxkritan) och palm-flow.jpg (flow/palm3-flow-v2.jpg + angen-v4.png). Skriptet gör samma
# filer som flow/matt.py och flow/klase.py, i kritig/: palm.png, palm-utan-klase.png, klase-hel.png / klase-utan2.png / klase-bit.png (klasen ur
# palmen själv), bakgrund.jpg, ang-tex.jpg och matt.json med samma nycklar. Friläggningen är akvarellens: alfa ur avståndet till vitt, färgen räknad
# tillbaka från papperet, så att kanten inte blir vit.
#   python3 kritig/bygg.py   (från scenmappen)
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
    # kritan: papperets vita prickar i kanten fick alfa 1 och blev en ljus kant; i ett band på 4 px innanför kanten räknas alfa ur
    # pappret i stället (kanten blir lite bruten, som krita), och vita prickar inne i ytan dras 60 % mot omgivningen (subtilare korn)
    inne = ndimage.binary_erosion(fast, iterations=4)
    a = np.where(inne, 1., np.where(nara, a, 0.))
    w = ndimage.uniform_filter(fast.astype(float), 9) + 1e-6          # medel bara över ytan, inte över det vita utanför
    med = np.dstack([ndimage.uniform_filter(c[..., k] * fast, 9) for k in range(3)]) / w[..., None]
    ljus = fast & (c.mean(-1) > med.mean(-1) + np.where(inne, 0.08, 0.03))
    c = np.where(ljus[..., None], c * 0.4 + med * 0.6, c)
    a = ndimage.gaussian_filter(a, 0.6)
    f = np.where(a[..., None] > 0.02, np.clip((c - (1 - a[..., None])) / np.maximum(a[..., None], 0.02), 0, 1), c)
    return np.dstack([f, a]), fast

def u8(x): return (np.clip(x, 0, 1) * 255).astype(np.uint8)
def beskar(rgba, mask, m=6):
    ys, xs = np.nonzero(mask); y0, y1, x0, x1 = max(0, ys.min() - m), ys.max() + 1, max(0, xs.min() - m), min(mask.shape[1], xs.max() + 1 + m)
    return rgba[y0:y1, x0:x1], mask[y0:y1, x0:x1]

M = json.load(open(os.path.join(HAR, '../flow/matt.json')))
ut = {'stenar': M['stenar']}   # utan &lang: dagens lila stenar ur flow/; de färgade kritstenarna (kritig/stenar.py) behålls
if os.path.exists(P('matt.json')) and json.load(open(P('matt.json'))).get('stenar', [{}])[0].get('fil', '').startswith('sten1-'): ut['stenar'] = json.load(open(P('matt.json')))['stenar']

# palmen
rgba, mask = klipp(np.asarray(Image.open(P('palm-flow.jpg')).convert('RGB')))
rgba, mask = beskar(rgba, mask)
# starkare färg (Sanna 21/12: "make tree a bit stronger color too"): mättnaden 1,3 gånger och lite djupare ton; klasen tas ur samma bild
g_ = rgba[..., :3].mean(-1, keepdims=True); rgba[..., :3] = np.clip(g_ + (rgba[..., :3] - g_) * 1.3, 0, 1) ** 1.08
# stammen djupare brun (Sanna 21/12: "make tree trunk color a bit deeper brown"): bara de bruna pixlarna (nyans 18–48°), inte bladen eller de röda druvorna
c_ = rgba[..., :3]; mx, mn = c_.max(-1), c_.min(-1); hue = np.degrees(np.arctan2(np.sqrt(3) * (c_[..., 1] - c_[..., 2]), 2 * c_[..., 0] - c_[..., 1] - c_[..., 2])) % 360
brun = ndimage.gaussian_filter(((hue > 18) & (hue < 48) & (mx - mn > 0.12)).astype(float), 1.5)[..., None]
rgba[..., :3] = c_ * (1 - brun) + np.clip(c_ * np.array([0.84, 0.74, 0.66]), 0, 1) * brun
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
# biten: tre hela druvor nere (som i dag, Sanna 20/12), den nedersta och två i raden ovanför. Druvorna går in i varandra med samma
# röda kritlinje, så de går inte att räkna ut ur färgen: cirklarna är mätta för hand i klase-hel.png (x, y, radie), 21/12.
DRUVOR = [(88, 227, 22), (90, 184, 26), (44, 183, 21)]
yy_, xx_ = np.mgrid[:h, :w]
bitm = np.zeros_like(klase)
for x, y, r in DRUVOR: bitm |= (xx_ - x0 - x) ** 2 + (yy_ - y0 - y) ** 2 < (r + 2) ** 2
bitm &= klase
bit = np.zeros_like(rgba); bit[bitm] = rgba[bitm]
utanm = klase & ~ndimage.binary_dilation(bitm, iterations=2)
lb, n = ndimage.label(utanm); utanm = lb == np.argmax(ndimage.sum(utanm, lb, range(1, n + 1))) + 1   # inget svävande kvar
utan = np.zeros_like(rgba); utan[utanm] = rgba[utanm]
snitt = utanm & ndimage.binary_dilation(klase & ~utanm, iterations=3)
utan[snitt, :3] = np.array([140, 48, 44]) / 255.                 # snittet får druvornas mörkröda kritlinje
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
a = b.astype(int); H = a.shape[0]
# horisonten = den raka tuschlinjen där ängen börjar: raden i mittbandet med flest mörka tuschpixlar (kullarnas linjer lutar)
mork = (a.sum(-1) < 420).mean(1); y0 = int(H * 0.35)
ut['bakgrund'] = 'bakgrund.jpg'
ut['horisont'] = y0 + int(np.argmax(mork[y0:int(H * 0.65)])) + 2
# ängen brunare och mindre turkos (Sanna 21/12: "make the ground more brownish and green less teal"): varje pixel under horisonten
# flyttas från ängens mediefärg till ANG_MAL med samma avvikelse, så kritkornet och fläckarna blir kvar; övergången mjuk över 6 rader
ANG_MAL = np.array([166, 174, 118.])   # varm olivgrön med brunt i
hz = ut['horisont']; med = np.median(b[hz + 20:].reshape(-1, 3), 0)
v = np.clip((np.arange(H) - hz + 3) / 6, 0, 1)[:, None, None]
b = b + v * (ANG_MAL - med)
b = np.clip(b, 0, 255)
# kullarna mörkare (Sanna 21/12: "hills a bit more dark"): ovanför horisonten blir de blågröna pixlarna (kullar, buskar) 18 % mörkare; himlen och molnen är rosa/vita och rörs inte
kul = np.clip(((b[..., 2] + b[..., 1]) / 2 - b[..., 0] - 4) / 20, 0, 1) * (np.arange(H) < hz + 2)[:, None]
kul = ndimage.gaussian_filter(kul, 1.2)[..., None]
# mörkgröna (Sanna 21/12: "make hills dark green"): kullarnas pixlar flyttas från sin mediefärg till KUL_MAL med samma avvikelse (kritkornet kvar)
KUL_MAL = np.array([86, 116, 78.]); kmed = np.median(b[kul[..., 0] > 0.8].reshape(-1, 3), 0)
b = b + kul * (KUL_MAL - kmed)
Image.fromarray(b.astype(np.uint8)).save(P('bakgrund.jpg'), quality=93)
a = b.astype(int)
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
# kritgräs vid palmens fot och tuvorna till ängen (kritig/gras.py, som akvarellens), på de nya palmerna
for f in ['palm-utan-gras.png', 'palm-utan-klase-utan-gras.png']:
    if os.path.exists(P(f)): os.remove(P(f))
import subprocess, sys; subprocess.run([sys.executable, P('gras.py')], check=True)
