# Jämförelsebild nu (platt) mot akvarell: bakgrund + palm + stenar, klasen hel/utan/bit, Rosies textur.  python3 akvarell/jamfor.py
import os
from PIL import Image, ImageDraw, ImageFont
HAR = os.path.dirname(os.path.abspath(__file__)); S = os.path.join(HAR, '..')
W, H = 1600, 900
F = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 34)
def scen(bg, palm):
    b = Image.open(bg).convert('RGBA').resize((W, H))
    p = Image.open(palm).convert('RGBA'); ph = int(H * 0.78); p = p.resize((int(p.width * ph / p.height), ph))
    b.alpha_composite(p, (int(W * 0.62) - p.width // 2, int(H * 0.93) - ph))
    x = int(W * 0.12)
    for i, hh in enumerate([0.12, 0.24, 0.36]):
        s = Image.open(f'{S}/flow/sten{i + 1}.png').convert('RGBA'); sh = int(H * hh); s = s.resize((int(s.width * sh / s.height), sh)); sw = int(W * 0.1); s = s.resize((sw, sh))
        b.alpha_composite(s, (x, int(H * 0.93) - sh)); x += sw + 12
    return b
def klasar(d):
    b = Image.new('RGBA', (W, 420), (226, 232, 214, 255))
    for i, f in enumerate(['klase-hel', 'klase-utan2', 'klase-bit']):
        k = Image.open(f'{d}/{f}.png').convert('RGBA'); k = k.resize((int(k.width * 340 / k.height), 340)); b.alpha_composite(k, (180 + i * 450, 40))
    return b
def tex(f):
    t = Image.open(f).convert('RGBA').crop((0, 500, 1600, 1100)).resize((W, 600)); return t
ny = os.path.join(HAR)
kol = [(scen(f'{S}/flow/bakgrund.jpg', f'{S}/flow/palm.png'), klasar(f'{S}/flow'), tex(f'{S}/../../meshy-prov/da1-dino/fframes/media/dino-tex-krita.png'), 'Nu (platt)'),
       (scen(f'{ny}/bakgrund.jpg', f'{ny}/palm.png'), klasar(ny), tex(f'{ny}/dino-tex-akvarell.png'), 'Akvarell')]
ut = Image.new('RGB', (2 * W + 40, 60 + H + 420 + 600 + 40), 'white'); d = ImageDraw.Draw(ut)
for i, (a, b, c, t) in enumerate(kol):
    x = i * (W + 40); d.text((x + 10, 12), t, fill='black', font=F)
    ut.paste(a.convert('RGB'), (x, 60)); ut.paste(b.convert('RGB'), (x, 60 + H + 20)); ut.paste(c.convert('RGB'), (x, 60 + H + 440))
ut.save(os.path.join(HAR, 'jamfor-nu-akvarell.jpg'), quality=88)
print('ok', ut.size)
