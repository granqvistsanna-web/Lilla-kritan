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
V = lambda *P: mjuk([((x - 10) * h / 480, (y - 10) * h / 480) for x, y in P]); M = lambda *P: mjuk(P)          # punkterna är avlästa i bilden (tröjan 966 × 836, skidorna 714 × 840)
def stjarna(x, y, r=68):
    """åttauddig stjärna, som i tröjans mönster"""
    v = np.radians(np.arange(17) * 22.5); q = np.where(np.arange(17) % 2, r, r * .5); return 'M' + ' L'.join(f'{x + a * np.cos(b):.0f} {y + a * np.sin(b):.0f}' for a, b in zip(q, v))
def stav(sp):
    m = lambda *P: M(*[(714 - x if sp else x, y) for x, y in P]); return [m((262, 352), (200, 308), (138, 262), (90, 215), (52, 183), (32, 194), (32, 216), (80, 248), (124, 274), (200, 334), (284, 398)), m((34, 220), (20, 265), (26, 306), (40, 317), (55, 300), (50, 260), (40, 224)), m((268, 512), (170, 580), (70, 652), (22, 706), (82, 672), (170, 608), (250, 550)), m((62, 652), (36, 640), (38, 628), (66, 640), (98, 678), (104, 702), (80, 694), (52, 668))]
ut = {'vafflan': [vaffla, sylt, V((253, 193), (253, 98)), V((306, 226), (360, 208), (412, 188)), V((286, 294), (316, 340), (345, 382)), V((224, 294), (196, 338), (168, 378)), V((200, 226), (150, 210), (98, 200))],
      # kragen, mönstrets över- och underkant, tre stjärnor, ärmarnas sömmar, ärmränderna, muddarna och resåren
      'trojan': [M((338, 58), (362, 100), (420, 138), (484, 149), (550, 136), (604, 98), (626, 56)), M((392, 32), (420, 68), (482, 85), (545, 68), (572, 32)), M((177, 173), (228, 193), (350, 191), (484, 191), (620, 191), (738, 193), (792, 173)),
                 stjarna(321, 313), stjarna(482, 313), stjarna(643, 313), M((106, 352), (170, 382), (234, 400)), M((236, 432), (350, 435), (484, 438), (620, 434), (728, 429)), M((730, 400), (795, 380), (858, 352)),
                 M((221, 120), (232, 180), (240, 280), (238, 400), (230, 505)), M((745, 120), (733, 180), (724, 280), (728, 400), (738, 505)), M((46, 552), (115, 582), (191, 600)), M((38, 596), (105, 625), (181, 641)), M((922, 550), (850, 580), (773, 600)), M((930, 593), (860, 625), (785, 641)),
                 M((28, 705), (75, 726), (126, 735)), M((938, 703), (890, 726), (838, 735)), M((248, 730), (350, 747), (482, 753), (610, 747), (718, 728))],
      # den främre skidans kanter och rand, den bakre skidans rand, bindningarna
      # den främre skidans kanter, ränderna, bindningarna, och stavarna: handtag, rem, käpp, trissa (höger är vänster speglad i x = 357)
      'skidorna': [M((330, 285), (362, 340), (402, 420)), M((272, 375), (308, 455), (345, 522)), M((184, 40), (182, 110), (215, 200), (275, 310), (340, 425)), M((213, 40), (222, 110), (262, 200), (322, 305), (372, 412)), M((408, 552), (460, 660), (542, 814)), M((436, 545), (500, 660), (570, 790)),
                   M((500, 40), (492, 110), (450, 205), (372, 355)), M((530, 40), (532, 110), (486, 215), (392, 385)), M((276, 552), (215, 665), (146, 796)), M((306, 552), (245, 680), (172, 814)),
                   M((345, 420), (375, 414), (398, 436), (432, 452), (437, 475), (425, 495), (438, 540), (412, 552), (385, 535), (362, 505), (345, 480), (345, 420)), M((348, 478), (390, 458), (436, 466)), M((305, 430), (278, 460), (278, 480), (290, 495), (275, 535), (298, 552), (325, 535), (342, 508))]
                  + [b for sp in (0, 1) for b in stav(sp)]}
def strackor(v): return v if isinstance(v, str) else v.get('d') or v.get('kontur')
ut = {k: [strackor(s) for s in v] for k, v in ut.items()}; assert all(isinstance(s, str) for v in ut.values() for s in v), ut
(R / 'produktion/kritans-resa/stopp/oslo-detaljer.json').write_text(json.dumps(ut) + '\n'); print({k: len(v) for k, v in ut.items()})
