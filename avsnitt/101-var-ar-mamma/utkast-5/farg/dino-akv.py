# Hjältens textur i akvarellstil (förälderns kö, Sanna: "make the dinos match the watercolour look: thin dark ink outline, smoother
# surface, softer colours. test on scene B first"): kornet och de hårda banden utslätade, färgen mjukare (mättnad och ton närmare
# trädens och buskarnas lavyr, fortfarande rosa) och svaga lavyrpölar, ljusare och mörkare fläckar som rinner ihop.
# python3 farg/dino-akv.py [mättnad 0,86] [pölar 0,025] [papper 0,05] [in dino-skift.png] [ut dino-akv.png] (lib.rs, AKVDINO=1 med AKVARELL=1)
# Samma tagning 2 på mamman och syskonen (Sanna 20/12: "Take 2, rosier"): mamma-skift.png → mamma-akv.png, bla-/gul-skift.jpg → bla-/gul-akv.png
from PIL import Image, ImageFilter
import numpy as np, sys
här = __file__.rsplit('/', 1)[0]
IN, UT = (sys.argv[4], sys.argv[5]) if len(sys.argv) > 5 else ('dino-skift.png', 'dino-akv.png')
im = Image.open(f'{här}/{IN}').convert('RGB')
# släta ytan: median tar kornet, en mjuk oskärpa tar resten (sömmarna i UV-kartan klarar 2048 px med radie 6)
im = im.filter(ImageFilter.MedianFilter(9)).filter(ImageFilter.GaussianBlur(5))
a = np.asarray(im).astype(float) / 255
lum = (a @ [0.3, 0.59, 0.11])[..., None]
mattn = float(sys.argv[1]) if len(sys.argv) > 1 else 0.86
a = lum + (a - lum) * mattn                     # mjukare färg
papper = float(sys.argv[3]) if len(sys.argv) > 3 else 0.05
a = a * (1 - papper) + papper * np.array([0.98, 0.95, 0.9])  # lite mot papperet
# lavyrpölar: lågfrekvent brus, ±7 %, med en mjuk mörkare rand där pölen torkar
rng = np.random.default_rng(7)
def brus(n):
    s = rng.random((n, n)); return np.asarray(Image.fromarray((s * 255).astype(np.uint8)).resize((2048, 2048), Image.BICUBIC)).astype(float) / 255
p = 0.6 * brus(10) + 0.4 * brus(24)
p = (p - p.mean()) / p.std()
kant = np.exp(-((p - 0.6) / 0.12) ** 2)         # torkkanten runt pölarna
pol = float(sys.argv[2]) if len(sys.argv) > 2 else 0.025   # svagt: pölarna följer inte UV-sömmarna (synliga kanter på halsen vid 0,06)
a = a * (1 + pol * np.tanh(p))[..., None] * (1 - 0.8 * pol * kant)[..., None]
Image.fromarray((np.clip(a, 0, 1) * 255).astype(np.uint8)).save(f'{här}/{UT}')
print('klar', (a.reshape(-1, 3).mean(0) * 255).round())
