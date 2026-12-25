#!/usr/bin/env python3
"""Fikapausens tre teckningar: python3 fika/bygg.py  ->  form-*.png, form-*-kontur.json och ../kontur-prov.jpg
Bilderna är lagrens egna (samma isgrotta som i introt och slutet), konturen ur verktyg/kontur.py och detaljstrecken i bildens pixlar."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image
H = Path(__file__).resolve().parent; L = H.parent / 'lager'; KONTUR = H.parents[2] / 'verktyg/kontur.py'
SAKER = {  # lager, bredd, linjens färg, detaljstreck
    'istapp': ('syd-istapp', 670, '#1D4668', ['M 62 190 C 110 190 150 165 190 168 C 250 172 290 218 350 218 C 420 216 460 172 505 174 C 550 176 580 190 618 188',
        'M 276 292 C 270 344 284 392 302 446', 'M 104 256 C 101 280 105 300 113 320', 'M 530 284 C 527 320 536 350 543 382']),
    'isgrotta': ('syd-grotta', 1050, '#1D4668', ['M 262 612 C 270 380 380 215 515 213 C 650 215 760 380 770 612', 'M 92 470 C 122 332 205 205 335 122', 'M 936 330 C 966 400 984 470 988 545']),
    'vag': ('syd-vag', 1050, '#16365F', ['M 54 110 C 58 114 70 132 78 135 C 86 138 93 130 103 130 C 112 131 125 133 134 137 C 142 140 143 153 152 151 C 161 149 175 126 186 124 C 198 123 209 138 219 141 C 229 145 233 150 249 146 C 264 142 291 122 311 120 C 330 118 357 131 367 134', 'M 367 134 C 380 144 421 164 447 194 C 474 224 499 279 525 315 C 551 352 569 384 603 413 C 636 442 683 472 727 491 C 771 510 843 521 867 527', 'M 208 121 C 218 115 247 91 269 82 C 290 74 311 64 339 68 C 366 72 396 77 432 106 C 468 135 520 199 556 242 C 592 286 613 328 649 365 C 686 402 724 436 774 463 C 823 489 918 513 947 523']),
}
rutor = []
for n, (fil, bredd, linje, detaljer) in SAKER.items():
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
