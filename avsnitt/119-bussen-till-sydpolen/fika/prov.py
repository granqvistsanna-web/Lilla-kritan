#!/usr/bin/env python3
"""Teckningarna på rullgardinerna bakom nallen, linjer och ifyllt: python3 fika/prov.py  ->  ../fika-prov.jpg. Färger, storlek och läge är utgångsläget för fika/src/sydpolen.rs."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image, ImageDraw
H = Path(__file__).resolve().parent; sys.path.insert(0, str(H.parent / 'original'))
from fonsterprov import ram
SAKER = [('istapp', '#EE6C5F', '#F48B7E', .92, (1230, 530), (400, 365), '#1D4668'), ('isgrotta', '#7FA65A', '#98BC74', .82, (1230, 545), (520, 365), '#1D4668'), ('vag', '#D9588A', '#E67BA5', .86, (1230, 545), (525, 360), '#16365F')]
B = 900; ark = Image.new('RGB', (3 * B + 40, 2 * 506 + 20), 'white')
for i, (n, botten, platta, s, (mx, my), (rx, ry), linje) in enumerate(SAKER):
    im = Image.open(H / f'form-{n}.png'); w, h = im.size; k = json.load(open(H / f'form-{n}-kontur.json')); im = im.resize((round(w * s), round(h * s)), Image.LANCZOS)
    svg = ''.join(f'<path d="{d}" fill="none" stroke="{linje}" stroke-width="{11 / s}" stroke-linecap="round" stroke-linejoin="round"/>' for d in [k['d'], *k['detaljer']])
    (H / 'p.html').write_text(f'<body style="margin:0;background:transparent"><svg xmlns="http://www.w3.org/2000/svg" width="1920" height="1080"><g transform="translate({mx - s * w / 2} {my - s * h / 2}) scale({s})">{svg}</g></svg>')
    subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '--headless=new', '--hide-scrollbars', '--default-background-color=00000000', '--window-size=1920,1080', f'--screenshot={H}/p.png', f'file://{H}/p.html'], check=True, capture_output=True)
    for rad in (0, 1):
        f = Image.new('RGBA', (1920, 1080), botten); ImageDraw.Draw(f).ellipse((mx - rx, my - ry, mx + rx, my + ry), fill=platta)
        if rad: f.paste(im, (round(mx - im.width / 2), round(my - im.height / 2)), im)
        else: f.alpha_composite(Image.open(H / 'p.png').convert('RGBA').crop((0, 0, 1920, 1080)))
        ark.paste(ram(f).resize((B, 506), Image.LANCZOS), (i * (B + 20), rad * 526))
for f in ('p.html', 'p.png'): (H / f).unlink()
ark.save(H.parent / 'fika-prov.jpg', quality=90)
