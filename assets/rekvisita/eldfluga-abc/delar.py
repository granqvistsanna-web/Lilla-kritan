"""Eldflugans delar för fjärilens rigg (engelska ABC F, 2026-12-06): original/eldfluga-1.jpeg -> cut/fia-body.png, fia-wing-l.png, fia-wing-r.png.
Flow-bilden ligger pixel för pixel som fia-faceless.png, så delarna får samma rutor och vridpunkter som Fias cut-slat/ (fia-rigg.json).
Vingarna: Fias cut-slat-vingars form (alfa och vita kant), färgen ur Flow-bilden; där Flow har kroppen eller vitt (under kroppen) fylls vingens färg i.
Kroppen: Flows mörka huvud, gula lykta och antenner, med en ny vit kant (9 px, som slata-kanter.py). Huvudet ljusas lite, så att ögonen i kod syns.
Kör från repots rot: python3 assets/rekvisita/eldfluga-abc/delar.py"""
import cv2, numpy as np

H = 'assets/rekvisita/eldfluga-abc/'
FIA = 'assets/karaktarer/fjarilen-fia/premium/'
RIM = 9
src = cv2.imread(H + 'original/eldfluga-1.jpeg')
hsv = cv2.cvtColor(src, cv2.COLOR_BGR2HSV)
mork = src.max(2) < 140                                         # huvudet och antennerna
gul = (hsv[..., 0] > 15) & (hsv[..., 0] < 40) & (hsv[..., 1] > 60)
bla = (hsv[..., 0] > 85) & (hsv[..., 0] < 125) & (hsv[..., 1] > 25) & (src.min(2) > 140)   # inte den grå skuggan vid kroppen
E = lambda r: cv2.getStructuringElement(cv2.MORPH_ELLIPSE, (2 * r + 1, 2 * r + 1))

def spara(namn, rgb, alfa):
    cv2.imwrite(H + f'cut/{namn}.png', np.dstack([rgb.clip(0, 255).astype(np.uint8), (alfa * 255).clip(0, 255).astype(np.uint8)]))

# kroppen
kr = (mork | gul).astype(np.uint8)
kr = cv2.morphologyEx(kr, cv2.MORPH_CLOSE, E(3))
n, lab, st, _ = cv2.connectedComponentsWithStats(kr)
kr = np.isin(lab, [i for i in range(1, n) if st[i, 4] > 300]).astype(np.uint8)   # huvud, lykta och antenner, inga brusprickar
sm = cv2.GaussianBlur(kr.astype(np.float32), (0, 0), 1.5)
fyll = np.clip((sm - 0.5) * 4 + 0.5, 0, 1)
d = cv2.distanceTransform(1 - (sm > 0.5).astype(np.uint8), cv2.DIST_L2, 5)
rim = np.clip(RIM + 0.5 - d, 0, 1)
farg = src.astype(float)
huvud = mork & (np.mgrid[:1024, :1024][0] < 560)
farg[huvud] += np.array([24, 36, 52])                           # BGR: varmare och ljusare brun (#764E3E ungefär), ögonen syns
farg = farg * fyll[..., None] + 255 * (1 - fyll[..., None])     # vit kant utanför färgen
spara('fia-body', farg, np.maximum(fyll, rim))

# vingarna
vingfarg = np.where(bla[..., None], src, 0).astype(np.uint8)
hal = (~bla).astype(np.uint8) * 255
vingfarg = cv2.inpaint(vingfarg, hal, 25, cv2.INPAINT_TELEA)    # vingens färg in under kroppen och ut i kanten
for sida in ['l', 'r']:
    fia = cv2.imread(FIA + f'cut-slat/fia-wing-{sida}.png', -1)
    al = fia[..., 3] / 255
    vit = (fia[..., :3].min(2) > 200) & (cv2.cvtColor(fia[..., :3], cv2.COLOR_BGR2HSV)[..., 1] < 40)   # Fias vita kant
    rgb = np.where(vit[..., None], fia[..., :3], vingfarg).astype(float)
    spara(f'fia-wing-{sida}', rgb, al)

# hela eldflugan utan ansikte (för konturen) = Flows bild
cv2.imwrite(H + 'cut/eldfluga-faceless.png', src)
print('klart')
