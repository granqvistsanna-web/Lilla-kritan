# Hästens rigg i lammets format: delarna ur hast-lammet.html (scen 400×340, marken y 296) till riggens 1024-ruta, rig = (scen - (70,-10)) * 3
# Huvudet är 0,87 av bilden (Sanna: "smaller head"), svansen 1,3 och vriden −10° runt roten (Sanna: "svansen kan vara större"),
# med en rot i kod bakom kroppen så att ingen stump syns när den svänger. Båda bakas in i cut-bilderna.
import json, math, sys
from pathlib import Path
from PIL import Image, ImageDraw
A = Path(sys.argv[1]); DEL = Path(sys.argv[2]); K = 3; OX, OY = 70, -10
P = lambda x, y: [round((x - OX) * K), round((y - OY) * K)]
def lagg(fil, x, y, w, h, ut):
    c = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0)); im = Image.open(DEL / fil).convert('RGBA')
    (x0, y0) = P(x, y); c.alpha_composite(im.resize((round(w * K), round(h * K)), Image.LANCZOS), (x0, y0)); c.save(A / 'cut' / ut)
hals, HS = (176, 144), .87          # halsfästet och huvudets skala (HALS, HS i hast-lammet.html)
srot, SV, SS = (306, 128), -10, 1.3  # svansens rot, vinkel och skala (SVANS, SVANS_V, scale i hast-lammet.html)
lagg('kropp.png', 134, 60, 210, 177, 'hast-body.png')
lagg('huvud.png', hals[0] - 66 * HS, hals[1] - 150 * HS, 132 * HS, 176 * HS, 'hast-huvud.png')
# svansen: ritas lokalt (rot + bild), sedan skala, vridning och flytt som i sidan: scen = rot + Rot(SV)·(SS·lokal)
F, LX, LY = 8, -40, -20                       # lokal duk: 8 px per enhet, från (-40,-20)
lok = Image.new('RGBA', (120 * F, 100 * F), (0, 0, 0, 0)); g = ImageDraw.Draw(lok)
g.rounded_rectangle([(-30 - LX) * F, (-6 - LY) * F, (8 - LX) * F, (7 - LY) * F], radius=6 * F, fill='#C8894F')
sv = Image.open(DEL / 'svans.png').convert('RGBA').resize((68 * F, 73 * F), Image.LANCZOS); lok.alpha_composite(sv, ((-7 - LX) * F, (-7 - LY) * F))
a = math.radians(-SV); c, s = math.cos(a), math.sin(a)   # inversen: lokal = Rot(-SV)·(scen - rot)/SS
# riggpixel (u,v) → scen (u/K+OX, v/K+OY) → lokal → lokal duk
ax, bx = c / SS / K, -s / SS / K; ay, by = s / SS / K, c / SS / K
dx, dy = OX - srot[0], OY - srot[1]
cx0 = (c * dx - s * dy) / SS; cy0 = (s * dx + c * dy) / SS
koef = (ax * F, bx * F, (cx0 - LX) * F, ay * F, by * F, (cy0 - LY) * F)
lok.transform((1024, 1024), Image.AFFINE, koef, resample=Image.BICUBIC).save(A / 'cut' / 'hast-svans.png')
ansikte = lambda x, y: P(hals[0] + x * HS, hals[1] + y * HS)
R = {'storlek': 1024, 'kropp': 'cut/hast-body.png', 'lager': [],
     'delar': {'huvud': {'fil': 'cut/hast-huvud.png', 'vridpunkt': P(*hals)},
               'svans': {'fil': 'cut/hast-svans.png', 'vridpunkt': P(*srot)}},
     'oga': [ansikte(-22, -60) + [round(24 * HS)], ansikte(22, -60) + [round(24 * HS)]], 'mun': ansikte(0, 7) + [round(66 * HS)],
     'kinder': [ansikte(-37, -44) + [round(30 * HS)], ansikte(37, -44) + [round(30 * HS)]], 'kind_farg': '#EFA3A8'}
json.dump(R, open(A / 'hast-rigg.json', 'w'), indent=2, ensure_ascii=False)
# benen i kod (kodben.py), samma platser som hast-lammet.html: höft (x,y), längd l, bredd w; fot = hovens nederkant; toppen 30 över höften
ben = {'ben-1': (316, 222, 22, 72, .88), 'ben-3': (212, 222, 22, 72, .88), 'ben-2': (296, 226, 24, 70, 1), 'ben-4': (190, 226, 24, 70, 1)}
KB = {'farg': '#C47E4B', 'klov': '#5A3F31', 'kant': 10,
      'ben': {n: {'fot': P(x, y + l + 2), 'topp': P(x, y - 30)[1], 'bredd': w * K, 'mork': m} for n, (x, y, w, l, m) in ben.items()}}
json.dump(KB, open(A / 'kodben.json', 'w'), indent=2)
print(json.dumps(R['delar']), R['oga'], R['mun'])
