#!/usr/bin/env python3
"""Fikapausens tre teckningar: python3 fika/detaljer.py && python3 fika/bygg.py  ->  form-*.png, form-*-kontur.json och ../kontur-prov.jpg
Bilderna är lagrens egna (samma stolpe som i introt och slutet), konturen ur verktyg/kontur.py och detaljstrecken mätta ur bilden (detaljer.py)."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image
H = Path(__file__).resolve().parent; L = H.parent / 'lager'; KONTUR = H.parents[2] / 'verktyg/kontur.py'
DET = json.load(open(H / 'detaljer.json'))       # detaljstrecken, mätta ur bilderna av fika/detaljer.py
SAKER = {  # lager, bredd, linjens färg (Sanna 30/12: saker som bara finns på Sydpolen, i stället för istappen, isgrottan och vågen)
    'hus': ('syd-hus', 1000, '#7A3B12'), 'bat': ('syd-bat', 1050, '#7A1F1C'), 'stolpe': ('syd-stolpe', 600, '#7A1F1C'),
}
rutor = []
for n, (fil, bredd, linje) in SAKER.items():
    detaljer = DET[n]
    if not (L / f'{fil}.png').exists(): print('saknas:', fil); continue
    im = Image.open(L / f'{fil}.png').convert('RGBA'); im = im.resize((bredd, round(im.height * bredd / im.width)), Image.LANCZOS); im.save(H / f'form-{n}.png', optimize=True)
    subprocess.run([sys.executable, KONTUR, H / f'form-{n}.png', H / f'form-{n}-kontur.json', '--krymp', '5', '--slat', '7'], check=True)
    k = json.load(open(H / f'form-{n}-kontur.json')); k['detaljer'] = detaljer; json.dump(k, open(H / f'form-{n}-kontur.json', 'w'), ensure_ascii=False, indent=1)
    rutor.append((n, im, linje, [k['d'], *detaljer]))
B, R = 600, 420      # provet: linjerna på bilden, och teckningen för sig
svg = [f'<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="{B * 3}" height="{R * 2}"><rect width="100%" height="100%" fill="#fff"/>']
for i, (n, im, linje, streck) in enumerate(rutor):
    s = min(540 / im.width, 370 / im.height)
    for rad in (0, 1):
        g = f'<g transform="translate({i * B + (B - s * im.width) / 2} {rad * R + (R - s * im.height) / 2}) scale({s})">'
        if not rad: g += f'<image href="file://{H}/form-{n}.png" width="{im.width}" height="{im.height}"/>'
        svg.append(g + ''.join(f'<path d="{d}" fill="none" stroke="{linje}" stroke-width="{(7 if rad else 3) / s}" stroke-linecap="round" stroke-linejoin="round"/>' for d in streck) + '</g>')
(H / 'prov.html').write_text('<body style="margin:0">' + ''.join(svg) + '</svg>')
subprocess.run(['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '--headless=new', '--allow-file-access-from-files', '--hide-scrollbars', f'--window-size={B * 3},{R * 2}', f'--screenshot={H}/prov.png', f'file://{H}/prov.html'], check=True, capture_output=True)
Image.open(H / 'prov.png').convert('RGB').save(H.parent / 'kontur-prov.jpg', quality=90); (H / 'prov.png').unlink()
(H / 'prov.html').unlink()
