#!/usr/bin/env python3
"""Förhandsvisning utan röst: lägger Malins repliker som text längst ner, så länge de skulle sagts.  python3 textad.py FILM UT.mp4   (halv storlek)"""
import json, os, subprocess, sys, tempfile
from PIL import Image, ImageDraw, ImageFont
HAR = os.path.dirname(os.path.abspath(__file__)); J = json.load(open(HAR + '/src/rader.json')); film, ut = sys.argv[1:3]
F = ImageFont.truetype(HAR + '/media/fredoka-600.ttf', 30)
with tempfile.TemporaryDirectory() as D:
    def bild(n, text):
        im = Image.new('RGBA', (960, 60), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
        if text: b = d.textlength(text, font=F); d.rounded_rectangle((480 - b / 2 - 18, 6, 480 + b / 2 + 18, 54), 24, fill=(40, 34, 30, 215)); d.text((480, 30), text, font=F, fill='#FAF8F2', anchor='mm')
        im.save(f'{D}/{n}.png')
    bild('tom', ''); nu, L = 0., []
    TAL = sorted([(r['t'] + r['malin'], r['l'], r['text']) for r in J['RADER'] if r['malin'] is not None] + [(r['ser']['t'], r['ser']['l'], r['ser']['text']) for r in J['RADER'] if 'ser' in r])
    for i, (a, l, text) in enumerate(TAL):
        b = a + max(l, 1.2); bild(i, text); L += [('tom', a - nu), (i, b - a)]; nu = b
    L.append(('tom', J['LANGD'] - nu)); assert all(d > 0 for _, d in L), 'replikerna går i varandra'
    open(D + '/lista', 'w').write(''.join(f"file '{D}/{n}.png'\nduration {d:.3f}\n" for n, d in L) + f"file '{D}/tom.png'\n")
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', film, '-f', 'concat', '-safe', '0', '-i', D + '/lista', '-filter_complex', '[0:v]scale=960:-2[v];[v][1:v]overlay=0:H-66:eof_action=pass', '-c:v', 'libx264', '-crf', '22', '-preset', 'veryfast', '-threads', '4', '-pix_fmt', 'yuv420p', '-c:a', 'copy', '-t', str(J['LANGD']), ut], check=True)
