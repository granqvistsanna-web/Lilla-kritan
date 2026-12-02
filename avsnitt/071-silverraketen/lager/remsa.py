"""Remsan: refrängens hela himmel i en hög bild, i kod (Sanna 2026-12-02: ingen Flow). Raketen åker uppåt genom den.
Nerifrån: kobolt med moln i kanterna → ett tätt molnband → het rosa med de första stjärnorna → mörkblå-lila rymd med
stjärnor (inte svart). Samma färger och kritdrag som lager/himmel.py (proven i prov/). Månen läggs på i scenen.
  python3 avsnitt/071-silverraketen/lager/remsa.py
Skriver assets/bakgrunder/stjarnhimlen/remsa.jpg, 2800 × 5400. I scenen: remsans (0, 0) = världens (-440, -5400),
så att remsans nederkant är dammens överkant (världens y 0). Mått i världens y står i scener/varld.js (REMSA)."""
import math, random
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter

import sys
VAR = sys.argv[1] if len(sys.argv) > 1 else 'teal'   # Sanna valde teal med träd 2026-12-02 (remsa.jpg); orange finns kvar som remsa-orange.jpg: orange himmel + brun mark, eller mörk teal + träd
ROT = Path(__file__).resolve().parents[3]
UT = ROT / f"assets/bakgrunder/stjarnhimlen/remsa{'' if VAR == 'teal' else '-' + VAR}.jpg"
W, H = 2800, 6472                                                          # 5400 himmel + 1072 under (kullen)
rnd = random.Random(71)

# färgerna nerifrån och upp (y i remsan, 0 = överst): kobolt, under molnbandet, rosa, rymd
TEAL_VAGG = (89, 198, 88)   # Flow-plattans egen gröna vägg (Sanna 2026-12-02: "use original bg from the flow bg")
NYCKEL = [(0, (14, 14, 36)), (1300, (28, 26, 72)), (2200, (36, 40, 112)), (2900, (42, 63, 174)),   # utan het rosa (Sanna 2026-12-02)
          *([(3800, (246, 150, 62)), (6472, (250, 164, 74))] if VAR == 'orange' else
            # utan grönt i himlen (Sanna 2026-12-02, bilddesign 05): ljusblått → kobolt → indigo → rymd; Flow-plattans gröna vägg blir himmel (nedan)
            [(3400, (31, 95, 209)), (3900, (63, 151, 224)), (4300, (108, 196, 238)), (4700, (134, 207, 240)), (6472, (158, 220, 245))])]
MARK, MARKDRAG = ((150, 98, 60), (178, 124, 82)) if VAR == 'orange' else ((50, 108, 64), (76, 138, 86))   # brun mark / mörkgrön mark   # orange himmel vid starten, bytet göms bakom molnbandet (Sanna 2026-12-02)
ys = np.array([k[0] for k in NYCKEL], float); cs = np.array([k[1] for k in NYCKEL], float)
y = np.arange(H, dtype=float)
rad = np.stack([np.interp(y, ys, cs[:, i]) for i in range(3)], 1)          # färg per rad
x = np.linspace(0, 1, W)[None, :, None]
img = rad[:, None, :] * (1 - 0.06 * (x - 0.5) ** 2)                        # lite mörkare i kanterna, som himmel.py
img = np.clip(img + np.random.default_rng(5).normal(0, 7, (H, W, 1)), 0, 255).astype(np.uint8)
bild = Image.fromarray(img).convert('RGBA')
farg = lambda yy: rad[int(min(max(yy, 0), H - 1))]

