# Kontaktark med radnummer: python3 ark.py ut.jpg kolumner bild1 bild2 … (rad-<nr>.jpg)
import sys, re
from PIL import Image, ImageDraw, ImageFont
ut, kol, filer = sys.argv[1], int(sys.argv[2]), sys.argv[3:]; W, H, M = 640, 360, 34
ark = Image.new('RGB', (kol * (W + 8), -(-len(filer) // kol) * (H + M)), '#FFFDF6'); d = ImageDraw.Draw(ark); f = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 26)
for i, n in enumerate(filer):
    x, y = i % kol * (W + 8), i // kol * (H + M); ark.paste(Image.open(n).resize((W, H)), (x, y + M)); d.text((x + 6, y + 3), re.sub(r'.*rad-|\.jpg', '', n), fill='#333', font=f)
ark.save(ut, quality=88)
