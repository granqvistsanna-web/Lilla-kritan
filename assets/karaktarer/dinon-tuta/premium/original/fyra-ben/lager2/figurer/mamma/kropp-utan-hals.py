# Mammans kropp utan hals (Sanna 19/12: "just the body with no neck to make design more easy to rig"): halsen ritas i kod (dino-docka.js halsKod).
# Lyfter original/kropp-utan-hals-sanna.jpg (magranden och konturen är bleka, så masken är "inte vitt" i stället för klipp.py:s mättnad),
# lägger den där den gamla kroppen låg (främre kanten x 460, magens underkant y 614) och skriver kropp.png + kroppens mått i matt.json
# (MAGE, HULL.kropp, bakkant). Svansen och halsens mått står kvar. Kör: python3 kropp-utan-hals.py   (efter klipp.py mamma, som skriver över kropp.png)
import sys, json, numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0, '..'); from klipp import rgba, lagg, kontur
FIL, S, FRAN, TILL = 'original/kropp-utan-hals-sanna.jpg', 0.72, (219, 892), (460, 614)
TON = np.array([190 / 177, 148 / 133, 204 / 196])   # kroppens lila mot huvudets och svansens medel
a = np.asarray(Image.open(FIL).convert('RGB')); ai = a.astype(int)
m = ndimage.binary_fill_holes(ai.min(2) < 238); m = ndimage.binary_opening(m, iterations=2)
l, n = ndimage.label(m); m = l == (np.argmax(ndimage.sum(m, l, range(1, n + 1))) + 1)
lyft_ = rgba(a, m).astype(float); fa = lyft_[..., :3]; mat = (fa.max(2) - fa.min(2)) > 40
fa[mat] = np.clip(fa[mat] * TON, 0, 255); lyft_[..., :3] = fa   # samma lila som huvudet och svansen (Sanna 19/12: "more seamless")
kropp = lagg(lyft_.astype(np.uint8), S, FRAN, TILL); Image.fromarray(kropp).save('kropp.png')
km = kropp[..., 3] > 128; xs = np.nonzero(km.any(0))[0]
mage = [[int(x), int(np.nonzero(km[:, x])[0].max()) - 6] for x in range(xs.min(), xs.max(), 8)]
xr = int(xs.max()); yr = int(np.mean(np.nonzero(km[:, xr - 2])[0]))
M = json.load(open('matt.json')); M.update(MAGE=mage, bakkant=[xr, yr]); M['HULL']['kropp'] = kontur(km)
M['kalla']['kropp'] = FIL.split('/')[-1]; M['skala']['kropp'] = S
json.dump(M, open('matt.json', 'w'), ensure_ascii=False, separators=(',', ':'))
print('kropp', xs.min(), xr, 'topp', int(np.nonzero(km.any(1))[0].min()), 'bakkant', [xr, yr])
