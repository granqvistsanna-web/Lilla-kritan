#!/usr/bin/env python3
"""Före/efter-arket: alla tolv ansikten ur två hela filmer, samma bildruta (1 s efter svaret, tiden ur undertexterna).
  python3 ansikten/ark.py gissa-ljudet-v2-forra.mp4 gissa-ljudet-v2.mp4 ansikten/alla-djur-fore-efter-2.png"""
import json, re, subprocess, sys, tempfile
from pathlib import Path
from PIL import Image, ImageDraw, ImageFont
ROT = Path(__file__).resolve().parents[1]; fore, efter, ut = sys.argv[1:]
DJUR = [   # sak, svaret, rubrik, vad som ändrats, rutan runt ansiktet i bildens mått
    ('ko', 'En ko!', 'Kon', 'Två näsborrar ovanför munnen', (740, 130, 1070, 450)), ('gris', 'En gris!', 'Grisen', 'Näsborrarna högre upp på trynet', (760, 220, 1050, 501)),
    ('far', 'Ett får!', 'Fåret', 'Två näsborrar mitt över munnen', (770, 180, 1040, 442)), ('hast', 'En häst!', 'Hästen', 'Två näsborrar ovanför munnen', (770, 110, 1040, 372)),
    ('hona', 'En höna!', 'Hönan', 'Två näsborrar på näbben', (660, 110, 930, 372)), ('anka', 'En anka!', 'Ankan', 'Två näsborrar på näbben', (700, 50, 1020, 360)),
    ('katt', 'En katt!', 'Katten', 'Nosen in från kanten, mitt över munnen', (735, 175, 1020, 451)), ('hund', 'En hund!', 'Hunden', 'Två näsborrar, munnen under nosen', (690, 90, 1000, 391)),
    ('groda', 'En groda!', 'Grodan', 'Två näsborrar, bredare mun under dem', (690, 90, 1000, 391)), ('mus', 'En mus!', 'Musen', 'Munnen längre ner under nosen', (750, 310, 1040, 591)),
    ('bi', 'Ett bi!', 'Biet', 'Munnen mitt under ögat', (720, 390, 940, 603)), ('uggla', 'En uggla!', 'Ugglan', 'Lite större ögon, mjukare blick', (410, 180, 740, 500))]
srt = {}
for b in re.split(r'\n\n', (ROT / 'gissa-ljudet-v2.srt').read_text().strip()):
    l = b.split('\n'); h, m, s = l[1].split(' --> ')[0].replace(',', '.').split(':'); srt.setdefault(' '.join(l[2:]), int(h) * 3600 + int(m) * 60 + float(s))
F = lambda n, fet=0: ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', n, index=fet)
B, H, G = 400, 388, 6; CB, CH = 2 * B + G + 44, H + 100
W = Image.new('RGB', (3 * CB + 30, 4 * CH + 20), '#F4EFE6'); d = ImageDraw.Draw(W)
with tempfile.TemporaryDirectory() as T:
    for i, (sak, svar, namn, vad, c) in enumerate(DJUR):
        t = srt[svar]; x, y = 30 + i % 3 * CB, 20 + i // 3 * CH
        d.text((x, y), f'{int(t + 1) // 60}:{int(t + 1) % 60:02d}  {namn}', font=F(30, 1), fill='#2B2523'); d.text((x, y + 38), vad, font=F(23), fill='#6B635C')
        x0, y0, x1, y1 = json.load(open(ROT / f'fframes/data/{sak}.json'))['bbox']; s = min(680 / (y1 - y0), 1000 / (x1 - x0))
        ruta = [960 + (c[0] - (x0 + x1) / 2) * s, 891 - (y1 - c[1]) * s, 960 + (c[2] - (x0 + x1) / 2) * s, 891 - (y1 - c[3]) * s]
        for j, (film, etikett) in enumerate(((fore, 'Före'), (efter, 'Efter'))):
            f = f'{T}/{j}.png'; subprocess.run(['ffmpeg', '-loglevel', 'error', '-y', '-ss', f'{t + 1:.3f}', '-i', film, '-frames:v', '1', f], check=True)
            X = x + j * (B + G); W.paste(Image.open(f).convert('RGB').resize((B, H), Image.LANCZOS, box=ruta), (X, y + 72))
            d.text((X + 12, y + 72 + H - 34), etikett, font=F(22), fill='#2B2523', stroke_width=4, stroke_fill='#FFFFFF')
W.save(ut); print(ut, W.size)
