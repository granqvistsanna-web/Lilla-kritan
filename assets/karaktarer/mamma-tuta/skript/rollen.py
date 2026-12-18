# Storlekskollen: hela rollen bredvid lila dinon (dinons storlek). Kör från repots rot: python3 assets/karaktarer/mamma-tuta/skript/rollen.py
import numpy as np
from PIL import Image, ImageDraw, ImageFont, ImageEnhance
d = Image.open('assets/karaktarer/dinon-disa/premium/cut/disa-faceless.png').convert('RGBA'); g = ImageDraw.Draw(d, 'RGBA')
for x, y in [(383, 455), (639, 454)]:
    for i in range(12, 0, -1):
        q = 30 * i / 12; L = Image.new('RGBA', d.size); ImageDraw.Draw(L).ellipse([x-q, y-q*0.6, x+q, y+q*0.6], fill=(246, 167, 183, 22)); d.alpha_composite(L)
g = ImageDraw.Draw(d)
for x, y in [(418, 403), (603, 402)]:
    g.ellipse([x-20, y-29, x+20, y+29], fill=(43, 29, 26)); g.ellipse([x-13, y-20, x-1, y-6], fill=(255, 255, 255))
kur = [((1-u)**2*477 + 2*u*(1-u)*514 + u*u*551, (1-u)**2*459 + 2*u*(1-u)*484 + u*u*459) for u in np.linspace(0, 1, 20)]
g.line(kur, fill=(58, 36, 32), width=6, joint='curve'); d = d.crop(d.getbbox())
HD = 712   # lila dinons kropp: fötterna till äggets topp (dinon-disa.md)
last = lambda p: Image.open(p).convert('RGBA')
tri, mam, sys_ = last('assets/karaktarer/triceratopsen/cut/triceratops-hel.png'), last('assets/karaktarer/mamma-tuta/cut/mamma-hel.png'), last('assets/rekvisita/dino-syskon/cut/syskon-hel.png')
kh = {'tri': 678, 'mam': 714, 'sys': 738}   # riggarna: fötterna (960) till huvudets topp, kant, kam, horn och krage oräknade
sk = {'tri': 0.5 * 1.35 * HD / kh['tri'], 'mam': 0.5 * 1.6 * HD / kh['mam'], 'sys': 0.5 * 0.8 * HD / kh['sys']}
sk_ = lambda im, s: im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
W, Hh, BAS = 3240, 960, 850
ark = Image.new('RGBA', (W, Hh), (140, 203, 240, 255)); a = ImageDraw.Draw(ark)
a.rectangle([0, 560, W, Hh], fill=(95, 166, 90)); a.ellipse([2350, 470, 3500, 760], fill=(70, 140, 72))
fig = [('lila dinon (som dinon)', sk_(d, 0.5)), ('mamma 1,6×', sk_(mam, sk['mam'])),
       ('', sk_(sys_, sk['sys'])), ('syskonen 0,8×', sk_(ImageEnhance.Brightness(sys_).enhance(1.05), sk['sys'] * 0.94)),
       ('', sk_(ImageEnhance.Brightness(sys_).enhance(0.95), sk['sys'] * 1.04)), ('triceratopsen 1,35×', sk_(tri, sk['tri']))]
f = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Bold.ttf', 40)
x = 60
for i, (n, im) in enumerate(fig):
    ark.alpha_composite(im, (x, BAS - im.height))
    if n: a.text((x + im.width / 2, BAS + 60), n, font=f, fill='white', anchor='mm')
    x += im.width + (10 if 2 <= i < 4 else 70)
print({k: round(v, 3) for k, v in sk.items()})
ark.convert('RGB').save('assets/karaktarer/mamma-tuta/storlek-rollen.jpg', quality=90)
