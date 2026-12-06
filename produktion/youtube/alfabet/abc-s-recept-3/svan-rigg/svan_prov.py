# Provfilm av svanens rigg: tittar in med halsen, vaggar in, stannar, solar. 960x540, 30 fps.
import json, math, os
from PIL import Image, ImageDraw
os.chdir('/Users/sannagranqvist/Documents/Lilla-kritan/assets/rekvisita/svan')
R = json.load(open('svan-rigg.json'))
P = {k: Image.open(v['fil']).convert('RGBA') for k, v in R['delar'].items()}
B = Image.open(R['kropp']).convert('RGBA')
UT = '/tmp/svanprov'   # mappen för bildrutorna, skapa den först
W, H, FPS, T = 960, 540, 30, 9.0
SK = 0.36                       # svanen ca 320 px hög i en 960-bild (430 px i 1920-plattan ≈ 215; här större för att se lederna)
GOLV = 470
def bak():
    im = Image.new('RGBA', (W, H), '#EADBC4'); d = ImageDraw.Draw(im)
    d.rectangle((0, GOLV - 10, W, H), fill='#D9C09A'); return im
BG = bak()
inUt = lambda x: 0.5 - 0.5 * math.cos(math.pi * min(1, max(0, x)))
def svan(v, lyft=0.0, vrid=0.0, fot=(512, 940)):
    c = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0))
    def lag(k):
        px, py = R['delar'][k]['vridpunkt']
        c.alpha_composite(P[k].rotate(-v.get(k, 0), resample=Image.BICUBIC, center=(px, py)))
    for k in ('ben-b', 'ben-a', 'hals'): lag(k)
    c.alpha_composite(B); lag('vinge')
    c = c.rotate(-vrid, resample=Image.BICUBIC, center=fot)
    return c.resize((int(1024 * SK), int(1024 * SK)), Image.LANCZOS), lyft
for i in range(int(T * FPS)):
    t = i / FPS
    # 0–2,2 s: halsen tittar in vid högra kanten två gånger; 2,6–6,2 s vaggar in; 6,2– står; 7– solar
    if t < 2.2:
        titt = 0.5 - 0.5 * math.cos(2 * math.pi * t / 1.1)            # in, ut, in, ut
        x = W + 190 - 95 * titt                                          # bara halsen och huvudet syns
        ga = 0.0
    elif t < 6.2:
        u = inUt((t - 2.6) / 3.6); x = W + 190 - (W + 190 - 560) * u
        ga = math.sin((t - 2.6) * 2 * math.pi / 0.62) * min(1, (t - 2.6) / 0.3, (6.2 - t) / 0.3) if t > 2.6 else 0
    else:
        x, ga = 560, 0.0
    sol = inUt((t - 7.0) / 0.8)
    vaggning = 4 * ga                                                    # tyngden över på foten som står
    v = {'ben-a': 10 * ga, 'ben-b': -10 * ga,
         'hals': -0.6 * 4 * math.sin((t - 2.75) * 2 * math.pi / 0.62) * abs(ga) + 3 * math.sin(t * 2 * math.pi / 2.6) * (1 - abs(ga)) * (1 - sol) + 5 * sol,
         'vinge': -12 * sol}
    fot = (469, 905) if ga > 0 else (543, 905)
    im, _ = svan(v, vrid=vaggning, fot=fot)
    lyft = 5 * abs(ga)
    f = BG.copy()
    # markskugga
    sk = Image.new('RGBA', (W, H), (0, 0, 0, 0)); ImageDraw.Draw(sk).ellipse((x - 90, GOLV - 12, x + 90, GOLV + 12), fill=(120, 90, 60, 60))
    f.alpha_composite(sk)
    f.alpha_composite(im, (int(x - im.width / 2), int(GOLV - 940 * SK - lyft)))
    f.convert('RGB').save(f'{UT}/f{i:04d}.png')
