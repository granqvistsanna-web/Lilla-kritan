# Sätter ihop märkta jämförelseark.  python3 ark.py <ut.jpg> <kolumner> [--utsnitt x,y,w,h] <etikett>=<bild> ...
import sys
from PIL import Image, ImageDraw, ImageFont
a = sys.argv[1:]; ut, kol = a[0], int(a[1]); a = a[2:]; uts = None
if a[0] == '--utsnitt': uts = tuple(int(v) for v in a[1].split(',')); a = a[2:]
font = ImageFont.truetype('/System/Library/Fonts/Helvetica.ttc', 34)
rutor = []
for s in a:
    namn, fil = s.split('=', 1); im = Image.open(fil).convert('RGB')
    if uts: im = im.crop((uts[0], uts[1], uts[0] + uts[2], uts[1] + uts[3]))
    if im.width > 960 and not uts: im = im.resize((960, 540), Image.LANCZOS)
    d = ImageDraw.Draw(im); w = d.textlength(namn, font=font); d.rectangle((8, 8, 28 + w, 58), fill='white'); d.text((18, 14), namn, fill='#222', font=font); rutor.append(im)
w, h = rutor[0].size; rad = -(-len(rutor) // kol); ark = Image.new('RGB', (kol * w + (kol - 1) * 12, rad * h + (rad - 1) * 12), 'white')
for i, im in enumerate(rutor): ark.paste(im, ((i % kol) * (w + 12), (i // kol) * (h + 12)))
ark.save(ut, quality=93)
