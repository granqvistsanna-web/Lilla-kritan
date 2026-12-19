# Kontaktarket: alla stillbilder i ett rutnät 4 × 2 med nummer och namn under varje bild (kontaktark.jpg).
import json, os, sys
from PIL import Image, ImageDraw, ImageFont
H = os.path.dirname(os.path.abspath(__file__)); UT = sys.argv[1] if len(sys.argv) > 1 else 'stillbilder'; S = os.path.join(H, UT)
namn = json.load(open(os.path.join(S, 'namn.json')))
bilder = sorted(f for f in os.listdir(S) if f.endswith('.jpg'))
W, Hh, PAD, TXT, KOL = 720, 405, 24, 46, 4
rader = (len(bilder) + KOL - 1) // KOL
ark = Image.new('RGB', (KOL * W + (KOL + 1) * PAD, rader * (Hh + TXT) + (rader + 1) * PAD), '#FBF6EC')
try: font = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf', 24)
except OSError: font = ImageFont.load_default()
d = ImageDraw.Draw(ark)
for i, f in enumerate(bilder):
    x, y = PAD + (i % KOL) * (W + PAD), PAD + (i // KOL) * (Hh + TXT + PAD)
    ark.paste(Image.open(os.path.join(S, f)).convert('RGB').resize((W, Hh), Image.LANCZOS), (x, y))
    n = f[:2].lstrip('0'); d.text((x + 2, y + Hh + 10), f'{n}  {namn.get(n, "")}', fill='#2C2A28', font=font)
f = 'kontaktark.jpg' if UT == 'stillbilder' else f'kontaktark-{UT.split("-")[1]}.jpg'; ark.save(os.path.join(H, f), quality=90); print(f, ark.size)
