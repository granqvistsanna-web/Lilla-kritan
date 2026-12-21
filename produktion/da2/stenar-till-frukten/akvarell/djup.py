# Mer djup i akvarellen (Sanna 21/12: "to akvarell look for oppotunities to add some more depth, maybe a bit mre saturated tree, hills, shadows").
#  - palmen och klasarna: mättare färg och lite mer kontrast (klasarna är tagna ur palmen, så de följer med)
#  - kullarna och buskarna vid horisonten: mättare; de främre gröna kullarna mest och lite mörkare, de bortre lila mindre (luftperspektiv)
# Skuggorna görs i index.html (akvPol, &akvarell).
# Läser alltid de orörda bilderna i akvarell/utan-djup/ (sparas första gången), så att flera körningar inte lägger på varandra.
# Efter gras.py (som skriver om palm.png) körs den med --ny. bygg.py anropar den sist med --ny (då är bilderna nyss gjorda och blir de nya orörda). Ensam: python3 akvarell/djup.py [--palm 1.3] [--kullar 1.7]
import argparse, os, shutil
import numpy as np
from PIL import Image
from scipy import ndimage
HAR = os.path.dirname(os.path.abspath(__file__))
P = lambda f: os.path.join(HAR, f)
REN = P('utan-djup'); os.makedirs(REN, exist_ok=True)
ap = argparse.ArgumentParser(); ap.add_argument('--ny', action='store_true'); ap.add_argument('--palm', type=float, default=1.3); ap.add_argument('--kullar', type=float, default=1.7)
A = ap.parse_args()

def ren(fil):   # den orörda bilden
    r = os.path.join(REN, fil)
    if A.ny or not os.path.exists(r): shutil.copy(P(fil), r)
    return r

def mattare(rgb, s, kontrast=1.0):
    l = (rgb @ [0.3, 0.59, 0.11])[..., None]
    rgb = l + (rgb - l) * s
    return 0.5 + (rgb - 0.5) * kontrast

PALM = ['palm.png', 'palm-utan-klase.png', 'klase-hel.png', 'klase-utan2.png', 'klase-bit.png']   # inte palm-utan-gras*.png: de är gras.py:s källor
for f in PALM:
    if not os.path.exists(P(f)): continue
    a = np.asarray(Image.open(ren(f)).convert('RGBA')).astype(float) / 255
    a[..., :3] = mattare(a[..., :3], A.palm, 1.05)
    Image.fromarray((np.clip(a, 0, 1) * 255).round().astype(np.uint8)).save(P(f))

# kullarna: banden ovanför horisonten där färgen är kall (lila, blå) eller grön, inte himlens varma rosa och persika
import json
M = json.load(open(P('matt.json'))); hz = M['horisont']
b = np.asarray(Image.open(ren('bakgrund.jpg')).convert('RGB')).astype(float) / 255
H = b.shape[0]; R, G, B = b[..., 0], b[..., 1], b[..., 2]
yy = np.arange(H)[:, None]
band = (yy > hz - 0.28 * H) & (yy < hz + 4)
kall = (B > R - 0.02) | (G > R + 0.01)
mask = ndimage.gaussian_filter((band & kall).astype(float), 3)
gron = ndimage.gaussian_filter(((G > R + 0.01) & (G > B - 0.02) & band).astype(float), 3)   # de främre kullarna och buskarna
s = 1 + (A.kullar - 1) * mask + 0.25 * gron
l = (b @ [0.3, 0.59, 0.11])[..., None]
ut = l + (b - l) * s[..., None]
ut = ut * (1 - 0.12 * gron)[..., None]   # de främre gröna lite mörkare: närmare
Image.fromarray((np.clip(ut, 0, 1) * 255).round().astype(np.uint8)).save(P('bakgrund.jpg'), quality=93)
print('palm', A.palm, 'kullar', A.kullar, 'horisont', hz, 'kullpixlar', int((mask > 0.5).sum()))