# sneda kritdrag i en ljusare ton
drag = Image.new('RGBA', (W, H), (0, 0, 0, 0)); d = ImageDraw.Draw(drag)
for _ in range(250):   # ännu färre (Sanna 2026-12-02: "less crayon scratches")                                                      # enklare (Sanna 2026-12-02): färre drag
    x0, y0 = rnd.uniform(-200, W), rnd.uniform(-100, H)
    L, a = rnd.uniform(160, 520), math.radians(rnd.uniform(-34, -26))
    col = tuple(int(min(255, v + (22 if y0 < 1800 else 34))) for v in farg(y0))
    for k in range(int(L / 6)):
        if rnd.random() < 0.18: continue
        px, py, r = x0 + math.cos(a) * k * 6, y0 + math.sin(a) * k * 6, rnd.uniform(3, 7)
        d.ellipse([px - r, py - r, px + r, py + r], fill=col + (rnd.randint(18, 40),))
bild = Image.alpha_composite(bild, drag.filter(ImageFilter.GaussianBlur(1.2)))

# stjärnor: täta i rymden, glesare neråt, inga i kobolt
d = ImageDraw.Draw(bild)
def stjarna4(px, py, s, f):
    d.polygon([(px, py - s), (px + s * .22, py - s * .22), (px + s, py), (px + s * .22, py + s * .22),
               (px, py + s), (px - s * .22, py + s * .22), (px - s, py), (px - s * .22, py - s * .22)], fill=f)
for _ in range(420):                                                      # färre stjärnor
    py = rnd.uniform(0, 2900)
    if py > 1800 and rnd.random() < (py - 1800) / 1100: continue           # glesare neråt
    px, r = rnd.uniform(0, W), rnd.choice([2, 2, 3, 3, 4, 5])
    d.ellipse([px - r, py - r, px + r, py + r], fill=(255, 246, 228, rnd.randint(150, 240)))
for _ in range(36):
    py = rnd.uniform(0, 2700)
    if py > 1800 and rnd.random() < 0.6: continue
    stjarna4(rnd.uniform(0, W), py, rnd.uniform(10, 20), (255, 248, 232, 235))

# moln i kod: krämvita kulor med korn (himmel.py)
def moln(cx, cy, bredd):
    lag = Image.new('RGBA', (W, H), (0, 0, 0, 0)); g = ImageDraw.Draw(lag)
    for i in range(5):
        f = i / 4; r = bredd * (0.16 + 0.10 * math.sin(f * math.pi))
        px = cx - bredd / 2 + f * bredd; py = cy - r * 0.55
        g.ellipse([px - r, py - r, px + r, py + r], fill=(250, 243, 224, 255))
    g.rounded_rectangle([cx - bredd / 2 - bredd * .12, cy - bredd * .10, cx + bredd / 2 + bredd * .12, cy + bredd * .07],
                        radius=int(bredd * .09), fill=(250, 243, 224, 255))
    return lag
lager = Image.new('RGBA', (W, H), (0, 0, 0, 0))
MOLN = ([(x0 + rnd.uniform(-60, 60), 3720 + rnd.uniform(-60, 60), rnd.uniform(560, 760)) for x0 in range(-100, W + 200, 330)]   # bandet
        + [(x0 + rnd.uniform(-60, 60), 3560 + rnd.uniform(-50, 50), rnd.uniform(420, 600)) for x0 in range(60, W + 200, 420)])   # bara molnbandet (enklare, Sanna 2026-12-02)
if VAR == 'teal':   # en glesare rad mindre moln lägre ner, så att övergången går genom molnen
    MOLN += [(x0 + rnd.uniform(-80, 80), 4020 + rnd.uniform(-70, 70), rnd.uniform(260, 380)) for x0 in range(120, W + 200, 560)]
if VAR == 'teal': MOLN = []   # inget molnband (Sanna 2026-12-02: "no cloud band"), bara den mjuka övergången grönt → kobolt
for (cx, cy, b) in MOLN:
    lager = Image.alpha_composite(lager, moln(cx, cy, b))
a = np.array(lager); n = np.random.default_rng(7).normal(0, 6, a.shape[:2])
a[..., :3] = np.clip(a[..., :3].astype(float) + n[..., None], 0, 255)
bild = Image.alpha_composite(bild, Image.fromarray(a.astype(np.uint8)).filter(ImageFilter.GaussianBlur(1.5)))

