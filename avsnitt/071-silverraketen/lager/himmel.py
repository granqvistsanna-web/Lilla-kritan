"""Himlarna i kod för 071 (ingen Flow-bild). Raketen åker uppåt genom tre:
  kobolt  koboltblå dagshimmel med krämvita moln
  rosa    het rosa himmel, moln nertill och de första stjärnorna överst
  rymd    mörkblå-svart rymd, bara stjärnor (månen läggs på som urklipp; inte helt svart, inget läskigt)
python3 himmel.py <kobolt|rosa|rymd> ut.jpg [bredd]"""
import sys, random, math
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

SORT, UT = sys.argv[1], sys.argv[2]
W = int(sys.argv[3]) if len(sys.argv) > 3 else 2752
H = W * 1536 // 2752
S = W / 2752
rnd = random.Random({'kobolt': 1, 'rosa': 2, 'rymd': 3}[SORT])
FARG = {'kobolt': ((31, 79, 209), (78, 132, 236)),
        'rosa':   ((216, 36, 122), (247, 111, 174)),
        'rymd':   ((14, 14, 34), (40, 30, 84))}[SORT]
TOPP, BOTTEN = np.array(FARG[0], float), np.array(FARG[1], float)

# 1. övergång uppifrån och ner, lätt böjd
y = np.linspace(0, 1, H)[:, None]; x = np.linspace(0, 1, W)[None, :]
t = np.clip(y * 1.05 - 0.05 + 0.10 * (x - 0.5) ** 2, 0, 1) ** 1.2
img = TOPP * (1 - t[..., None]) + BOTTEN * t[..., None]
img = np.clip(img + np.random.default_rng(5).normal(0, 7, (H, W, 1)), 0, 255).astype(np.uint8)
bild = Image.fromarray(img).convert('RGBA')

# 2. sneda kritdrag i en ljusare ton, ojämna och trasiga
drag = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(drag)
ljusare = 22 if SORT == 'rymd' else 34
for _ in range(240):
    x0, y0 = rnd.uniform(-200, W), rnd.uniform(-100, H)
    L, a = rnd.uniform(160, 520) * S, math.radians(rnd.uniform(-34, -26))
    tt = min(max(y0 / H, 0), 1)
    col = tuple(int(min(255, v)) for v in TOPP * (1 - tt) + BOTTEN * tt + ljusare)
    for k in range(int(L / (6 * S))):
        if rnd.random() < 0.18: continue
        px, py, r = x0 + math.cos(a) * k * 6 * S, y0 + math.sin(a) * k * 6 * S, rnd.uniform(3, 7) * S
        d.ellipse([px - r, py - r, px + r, py + r], fill=col + (rnd.randint(40, 90),))
bild = Image.alpha_composite(bild, drag.filter(ImageFilter.GaussianBlur(1.2 * S)))

# 3. stjärnor: rymden full, rosa bara överst, kobolt inga
d = ImageDraw.Draw(bild)
antal = {'kobolt': 0, 'rosa': 60, 'rymd': 130}[SORT]
for _ in range(antal):
    px = rnd.uniform(0, W)
    py = H * rnd.random() ** (3.5 if SORT == 'rosa' else 1.0) * (0.45 if SORT == 'rosa' else 1)
    r = rnd.choice([2, 2, 3, 3, 4, 5]) * S
    d.ellipse([px - r, py - r, px + r, py + r], fill=(255, 246, 228, rnd.randint(150, 240)))
for _ in range(antal // 12):
    px = rnd.uniform(0, W); py = H * rnd.random() * (0.4 if SORT == 'rosa' else 1)
    s = rnd.uniform(10, 20) * S
    d.polygon([(px, py - s), (px + s * .22, py - s * .22), (px + s, py), (px + s * .22, py + s * .22),
               (px, py + s), (px - s * .22, py + s * .22), (px - s, py), (px - s * .22, py - s * .22)], fill=(255, 248, 232, 235))

# 4. moln i kod: krämvita kulor med korn, nertill och i kanterna
def moln(cx, cy, bredd):
    lag = Image.new('RGBA', (W, H), (0, 0, 0, 0)); g = ImageDraw.Draw(lag)
    for i in range(5):
        f = i / 4; r = bredd * (0.16 + 0.10 * math.sin(f * math.pi))
        px = cx - bredd / 2 + f * bredd; py = cy - r * 0.55
        g.ellipse([px - r, py - r, px + r, py + r], fill=(250, 243, 224, 255))
    g.rounded_rectangle([cx - bredd / 2 - bredd * .12, cy - bredd * .10, cx + bredd / 2 + bredd * .12, cy + bredd * .07],
                        radius=int(bredd * .09), fill=(250, 243, 224, 255))
    a = np.array(lag); n = np.random.default_rng(int(cx + cy)).normal(0, 6, a.shape[:2])
    a[..., :3] = np.clip(a[..., :3].astype(float) + n[..., None], 0, 255)
    return Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5 * S))
if SORT in ('kobolt', 'rosa'):
    for (cx, cy, b) in ([(260, 1390, 760), (1500, 1470, 900), (2560, 1330, 620), (60, 760, 420), (2700, 660, 380)]
                        if SORT == 'kobolt' else [(380, 1460, 820), (2320, 1430, 760), (1400, 1530, 560)]):
        bild = Image.alpha_composite(bild, moln(cx * S, cy * S, b * S))

bild.convert('RGB').save(UT, quality=92)
print(UT, W, H)
