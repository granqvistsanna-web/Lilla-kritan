#!/usr/bin/env python3
"""Provansikten på figurerna ur v1/, bara för att välja (riggen ritar det riktiga ansiktet i kod). Skriver val/."""
import os
from PIL import Image, ImageDraw
os.makedirs('val', exist_ok=True)
MITT = {'quichen': [(512, 470)]*4, 'wienerbrodet': [(512, 388), (512, 480), (512, 480), (512, 490)]}
for f, m in MITT.items():
    for i, (cx, cy) in enumerate(m, 1):
        S = 3; b = Image.open(f'v1/{f}-{i}.png').convert('RGB').resize((1024*S,)*2, Image.LANCZOS)
        o = Image.new('RGBA', b.size); d = ImageDraw.Draw(o)
        e = lambda x, y, rx, ry, c: d.ellipse([(x-rx)*S, (y-ry)*S, (x+rx)*S, (y+ry)*S], fill=c)
        for s in (-1, 1):
            e(cx+s*78, cy-25, 17, 23, (43, 37, 35, 255)); e(cx+s*78-5, cy-34, 6, 6, (255, 255, 255, 255))
            e(cx+s*130, cy+30, 32, 21, (240, 140, 145, 165))
        d.arc([(cx-30)*S, (cy-8)*S, (cx+30)*S, (cy+42)*S], 20, 160, fill=(43, 37, 35, 255), width=8*S)
        b.paste(o, mask=o); b.resize((1024, 1024), Image.LANCZOS).save(f'val/{f}-{i}.jpg', quality=92)
o = Image.new('RGB', (1920, 960))
for k, f in enumerate(MITT):
    for i in range(4): o.paste(Image.open(f'val/{f}-{i+1}.jpg').resize((480, 480)), (480*i, 480*k))
o.save('ark-ansikten.jpg', quality=90)
