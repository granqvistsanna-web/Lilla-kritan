# Benens långa rötter och de bortre benen (stegosaurusen, 2026-12-19).   python3 ben-rot.py   (efter klipp.py; numpy, PIL; går att köra om)
# Rötterna: klipp.py gav de närmre benen en rot av bildens egna pixlar ovanför magen (låret, men också magens gräddvita kant i kanterna),
# som syntes som en trappstegsformad bit när kroppen lutade. Nu byggs roten i benets egen färg (lång rot, LK-regel): bara benets del
# under magen behålls, och de översta 16 raderna speglas uppåt 90 px med toppen uttonad. Roten göms bakom kroppen.
# De bortre benen: klipp.py tar bort dem ur kroppen (de låg som egna ytor under magen, nästan dolda bakom de närmre), så de blir
# kopior av de närmre benen, flyttade dit de stod i Sannas bild och lite mörkare.
import numpy as np, json
from PIL import Image

J = json.load(open('lager.json')); MX, MY = np.array(J['mage']).T
cy = lambda x: np.interp(x, MX, MY)
ROT, BAND, TONA = 90, 16, 14
# närmre benet → det bortre: förskjutning (px) mätt mot de bortre benens synliga ytor i original/hel-sanna-1.jpg
# (bortre fram x 305–383, sula ca 730; bortre bak x 542–612, sula ca 729)
BEN = {'ben-bort-fram': ('ben-nara-fram', -86, -25), 'ben-bort-bak': ('ben-nara-bak', -74, -24)}

def eget(namn):   # det närmre benets egen del under magen, med lång rot i egen färg
    a = np.asarray(Image.open(namn + '.png')).astype(float); H, W = a.shape[:2]; ut = np.zeros_like(a)
    for x in range(W):
        y0 = int(round(cy(x))) + 3
        if a[y0:, x, 3].max(initial=0) < 8: continue
        ut[y0:, x] = a[y0:, x]
        for d in range(1, ROT + 1):   # spegla bandet under y0 uppåt (fram och tillbaka), så kritstrukturen fortsätter utan söm
            k = (d - 1) % (2 * BAND); src = y0 + (k if k < BAND else 2 * BAND - 1 - k)
            px = a[src, x].copy(); px[3] *= min(1.0, (ROT - d) / TONA); ut[y0 - d, x] = px
    return ut

EGEN = {n: eget(n) for n in ('ben-nara-fram', 'ben-nara-bak')}
for n, b in EGEN.items():
    Image.fromarray(b.astype(np.uint8)).save(n + '.png')
for ny, (fran, dx, dy) in BEN.items():
    b = EGEN[fran]; s = np.zeros_like(b)
    s[max(0, dy):b.shape[0] + min(0, dy), max(0, dx):b.shape[1] + min(0, dx)] = b[max(0, -dy):b.shape[0] - max(0, dy), max(0, -dx):b.shape[1] - max(0, dx)]
    s[..., :3] = np.clip(s[..., :3] * 0.86, 0, 255)   # längre bort: mörkare (som hjältens bortre bakben, brightness 0.86)
    Image.fromarray(s.astype(np.uint8)).save(ny + '.png')
    ys, xs = np.nonzero(s[..., 3] > 128); print(ny, 'x', xs.min(), xs.max(), 'sula', ys.max())
