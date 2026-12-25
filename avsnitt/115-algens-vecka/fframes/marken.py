#!/usr/bin/env python3
"""Klistermärkenas sju bilder: runda utskärningar ur filmens egna bildrutor → media/marke-0..6.png. Kör efter cargo build --release, sedan python3 ../../../verktyg/egna-matt.py media --forst vaggkorn.png (filmen läser media-matt/) och bygg om.
   python3 marken.py    (rad+s, mitt x, mitt y, radie i 1920 × 1080)"""
import json, os, re, subprocess, tempfile
from PIL import Image, ImageDraw
HAR = os.path.dirname(os.path.abspath(__file__)); T = {r['id']: r['t'] for r in json.load(open(HAR + '/src/rader.json'))['RADER']}
M = [('04', 6.2, 940, 625, 345), ('11', 4.5, 876, 672, 360), ('19', 3.0, 668, 500, 325), ('24', 0.1, 815, 579, 480), ('28', 6.0, 804, 545, 395), ('34', 1.0, 972, 580, 500), ('43', 0.5, 975, 712, 360)]
with tempfile.TemporaryDirectory() as D:
    subprocess.run([HAR + '/../../../target-rust/release/veckan115', 'frame', ','.join(f'{T[r] + s:.3f}s' for r, s, *_ in M), '-o', D + '/ut'], check=True, cwd=HAR, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    F = sorted(os.listdir(D + '/ut'), key=lambda f: [float(n) for n in re.findall(r'\d+', f)])
    for i, (f, (_, _, x, y, r)) in enumerate(zip(F, M)):
        im = Image.open(f'{D}/ut/{f}').convert('RGB').crop((x - r, y - r, x + r, y + r)).resize((512, 512), Image.LANCZOS)
        m = Image.new('L', (2048, 2048)); ImageDraw.Draw(m).ellipse((0, 0, 2047, 2047), fill=255); im.putalpha(m.resize((512, 512), Image.LANCZOS)); im.save(f'{HAR}/media/marke-{i}.png')
