# Stående lager ur Sannas Flow-tagning original/hopvikt-flow-1.jpg (Nano Banana 2.1, 19/12, efter "fix feet on landing" och "eget lager för den hopvikta vingen"):
#   vinge-vikt.png  den närmre vingen hopvikt (arm, hand, membran, kanter), byts in när vingarna viks
#   ben-sta.png     två stående ben med platta fötter, bakom kroppen, byts in när fötterna når marken
#   fotter.png      flygfötterna, klippta ur kroppen (kropp.png blir utan dem), bakom kroppen i luften
# Tagningen läggs i riggens ruta med ögat som fästpunkt (ögat är 0,964 gånger så stort i riggen). Polygonerna följer bildens egna linjer;
# kanten mot kroppen tar med linjen och sluts med en stängning, så inget glipar.
# Flow-prompten (bild 1 = original/hel-sanna-2.jpg), Nano Banana 2.1, två tagningar, nr 1 vald:
#   Image 1 shows the character. Draw EXACTLY the same character in exactly the same drawing technique, colours, line, size and white sticker
#   border: the same cute peach orange flying reptile with the long rounded crest, toothless beak, black oval eye with a tiny white shine dot,
#   small smile and blush cheek. Now it has LANDED: it stands calmly on the ground, seen exactly from the side, facing left, at the same size as
#   in image 1. Both wings are FOLDED neatly against the side of the body: the near wing is folded into a compact rounded shape lying along the
#   side and back of the body, the folded wing tip pointing back and up a little behind the shoulder, the cream membrane tucked in, the little
#   three-fingered hand resting at the front. Its two short legs stand straight down under the body with both small round feet flat on the
#   ground, toes pointing forward to the left. The short tail points back. Plain pure white background, the whole figure in the middle with
#   space around it. No teeth, no claws, nothing sharp, no scenery, no ground line, no shadow, no text.
#   python3 klipp-sta.py   (läser original/kropp-med-fotter.png = kropp.png efter klipp-svans.py)
import numpy as np, json, cv2
from PIL import Image
from scipy import ndimage
A = np.asarray(Image.open('original/hopvikt-flow-1.jpg').convert('RGB')).astype(float); h0, w0 = A.shape[:2]; Yv, Xv = np.mgrid[:h0, :w0]
fig = ((A.max(2) - A.min(2)) > 30) | (A.max(2) < 185); l, n = ndimage.label(fig); fig = l == np.argmax(ndimage.sum(fig, l, range(1, n + 1))) + 1
hal, nh = ndimage.label(~fig); stor = ndimage.sum(~fig, hal, range(1, nh + 1))
fig = fig | np.isin(hal, [i + 1 for i in range(nh) if stor[i] < 150])   # bara små hål (ögats glans), inte glipan mellan benen
linje = fig & (A.max(2) < 185)
vit = np.median(A[~ndimage.binary_dilation(fig, iterations=40)], axis=0)
poly = lambda pts: cv2.fillPoly(np.zeros((h0, w0), np.uint8), [np.array([(x + 280, y + 60) for x, y in pts], np.int32)], 1).astype(bool)   # punkterna i kontaktarkets ruta (280, 60)
def del_(P, inre=6, yttre=9):
    M = ndimage.binary_erosion(P, iterations=inre) | (ndimage.binary_dilation(P, iterations=yttre) & ndimage.binary_dilation(linje, iterations=1))
    return ndimage.binary_closing(M, iterations=4) & fig & ndimage.binary_dilation(P, iterations=yttre)
VINGE = [(418, 304), (470, 290), (560, 250), (745, 192), (762, 208), (792, 212), (802, 230), (772, 322), (702, 372), (640, 402), (560, 428), (460, 452), (398, 472), (352, 474), (336, 442), (342, 410), (372, 366), (390, 330)]
BEN = [(352, 548), (585, 548), (580, 640), (352, 640)]   # under kroppens linje; topparna förlängs uppåt (långa rötter)
vinge = del_(poly(VINGE)); ben = fig & poly(BEN) & ~vinge
# långa rötter: varje kolumn i benen dras upp 80 px i benets egen färg (raden 4 px under toppen), gömd bakom magen
ROT = 80; A = A.copy()
for x in np.nonzero(ben.any(0))[0]:
    ys = np.nonzero(ben[:, x])[0]; y0 = ys.min()
    if y0 > 548 + 60 + 3: continue                                   # bara kolumner som når snittet (inte fötternas tår)
    farg = A[min(y0 + 4, ys.max()), x]; ben[y0 - ROT:y0, x] = True; A[y0 - ROT:y0, x] = farg
ben = ndimage.binary_opening(ben, iterations=1)
# ögat → riggen
OV, OR, K = (541.0, 277.0), (396.0, 439.0), 0.964
BEN_DY = -22   # benen upp under riggens mage (kroppen är lite kortare än i tagningen), så att rötterna inte syns
M = np.float32([[K, 0, OR[0] - K * OV[0]], [0, K, OR[1] - K * OV[1]]])
def spara(namn, mask, dy=0):
    M2 = M.copy(); M2[1, 2] += dy
    a = mask * 1.0; band = mask & ~ndimage.binary_erosion(mask, iterations=3)
    a[band] = np.clip((vit.min() - A.min(2)) / 95.0, 0, 1)[band] * 0 + a[band]   # kanten mjukas av warpAffine
    rgba = np.dstack([A, ndimage.gaussian_filter(a, 0.5) * 255]).astype(np.float32)
    ut = cv2.warpAffine(rgba, M2, (1024, 1024), flags=cv2.INTER_AREA, borderValue=(0, 0, 0, 0))
    Image.fromarray(np.clip(ut, 0, 255).astype(np.uint8)).save(namn + '.png')
    ys, xs = np.nonzero(ut[..., 3] > 8); return [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]
ruta = {'vinge-vikt': spara('vinge-vikt', vinge), 'ben-sta': spara('ben-sta', ben, BEN_DY)}
# flygfötterna ur kroppen
K0 = np.asarray(Image.open('original/kropp-med-fotter.png')).astype(float); Y, X = np.mgrid[:1024, :1024]
a0 = K0[..., 3] > 0
fot = a0 & (((X < 640) & (Y > 736)) | ((X >= 640) & (X < 740) & (Y > 702)))
fot = ndimage.binary_opening(fot, iterations=1)
mj = lambda m: ndimage.gaussian_filter(m * 1.0, 0.6)
Image.fromarray(np.dstack([K0[..., :3], K0[..., 3] * mj(fot)]).astype(np.uint8)).save('fotter.png')
kv = ndimage.binary_dilation(fot, iterations=1) & ~ndimage.binary_dilation(~a0, iterations=0)
Image.fromarray(np.dstack([K0[..., :3], K0[..., 3] * (1 - mj(fot))]).astype(np.uint8)).save('kropp.png')
ys, xs = np.nonzero(fot); ruta['fotter'] = [int(xs.min()), int(ys.min()), int(xs.max()), int(ys.max())]
L = json.load(open('lager.json')); L['ruta'].update(ruta); L['sta'] = {'kalla': 'original/hopvikt-flow-1.jpg', 'oga_i_kallan': OV, 'skala': K}
json.dump(L, open('lager.json', 'w'), indent=1); print(ruta)
