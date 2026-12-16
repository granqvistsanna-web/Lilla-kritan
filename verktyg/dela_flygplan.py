# Delar flygplan-oppet.png i kropp och vinge (087, Sanna 2026-12-15: "more 3d movement"), så att vingen kan sticka ut ur kroppen i 3D.
# Designen är orörd: vingen är bildens egna pixlar, och bara ytan bakom den målas i (kroppens röda, undre linje och vita kant).
#   uv run --with pillow --with numpy --with scipy python3 verktyg/dela_flygplan.py
import numpy as np
from PIL import Image, ImageDraw
from scipy.interpolate import splprep, splev
from scipy.ndimage import binary_dilation
D = 'assets/rekvisita/flygplan-oppet/cut/flygplan-oppet'
im = np.array(Image.open(D + '.png').convert('RGBA')); H, W = im.shape[:2]
V = [(855,1148),(940,1088),(1000,1033),(1040,1022),(1120,1010),(1200,1003),(1280,1002),(1360,1009),(1430,1025),(1475,1045),(1494,1080),(1485,1112),(1455,1141),(1400,1176),(1340,1213),(1270,1256),(1200,1298),(1130,1331),(1070,1359),(1000,1375),(920,1381),(850,1377),(795,1363),(755,1336),(732,1306),(728,1280),(745,1250),(780,1214),(825,1170)]
def ytan(p):
    m = Image.new('L', (W, H)); ImageDraw.Draw(m).polygon([tuple(map(float, q)) for q in p], fill=255); return np.array(m) > 0
x, y = splev(np.linspace(0, 1, 800), splprep(np.array(V + V[:1], float).T, s=60, per=True)[0]); vinge = ytan(np.c_[x, y])
rund = lambda r: np.hypot(*np.mgrid[-r:r + 1, -r:r + 1]) <= r
ut = np.zeros_like(im); ut[binary_dilation(vinge, rund(16))] = (255, 253, 246, 255); ut[vinge] = im[vinge]; ut[vinge, 3] = 255
Image.fromarray(ut).save(D + '-vinge.png')
# kroppen: allt under dess undre linje bort, ytan bakom vingen i kroppens röda
xb = np.arange(W); yb = np.interp(xb, *zip((780,1149),(820,1157),(890,1171),(960,1184),(1050,1197),(1150,1207),(1250,1212),(1375,1213)))
Y = np.arange(H)[:, None]; inne = (xb > 780) & (xb < 1400); nara = binary_dilation(vinge, rund(22))
kr = im.copy(); rng = np.random.default_rng(87); brus = rng.normal(0, 5, (H, W, 1))
fyll = nara & (Y <= yb); kr[fyll, :3] = np.clip(np.array([222, 71, 40]) + brus, 0, 255).astype(np.uint8)[fyll]
linje = fyll & (Y > yb - 17) & inne; kr[linje, :3] = (176, 46, 28); kr[fyll, 3] = 255
under = nara & (Y > yb); kr[under] = 0; kant = under & (Y <= yb + 16) & (xb > 790) & (xb < 1390); kr[kant] = (255, 253, 246, 255)
Image.fromarray(kr).save(D + '-kropp.png')
