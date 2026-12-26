# Uttrycksarket: python3 ark.py <stillmapp> <uttryck.json> <vem> <ut.jpg> x y sida x2 y2 sida2
# 1000+i = uttryck i framifrån (utsnittets mitt x, y och sida i 1920×1080), 2000+i = samma uttryck från sidan (x2, y2, sida2), de som finns
import sys, json, os
from PIL import Image, ImageDraw, ImageFont
mapp, js, vem, ut = sys.argv[1:5]; cx, cy, sida, cx2, cy2, sida2 = (int(v) for v in sys.argv[5:11])
U = json.load(open(js))[vem]["uttryck"]; R = 400; KOL = 4; M = 14; T = 46
font = ImageFont.truetype("/System/Library/Fonts/Supplemental/Arial Rounded Bold.ttf", 28)
sidan = [i for i in range(len(U)) if os.path.exists(f"{mapp}/{2000 + i}.jpg")]
rutor = [(1000 + i, f"{i + 1}. {U[i]['namn']}", (cx, cy, sida)) for i in range(len(U))] + [(2000 + i, f"{i + 1}. {U[i]['namn']}, från sidan", (cx2, cy2, sida2)) for i in sidan]
rader = -(-len(rutor) // KOL); ark = Image.new("RGB", (KOL * (R + M) + M, rader * (R + T + M) + M), "#fbf6ee"); d = ImageDraw.Draw(ark)
for k, (n, text, (x0, y0, s)) in enumerate(rutor):
    b = Image.open(f"{mapp}/{n}.jpg").crop((x0 - s // 2, y0 - s // 2, x0 + s // 2, y0 + s // 2)).resize((R, R), Image.LANCZOS)
    x, y = M + (k % KOL) * (R + M), M + (k // KOL) * (R + T + M); ark.paste(b, (x, y)); d.text((x + R / 2, y + R + T / 2), text, font=font if len(text) < 22 else font.font_variant(size=22), fill="#5a2e3a", anchor="mm")
ark.save(ut, quality=92); print(ut, ark.size)