# kullen raketen lyfter från (Sanna 2026-12-02: inte dammen, inte lekplatsen): en stor rund grön kulle i kritkorn,
# toppen vid världens y ca 800 (remsans 6200). Inga saker på den, enkelt.
kx, ky, krx, kry = 1400, 9400, 5200, 3200   # nästan rak mark, bara en svag båge (enklare)
yy, xx = np.mgrid[0:H, 0:W]
kulle = (((xx - kx) / krx) ** 2 + ((yy - ky) / kry) ** 2 <= 1) & (VAR == 'orange')
g = np.array(bild.convert('RGB')).astype(float)
gron = np.array(MARK, float) * (1 - 0.10 * ((yy - 6200) / 400).clip(0, 1))[..., None]
g = np.where(kulle[..., None], gron + np.random.default_rng(9).normal(0, 8, (H, W, 1)), g)
bild = Image.fromarray(g.clip(0, 255).astype(np.uint8)).convert('RGBA')
d = ImageDraw.Draw(bild)
for _ in range(120):                                                   # ljusare kritdrag i gräset
    x0, y0 = rnd.uniform(-200, W), rnd.uniform(6180, H)
    if VAR != 'orange' or not (((x0 - kx) / krx) ** 2 + ((y0 - ky) / kry) ** 2 < 0.97): continue
    L, a = rnd.uniform(80, 220), math.radians(rnd.uniform(-34, -26))
    for k in range(int(L / 6)):
        px, py, r = x0 + math.cos(a) * k * 6, y0 + math.sin(a) * k * 6, rnd.uniform(3, 6)
        d.ellipse([px - r, py - r, px + r, py + r], fill=MARKDRAG + (rnd.randint(40, 80),))
# teal: starten är Tittuts Flow-platta (skogen-gron.png, två trädrader, vitt golv; Sanna 2026-12-02: "use flow bg, like skogstittut"),
# väggen omfärgad till mörk teal (bara pixlar som är lika i plattan och i den tomma plattan, så träden behåller sin färg).
# Golvlinjen (plattans y 1160) läggs på remsans 6232 = världens y 832, där fötterna står. Kullen ovan ritas över.
if VAR == 'teal':
    P = ROT / 'assets/bakgrunder/skogen-gron'
    pl = np.array(Image.open(P / 'skogen-gron.png').convert('RGB')).astype(float); tom = np.array(Image.open(P / 'skogen-gron-tom.png').convert('RGB')).astype(float)
    vagg = (np.abs(pl - tom).sum(2) < 18) & (np.arange(pl.shape[0])[:, None] < 1150)
    med = np.array([89, 198, 88], float); TEAL = np.array(TEAL_VAGG, float)
    sk = W / pl.shape[1]; ph = round(pl.shape[0] * sk); topp = 6232 - round(1160 * sk)
    # väggen blir himlen (bilddesign 05): himmelns färg på samma rad i remsan + väggens egna kritdrag (skillnaden mot väggens medelfärg);
    # träden och golvet behåller sina färger
    vy = np.clip(topp + np.arange(pl.shape[0]) / sk, 0, H - 1).astype(int)
    himmel = rad[vy][:, None, :]
    pl = np.where(vagg[..., None], himmel + (pl - med) * 0.8, pl)
    plb = np.array(Image.fromarray(pl.clip(0, 255).astype(np.uint8)).resize((W, ph), Image.LANCZOS)).astype(float)
    g = np.array(bild.convert('RGB')).astype(float); n = min(ph, H - topp)
    blend = np.clip(np.arange(n) / 200, 0, 1)[:, None, None]   # mjuk skarv mot himlen ovanför
    g[topp:topp + n] = g[topp:topp + n] * (1 - blend) + plb[:n] * blend
    bild = Image.fromarray(g.clip(0, 255).astype(np.uint8))
bild.convert('RGB').save(UT, quality=90)
print(UT, W, H)
