# Halsen klipps mitt på röret (där den är ett jämnt rör snett ner mot bröstet). Under snittet hör halsen till kroppen
# (en stump i originalets pixlar, mjuk övre kant), över snittet är den en egen del med en rot 40 px ner bakom stumpen.
import sys, json
sys.path.insert(0, '/Users/sannagranqvist/Documents/Lilla-kritan/verktyg')
from PIL import Image; import numpy as np
from scipy import ndimage
from egen_kant import kant_mask, klipp
klipp('svan-body.png', 'cut/svan-body.png', beskar=False)   # börja från ett rent kroppsurklipp
O = np.asarray(Image.open('svan-faceless.png').convert('RGB')).astype(np.uint8)
Mo = kant_mask(O.astype(int), 12)
body = np.asarray(Image.open('cut/svan-body.png').convert('RGBA')).copy()
Mb = body[..., 3] > 128
yy, xx = np.mgrid[:1024, :1024].astype(float)
C = np.array([388.0, 360.0])                      # rörets mitt vid snittet
A = np.array([-0.63, 1.0]); A /= np.linalg.norm(A)  # rörets riktning, nedåt mot bröstet
s = (xx - C[0]) * A[0] + (yy - C[1]) * A[1]        # >0 under snittet
# halsens område: allt i Mo som inte är kroppen, plus rörets fortsättning ner till kroppen
X = ndimage.binary_opening(Mo & ~Mb, iterations=3)
lab, n = ndimage.label(X); sz = ndimage.sum(X, lab, range(1, n + 1))
hals_hel = lab == 1 + int(np.argmax(sz))
nara = ndimage.binary_dilation(hals_hel, iterations=6) & Mo
stump = Mo & (s >= 0) & (ndimage.distance_transform_edt(~hals_hel) < 60) & (yy < 560)
ls, ns = ndimage.label(stump); stump = np.isin(ls, np.unique(ls[stump & Mb]))   # bara biten som sitter ihop med kroppen (inte näbben)
del_ = nara & ~(stump & (s >= 40))
ut = np.zeros((1024, 1024, 4), np.uint8); ut[del_, :3] = O[del_]; ut[del_, 3] = 255
Image.fromarray(ut).save('cut/svan-hals.png')
alfa = np.clip(s / 14.0, 0, 1)                     # mjuk övre kant över 14 px, så att snittet inte syns
ny = stump & ~Mb
body[ny, :3] = O[ny]; body[ny, 3] = (alfa[ny] * 255).astype(np.uint8)
inne = stump & Mb                                   # där kroppens vita kant korsar halsen: originalet
body[inne, :3] = O[inne]
Image.fromarray(body).save('cut/svan-body.png')
R = json.load(open('svan-rigg.json')); R['delar']['hals']['vridpunkt'] = [int(C[0] + A[0] * 12), int(C[1] + A[1] * 12)]
json.dump(R, open('svan-rigg.json', 'w'), indent=2)
print('hals px', int(del_.sum()), 'stump px', int(stump.sum()), 'led', R['delar']['hals']['vridpunkt'])
