#!/usr/bin/env python3
"""Bilder ur filmen på rad och sekund, på ett kontaktark: python3 prov.py UT.jpg 04+2.4 05+1 28+3..5/0.17 (från..till/steg) [--stor] [--k 4]
En text efter tiden ("04+2.4 Måndag") skrivs på bilden i stället för rad och sekund, och bilderna ligger då i den ordning de skrevs."""
import json, os, re, subprocess, sys, shutil
from PIL import Image, ImageDraw, ImageFont
HAR = os.path.dirname(os.path.abspath(__file__)); T = {r['id']: r['t'] for r in json.load(open(HAR + '/src/rader.json'))['RADER']}
a = [x for x in sys.argv[1:] if not x.startswith('--')]; ut = a[0]; k = 4
if '--k' in sys.argv: k = int(sys.argv[sys.argv.index('--k') + 1]); a.remove(str(k))
P, namn = [], {}
for x in a[1:]:
    x, _, text = x.partition(' '); r, s = x.split('+'); m = re.match(r'([\d.]+?)\.\.([\d.]+)/([\d.]+)$', s)
    if m: v, z, d = map(float, m.groups()); P += [(r, v + i * d) for i in range(int((z - v) / d + 1.01))]
    else: P.append((r, float(s)))
    if text: namn[len(P) - 1] = text
D = ut + '.d'; shutil.rmtree(D, ignore_errors=True)
subprocess.run([HAR + '/../../../target-rust/release/veckan115', 'frame', ','.join(f'{T[r] + s:.3f}s' for r, s in P), '-o', D], check=True, stdout=subprocess.DEVNULL, stderr=subprocess.PIPE if '--tyst' in sys.argv else None, cwd=HAR)
F = sorted((os.path.join(D, f) for f in os.listdir(D)), key=lambda f: [float(n) for n in re.findall(r'\d+', os.path.basename(f))])
W = 1920 if '--stor' in sys.argv else 1920 // k if k > 2 else 960
H = W * 9 // 16; n = 1 if '--stor' in sys.argv else k; ark = Image.new('RGB', (W * n, H * -(-len(P) // n)))
tider = sorted(range(len(P)), key=lambda i: T[P[i][0]] + P[i][1])
for j, f in enumerate(F[:len(P)]):
    i = tider[j] if len(F) == len(P) else j
    im = Image.open(f).convert('RGB').resize((W, H)); ImageDraw.Draw(im).text((8, 5), namn.get(i, f'{P[i][0]}+{P[i][1]:.2f}'), fill='black', stroke_width=2, stroke_fill='white', font=ImageFont.truetype(HAR + '/media/fredoka-600.ttf', max(14, W // 28))); j = i if namn else j; ark.paste(im, (j % n * W, j // n * H))
ark.save(ut, quality=88)
