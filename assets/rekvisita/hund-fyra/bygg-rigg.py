# Hundens rigg i åsnans format: delarna ur hund.html vy 5 (scen 400×340, Flow-hunden i hund-flow3/) till riggens 1024-ruta,
# rig = (scen - (OX, OY)) * K. Tre steg, med tunn_kant.py och kodben.py emellan (se rekvisita/hund-fyra.md):
#   bygg-rigg.py <mapp> <delar>            kropp, huvud, svans, hund-rigg.json, kodben.json
#   bygg-rigg.py <mapp> <delar> --oron     öronen på huvudet, framför det, med egen vit kant och papperskugga (efter tunn_kant)
#   bygg-rigg.py <mapp> <delar> --tassar   runda gräddvita tassar på kodbenen (efter kodben.py)
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

A = Path(sys.argv[1]); DEL = Path(sys.argv[2]); K = 2.9; OX, OY = 48, -25
P = lambda x, y: [round((x - OX) * K), round((y - OY) * K)]
HALS, SK = (150, 150), 0.95                        # huvudets mitt och skala i vy 5
H = lambda x, y: (HALS[0] + SK * x, HALS[1] + SK * y)   # huvudets egna mått → scen
FUR, FAR, CREAM, LINJE = '#DA9659', '#C6844C', '#F2DDB6', (176, 122, 74)

def bit(fil, x, y, w, h):
    c = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0)); im = Image.open(DEL / fil).convert('RGBA')
    x0, y0 = P(x, y); c.alpha_composite(im.resize((round(w * K), round(h * K)), Image.LANCZOS), (x0, y0)); return c
def hbit(fil, r):   # en del i huvudets mått [x, y, w, h]
    x, y = H(r[0], r[1]); return bit(fil, x, y, r[2] * SK, r[3] * SK)
ORA1, ORA2 = [-94, -50, 47.9, 110.5], [46, -50, 47.5, 110.5]

if '--oron' in sys.argv:
    hv = Image.open(A / 'cut/hund-huvud.png').convert('RGBA'); hm = np.asarray(hv)[..., 3] > 128
    for r, f in ((ORA1, 'ora1.png'), (ORA2, 'ora2.png')):
        o = hbit(f, r); om = np.asarray(o)[..., 3] > 128
        # papperskugga under örat, bara på huvudet (som #papper i hund.html)
        sk = ndimage.gaussian_filter(np.roll(om, (9, 4), (0, 1)).astype(float), 7) * 0.26 * hm
        sk_im = Image.fromarray(np.dstack([np.full(hm.shape + (3,), (74, 48, 22)), (sk * 255)]).astype(np.uint8))
        hv.alpha_composite(sk_im)
        # vit kant runt örat, 10 px som resten (tunn_kant 10), mjuk
        d = ndimage.distance_transform_edt(~om); kant = np.clip(10.5 - d, 0, 1)
        hv.alpha_composite(Image.fromarray(np.dstack([np.full(om.shape + (3,), 255), kant * 255]).astype(np.uint8)))
        hv.alpha_composite(o)
    hv.save(A / 'cut/hund-huvud.png'); print('öronen på huvudet'); sys.exit()

if '--tassar' in sys.argv:
    KB = json.load(open(A / 'kodben.json')); rng = np.random.default_rng(3); SS = 3
    for n, v in KB['ben'].items():
        f = A / f'cut/hund-{n}.png'; im = np.asarray(Image.open(f).convert('RGBA')).astype(float)
        (fx, fy), b, mork = v['fot'], v['bredd'], v.get('mork', 1)
        L = Image.new('L', (1024 * SS,) * 2); ImageDraw.Draw(L).ellipse([(fx - b * .66) * SS, (fy - b * .8) * SS, (fx + b * .66) * SS, fy * SS], fill=255)
        m = np.asarray(L).reshape(1024, SS, 1024, SS).mean((1, 3)) / 255
        tass = np.array([int(CREAM[i:i + 2], 16) for i in (1, 3, 5)], float) * (0.97 if mork < 1 else 1)
        korn = ndimage.gaussian_filter(rng.normal(0, 1, m.shape), 0.7) * 4 + ndimage.gaussian_filter(rng.normal(0, 1, m.shape), [1, 6]) * 8
        rgb = np.clip(tass[None, None] + korn[..., None], 0, 255)
        kant = (m > .5) & ~ndimage.binary_erosion(m > .5, iterations=4)
        rgb = rgb * (1 - 0.35 * ndimage.gaussian_filter(kant.astype(float), 1.2)[..., None] * (1 - np.array(LINJE) / 255 * .6))
        ut = im.copy(); ut[..., :3] = im[..., :3] * (1 - m[..., None]) + rgb * m[..., None]
        benet = (im[..., :3].min(2) < 236) & (im[..., 3] > 128)
        fyll = benet | (m > .5)                                              # benet + tassen
        d = ndimage.distance_transform_edt(~fyll); al = np.clip(KB['kant'] + 0.5 - d, 0, 1)   # ny vit kant runt båda, 'kant' px
        ut[~fyll & ~(m > 0), :3] = 255
        ut[..., 3] = np.where(fyll, 255, al * 255)
        Image.fromarray(ut.astype(np.uint8)).save(f, optimize=True)
    print('tassar'); sys.exit()

# steg 1: kropp, huvud (utan öron), svans
(A / 'cut').mkdir(exist_ok=True)
bit('kropp.png', 142, 107, 196, 170.2).save(A / 'cut/hund-body.png')
hbit('huvud.png', [-72, -64.6, 144.1, 133.8]).save(A / 'cut/hund-huvud.png')
bit('svans.png', 268, 92, 113.2, 87.8).save(A / 'cut/hund-svans.png')
ansikte = lambda x, y: P(*H(x, y))
R = {'storlek': 1024, 'kropp': 'cut/hund-body.png', 'lager': [],
     'delar': {'huvud': {'fil': 'cut/hund-huvud.png', 'vridpunkt': P(166, 198)},     # vid halsen, där huvudet möter kroppen
               'svans': {'fil': 'cut/hund-svans.png', 'vridpunkt': P(326, 158)}},
     'oga': [ansikte(-25, -6) + [23], ansikte(25, -6) + [23]], 'mun': ansikte(0, 40) + [62],
     'kinder': [ansikte(-37, 20) + [27], ansikte(37, 20) + [27]], 'kind_farg': '#EFA3A8'}
json.dump(R, open(A / 'hund-rigg.json', 'w'), indent=2, ensure_ascii=False)
# benen i kod (kodben.py), samma platser som vy 5: höft (x, y), bredd w, längd l; fot = tassens nederkant
ben = {'ben-1': (306, 238, 26, 50, .88), 'ben-3': (192, 238, 26, 50, .88), 'ben-2': (272, 240, 28, 52, 1), 'ben-4': (222, 240, 28, 52, 1)}
KB = {'farg': FUR, 'klov': FUR, 'kant': 10,     # klöven i benets färg: tassen läggs på med --tassar
      'ben': {n: {'fot': P(x, y + l + w * .1), 'topp': P(x, y - 24)[1], 'bredd': round(w * K), 'mork': m} for n, (x, y, w, l, m) in ben.items()}}
json.dump(KB, open(A / 'kodben.json', 'w'), indent=2)
print(json.dumps(R['delar']), R['oga'], R['mun'])
