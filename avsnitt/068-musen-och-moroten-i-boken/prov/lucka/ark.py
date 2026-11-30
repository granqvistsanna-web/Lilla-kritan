# ark.py ut.jpg kolumner bild[:text] … → kontaktark
import sys
from PIL import Image, ImageDraw, ImageFont
ut, kol, *bilder = sys.argv[1:]; kol = int(kol); W, H = 800, 450
rader = -(-len(bilder) // kol); a = Image.new('RGB', (kol * (W + 8), rader * (H + 8)), 'white'); d = ImageDraw.Draw(a); f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 26)
for i, b in enumerate(bilder):
    p, _, t = b.partition(':'); x, y = i % kol * (W + 8), i // kol * (H + 8); a.paste(Image.open(p).resize((W, H)), (x, y))
    if t: d.rectangle((x, y, x + d.textlength(t, f) + 20, y + 38), fill='white'); d.text((x + 10, y + 5), t, 'black', f)
a.save(ut, quality=88)
