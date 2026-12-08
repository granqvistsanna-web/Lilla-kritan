#!/usr/bin/env python3
"""Kattens och kattungarnas riggar för three.js-boken, i åsnans format (<namn>-rigg.json, 1024-rutor i cut/, kodben.json).

Ur den godkända Flow-katten i 076/grind2/djur-kod/katt.html (vy 6 katten, vy 7 kattungarna, Sanna 2026-12-08). Delarna
(katt-flow/*.png) läggs med samma mått som i sidan, speglade så att huvudet sitter till vänster som de andra djuren i boken:
riggen = ((395 − x) × 2,6, (y + 65) × 2,6) i scenens 400×340-ruta.

  python3 bygg-rigg.py <ut-mapp> <namn> <variant>     variant: katt | orange | gra | svartvit
  sedan: python3 verktyg/kodben.py <ut-mapp> <namn>   (benen; dess eget provark stoppar, det gör prov.py)
         python3 assets/rekvisita/katt-fyra/prov.py <ut-mapp> <namn>

Kroppen, huvudet (öronen fast, de riggas inte: lösa öron bakom huvudet fick ett vitt band av huvudets kant) och svansen.
Nosen och morrhåren bakas in i huvudet (boken ritar bara ögon, mun och kinder). Den vita kanten (tunn_kant, 10 px) räknas på
den orange bilden; kattungarnas päls (grå, svartvit) färgas sedan bara inne i delen, så att kanten förblir vit och
tunn_kant inte gör den svartvitas vita nosfläck mörk.
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage

ROT = Path(__file__).resolve().parents[3]
sys.path.insert(0, str(ROT / 'verktyg'))
from tunn_kant import ny_alfa, fyllning
FLOW = ROT / 'avsnitt/076-leoparden-halsar-pa-djuren-i-boken/grind2/djur-kod/katt-flow'
UT, NAMN, VAR = Path(sys.argv[1]), sys.argv[2], sys.argv[3]
(UT / 'cut').mkdir(parents=True, exist_ok=True)

K, X0, OY = 2.6, 395, -65
RIG = np.array([[-K, 0, X0 * K], [0, K, -OY * K], [0, 0, 1]])
T = lambda x, y: np.array([[1, 0, x], [0, 1, y], [0, 0, 1]], float)
S = lambda sx, sy=None: np.diag([sx, sx if sy is None else sy, 1.0])
def R(g):
    c, s = np.cos(np.radians(g)), np.sin(np.radians(g)); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1]])
pt = lambda M, x, y: [round(v) for v in (M @ [x, y, 1])[:2]]

# mått ur katt.html: FLOW_KATT (vy 6) och FK_MATT (vy 7)
KATT = dict(kropp=(100, 122, 210, 130.8), svans=(122, 196, 38, 0.3), hals=(300, 146), sk=0.92, ogon=1.0,
            ben={'ben-1': (136, 220, 24, 66, .88), 'ben-3': (258, 220, 24, 66, .88), 'ben-2': (156, 224, 26, 64, 1), 'ben-4': (280, 224, 26, 64, 1)})
UNGE = dict(kropp=(120, 146, 160, 118), svans=(138, 180, 34, 0.24), hals=(280, 146), sk=1.14, ogon=1.18,
            ben={'ben-1': (150, 248, 22, 42, .88), 'ben-3': (248, 248, 22, 42, .88), 'ben-2': (168, 252, 24, 40, 1), 'ben-4': (266, 252, 24, 40, 1)})
PALS = {'katt': ('#EAA667', '#F7E8CB', '#5b4033', None), 'orange': ('#EAA667', '#F7E8CB', '#5b4033', None),
        'gra': ('#A1A5B0', '#EEEBE6', '#4d4f55', None), 'svartvit': ('#2D2823', '#F6F2EA', '#f6f1e8', '#EDE3CF')}
MATRIS = {'gra': [[.27, .53, .1, -.02], [.28, .55, .1, -.01], [.29, .56, .12, .01]],      # samma som fGra/fSvart i katt.html
          'svartvit': [[0, 0, 2.05, -.65], [0, 0, 2.05, -.67], [0, 0, 2.05, -.69]]}
M = KATT if VAR == 'katt' else UNGE
fur, kram, morr, ring = PALS[VAR]
hexf = lambda h: tuple(int(h[i:i + 2], 16) for i in (1, 3, 5))

def lagg(duk, fil, A):
    im = Image.open(FLOW / fil).convert('RGBA'); Ai = np.linalg.inv(A)
    d = im.transform((1024, 1024), Image.AFFINE, tuple(Ai[:2].ravel()), resample=Image.BICUBIC)
    duk.alpha_composite(d)

def kant_och_farg(duk, extra=None):
    rgba = np.asarray(duk).copy()
    f = fyllning(rgba)
    rgb, alfa = ny_alfa(rgba, 10)
    if VAR in MATRIS:
        w = ndimage.gaussian_filter(f.astype(float), 0.8)[..., None]
        x = rgb.astype(float) / 255; m = np.array(MATRIS[VAR])
        ny = np.clip(x @ m[:, :3].T + m[:, 3], 0, 1) * 255
        rgb = (rgb * (1 - w) + ny * w).clip(0, 255).astype(np.uint8)
    ut = Image.fromarray(np.dstack([rgb, (alfa * 255).astype(np.uint8)]))
    if extra: ut.alpha_composite(extra)
    return ut

# kroppen
kx, ky, kw, kh = M['kropp']; b = Image.new('RGBA', (1024, 1024))
W, H = Image.open(FLOW / 'kropp.png').size
lagg(b, 'kropp.png', RIG @ T(kx, ky) @ S(kw / W, kh / H))
kant_och_farg(b).save(UT / 'cut' / f'{NAMN}-body.png', optimize=True)

# svansen
sx, sy, sr, ss = M['svans']; s = Image.new('RGBA', (1024, 1024))
lagg(s, 'svans.png', RIG @ T(sx, sy) @ R(sr) @ S(-ss, ss) @ T(-45, -222))
kant_och_farg(s).save(UT / 'cut' / f'{NAMN}-svans.png', optimize=True)

# huvudet med öronen (huvudFlow: O = [46, 33, -52, 4, 84])
HV = RIG @ T(*M['hals']) @ S(M['sk'])
h = Image.new('RGBA', (1024, 1024)); k = 0.46
for fil, sg, cx in (('ora1.png', -1, 41), ('ora2.png', 1, 58)):
    w0, h0 = Image.open(FLOW / fil).size
    lagg(h, fil, HV @ T(sg * 33, -52) @ R(sg * 4) @ T(-sg * 33, 52) @ T(sg * 33 - cx * k, -52 - 84 * k) @ S(46 / w0, 197 * k / h0))
w0, h0 = Image.open(FLOW / 'huvud.png').size
lagg(h, 'huvud.png', HV @ T(-75, -66) @ S(150 / w0, 119.1 / h0))
# nos, morrhår (och ljus ring runt ögonen på svart päls) i 4× och ner
Q = 4; ex = Image.new('RGBA', (1024 * Q,) * 2); g = ImageDraw.Draw(ex)
L = lambda x, y: [v * Q for v in (HV @ [x, y, 1])[:2]]
skala = M['sk'] * K * Q; E = (31, -12, 10.5 * M['ogon'], 12.5 * M['ogon'])
if ring:
    for sgn in (-1, 1):
        (cx_, cy_), rx, ry = L(sgn * E[0], E[1]), (E[2] + 3) * skala, (E[3] + 3) * skala
        g.ellipse([cx_ - rx, cy_ - ry, cx_ + rx, cy_ + ry], fill=hexf(ring) + (255,))
mr = hexf(morr) + (round(255 * .42),); ny_ = 12
lager = Image.new('RGBA', ex.size); gm = ImageDraw.Draw(lager)
for sgn in (-1, 1):
    for a, bb in ((-4, -7), (0, 0), (4, 7)):
        p0, p1, p2 = np.array([sgn * 24, ny_ + 3 + a * .4]), np.array([sgn * 42, ny_ + 3 + a + bb * .2]), np.array([sgn * 60, ny_ + 3 + a * 1.6])
        kurva = [L(*((1 - u) ** 2 * p0 + 2 * (1 - u) * u * p1 + u ** 2 * p2)) for u in np.linspace(0, 1, 24)]
        gm.line([tuple(q) for q in kurva], fill=mr[:3] + (255,), width=round(1.3 * skala), joint='curve')
lager.putalpha(lager.getchannel('A').point(lambda v: v * mr[3] // 255))
ex.alpha_composite(lager)
nos = [tuple(L(x, y)) for x, y in ((-6, 5), (6, 5), (0, 12))]
g = ImageDraw.Draw(ex); g.polygon(nos, fill=hexf('#E57F8C') + (255,)); g.line(nos + [nos[0]], fill=hexf('#E57F8C') + (255,), width=round(3 * skala), joint='curve')
for q in nos: r_ = 1.5 * skala; g.ellipse([q[0] - r_, q[1] - r_, q[0] + r_, q[1] + r_], fill=hexf('#E57F8C') + (255,))
ex = ex.resize((1024, 1024), Image.LANCZOS)
kant_och_farg(h, ex).save(UT / 'cut' / f'{NAMN}-huvud.png', optimize=True)

# riggen: ögon, mun och kinder i kod (boken), vridpunkter
A = lambda x, y: pt(HV, x, y)
R_ = {'storlek': 1024, 'kropp': f'cut/{NAMN}-body.png', 'lager': [],
      'delar': {'huvud': {'fil': f'cut/{NAMN}-huvud.png', 'vridpunkt': A(0, 45)},
                'svans': {'fil': f'cut/{NAMN}-svans.png', 'vridpunkt': pt(RIG, sx, sy)}},
      'oga': [A(-E[0], E[1]) + [round(E[2] * M['sk'] * K)], A(E[0], E[1]) + [round(E[2] * M['sk'] * K)]],
      'mun': A(0, 19) + [round(22 * M['sk'] * K)],
      'kinder': [A(-50, 16) + [round(12 * M['sk'] * K)], A(50, 16) + [round(12 * M['sk'] * K)]], 'kind_farg': '#EFA3A8'}
json.dump(R_, open(UT / f'{NAMN}-rigg.json', 'w'), indent=2, ensure_ascii=False)
KB = {'farg': fur, 'klov': kram, 'kant': 10,
      'ben': {n: {'fot': pt(RIG, x, y + l), 'topp': pt(RIG, x, y - 24)[1], 'bredd': round(w * K), 'mork': m} for n, (x, y, w, l, m) in M['ben'].items()}}
json.dump(KB, open(UT / 'kodben.json', 'w'), indent=2)
print(NAMN, R_['delar'], R_['oga'], R_['mun'])
