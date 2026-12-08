# Åsnans rigg i lammets format: delarna ur vy 4 (scen 400×340) till riggens 1024-ruta, rig = (scen - (70,-10)) * 3
import json, sys
from pathlib import Path
from PIL import Image
A = Path(sys.argv[1]); DEL = Path(sys.argv[2]); K = 3; OX, OY = 70, -10
P = lambda x, y: [round((x - OX) * K), round((y - OY) * K)]
def lagg(fil, x, y, w, h, ut):
    c = Image.new('RGBA', (1024, 1024), (0, 0, 0, 0)); im = Image.open(DEL / fil).convert('RGBA')
    (x0, y0) = P(x, y); c.alpha_composite(im.resize((round(w * K), round(h * K)), Image.LANCZOS), (x0, y0)); c.save(A / 'cut' / ut)
hals, srot = (156, 196), (338, 140)
lagg('kropp.png', 128, 62, 214, 189, 'asna-body.png')
lagg('huvud.png', hals[0] - 69, hals[1] - 180, 138, 197, 'asna-huvud.png')
lagg('svans.png', srot[0] - 10, srot[1] - 4, 46, 96, 'asna-svans.png')
ansikte = lambda x, y: P(hals[0] + x, hals[1] + y)
R = {'storlek': 1024, 'kropp': 'cut/asna-body.png', 'lager': [],
     'delar': {'huvud': {'fil': 'cut/asna-huvud.png', 'vridpunkt': P(*hals)},
               'svans': {'fil': 'cut/asna-svans.png', 'vridpunkt': P(*srot)}},
     'oga': [ansikte(-21, -68) + [24], ansikte(21, -68) + [24]], 'mun': ansikte(0, 1) + [66],
     'kinder': [ansikte(-38, -50) + [30], ansikte(38, -50) + [30]], 'kind_farg': '#EFA3A8'}
json.dump(R, open(A / 'asna-rigg.json', 'w'), indent=2, ensure_ascii=False)
# benen i kod (kodben.py), samma platser som vy 4: höft (x,y), längd l, bredd w; fot = hovens nederkant
ben = {'ben-1': (300, 246, 24, 48, .88), 'ben-3': (204, 246, 24, 48, .88), 'ben-2': (282, 250, 26, 46, 1), 'ben-4': (180, 250, 26, 46, 1)}
KB = {'farg': '#BFB1A1', 'klov': '#56504C', 'kant': 10,
      'ben': {n: {'fot': P(x, y + l + 2), 'topp': P(x, y - 24)[1], 'bredd': w * K, 'mork': m} for n, (x, y, w, l, m) in ben.items()}}
json.dump(KB, open(A / 'kodben.json', 'w'), indent=2)
print(json.dumps(R['delar']), R['oga'], R['mun'])
