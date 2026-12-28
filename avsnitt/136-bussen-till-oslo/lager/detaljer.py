#!/usr/bin/env python3
"""Kritans detaljstreck i fikapausens saker (136), i bildens px -> produktion/kritans-resa/stopp/oslo-detaljer.json: python3 lager/detaljer.py. Körs efter klipp.py fika."""
import json, subprocess, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; R = H.parents[2]
def mjuk(P):
    """punkter (px) -> en mjuk kurva genom dem"""
    P = [P[0], *P, P[-1]]; s = f'M {P[1][0]:.0f} {P[1][1]:.0f}'
    for a, b, c, d in zip(P, P[1:], P[2:], P[3:]): s += ' C ' + ' '.join(f'{v:.1f}' for v in (b[0] + (c[0] - a[0]) / 6, b[1] + (c[1] - a[1]) / 6, c[0] - (d[0] - b[0]) / 6, c[1] - (d[1] - b[1]) / 6, *c))
    return s
def runt(namn, mask):
    """konturen runt en färg i bilden, som ett streck"""
    a = np.zeros((*mask.shape, 4), 'uint8'); a[..., 3] = nd.binary_fill_holes(nd.binary_opening(mask, iterations=3)) * 255
    with tempfile.TemporaryDirectory() as t: Image.fromarray(a).save(f'{t}/a.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/a.png', f'{t}/a.json', '--rund', '6'], check=True, stdout=subprocess.DEVNULL); return json.loads(Path(f'{t}/a.json').read_text())
a = np.asarray(Image.open(H / 'vafflan-fika.png').convert('RGBA')).astype(int); r, g, b, q = (a[..., i] for i in range(4)); h, w = r.shape
vaffla = runt('v', (r > b + 15) & (q > 100)); sylt = runt('s', (r > g + 85) & (g < 90) & (q > 100))
f = lambda k, dx, dy: lambda *P: mjuk([((x - dx) / k, (y - dy) / k) for x, y in P])          # punkterna är avlästa i en förminskad bild. Granen krymps till 860 px i klipp-oslo.py
V, G, B = f(480 / h, 10, 10), f(480 / 860, 910, 10), f(480 / Image.open(H / 'fagelbordet-fika.png').height, 10, 510)
ut = {'vafflan': [vaffla, sylt, V((253, 193), (253, 98)), V((306, 226), (360, 208), (412, 188)), V((286, 294), (316, 340), (345, 382)), V((224, 294), (196, 338), (168, 378)), V((200, 226), (150, 210), (98, 200))],
      'granen': [G((1045, 108), (1065, 103), (1085, 100), (1110, 112), (1135, 114), (1158, 122)), G((1016, 152), (1045, 154), (1068, 162), (1097, 150), (1125, 158), (1150, 150), (1180, 150)), G((984, 238), (1012, 240), (1035, 250), (1062, 262), (1098, 246), (1130, 252), (1165, 242), (1211, 236)),
                 G((957, 334), (1010, 334), (1045, 350), (1072, 340), (1105, 350), (1140, 340), (1175, 346), (1236, 342)), G((992, 228), (1002, 206), (1025, 196), (1050, 204), (1076, 206), (1080, 222), (1058, 230), (1030, 224), (994, 232)), G((1234, 340), (1205, 344), (1180, 334), (1150, 342), (1127, 332), (1140, 320), (1172, 318), (1198, 300)),
                 G((924, 408), (955, 388), (985, 402), (1030, 404), (1054, 418)), G((1070, 434), (1086, 424), (1104, 417), (1130, 434))],
      'fagelbordet': [B((36, 690), (92, 664), (152, 622), (230, 592), (270, 576), (312, 596), (382, 632), (442, 662), (508, 690)), B((102, 687), (270, 688), (440, 687)), B((104, 690), (104, 822)), B((77, 706), (77, 822)), B((440, 690), (440, 822)), B((467, 704), (467, 822)), B((50, 826), (270, 827), (494, 825)), B((136, 812), (172, 794), (215, 780), (265, 770), (310, 778), (362, 792), (412, 810))]}
def strackor(v): return v if isinstance(v, str) else v.get('d') or v.get('kontur')
ut = {k: [strackor(s) for s in v] for k, v in ut.items()}; assert all(isinstance(s, str) for v in ut.values() for s in v), ut
(R / 'produktion/kritans-resa/stopp/oslo-detaljer.json').write_text(json.dumps(ut) + '\n'); print({k: len(v) for k, v in ut.items()})
