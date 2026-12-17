"""093 grind 2, prov P1: kon, grisen och lammet sovande ur 075:s riggar (assets/rekvisita/<djur>-fyra/).
Stående (som i 075) bredvid två liggande lägen: A utan ben (benen under kroppen), B med korta benstumpar.
Liggande = kroppen sänkt till marken, huvudet lite nedåt, öronen lite ner, ögonen slutna (en båge nedåt).
Från repots rot: python3 avsnitt/093-god-natt-bondgarden-i-boken/grind2/p1_sovande.py"""
import json
from PIL import Image, ImageDraw, ImageFont

R = 'assets/rekvisita/'
UT = 'avsnitt/093-god-natt-bondgarden-i-boken/grind2/p1-sovande.jpg'
S = 1024
OX = 110   # luft till vänster: kons öra vrids ut över kanten

def lager(n):
    rig = json.load(open(f'{R}{n}-fyra/{n}-rigg.json'))
    fil = lambda d: f'{R}{n}-fyra/' + (rig['kropp'] if d == 'body' else rig['delar'][d].get('fil', f'cut/{n}-{d}.png'))
    def pad(i): c = Image.new('RGBA', (S + OX, S)); c.alpha_composite(i, (OX, 0)); return c
    for d in rig['delar'].values(): d['vridpunkt'] = [d['vridpunkt'][0] + OX, d['vridpunkt'][1]]
    for k in ('oga', 'kinder'): rig[k] = [[x + OX, y, r] for x, y, r in rig.get(k, [])]
    if rig.get('mun'): rig['mun'][0] += OX
    return rig, [(d, pad(Image.open(fil(d)).convert('RGBA'))) for d in rig['lager']]

def ogon(c, rig, oppna, dy=0, vrid=None):
    q = ImageDraw.Draw(c)
    for x, y, r in rig['oga']:
        if vrid: x, y = vrid(x, y)
        y += dy
        if oppna:
            q.ellipse((x - r, y - r * 1.15, x + r, y + r * 1.15), fill='#2a1d1a')
            q.ellipse((x - r * 0.7, y - r * 0.75, x, y - r * 0.05), fill='#ffffff')
        else:   # sluten: en mjuk båge nedåt, som ett lock
            q.arc((x - r * 1.1, y - r * 0.9, x + r * 1.1, y + r * 0.9), 15, 165, fill='#2a1d1a', width=max(5, int(r * 0.42)))
    for x, y, r in rig.get('kinder', []):
        if vrid: x, y = vrid(x, y)
        k = Image.new('RGBA', (S + OX, S)); ImageDraw.Draw(k).ellipse((x - r, y + dy - r * 0.7, x + r, y + dy + r * 0.7), fill=rig.get('kind_farg', '#EE8C95') + '70')
        c.alpha_composite(k)

def djur(n, lage):
    rig, L = lager(n)
    ben = [i for d, i in L if d.startswith('ben')]
    botten = max(i.getbbox()[3] for i in ben)                                   # hovarnas underkant = marken
    kropp = dict(L)['body'].getbbox()
    dy = botten - kropp[3] + 6 if lage != 'star' else 0                         # kroppen ner till marken
    c = Image.new('RGBA', (S + OX, S + 40))
    hp = rig['delar']['huvud']['vridpunkt']
    import math
    a = math.radians(-7 if lage != 'star' else 0)
    def vrid(x, y):   # huvudet vrids nedåt kring sin vridpunkt (samma som bilden)
        x0, y0 = x - hp[0], y - hp[1]
        return hp[0] + x0 * math.cos(a) - y0 * math.sin(a), hp[1] + x0 * math.sin(a) + y0 * math.cos(a)
    for d, i in L:
        if d.startswith('ben'):
            if lage == 'A': continue
            if lage == 'B':   # korta stumpar: bara hoven sticker fram under kroppen
                b = i.getbbox(); h = b[3] - b[1]; kort = i.crop((b[0], b[3] - int(h * 0.32), b[2], b[3]))
                t = Image.new('RGBA', (S + OX, S + 40)); t.alpha_composite(kort, (b[0], botten - kort.height + 4)); c.alpha_composite(t); continue
        j = i
        if lage != 'star' and d in ('huvud', 'ora-1', 'ora-2'):
            j = i.rotate(7 + (6 if d.startswith('ora') else 0), center=tuple(hp), resample=Image.BICUBIC)
        t = Image.new('RGBA', (S + OX, S + 40)); t.alpha_composite(j, (0, dy)); c.alpha_composite(t)
    ogon(c, rig, lage == 'star', dy, vrid if lage != 'star' else None)
    if 'mun' in rig and rig['mun']:
        x, y, w = rig['mun']
        if lage != 'star': x, y = vrid(x, y)
        q = ImageDraw.Draw(c); y += dy
        q.arc((x - w / 2, y - w * 0.35, x + w / 2, y + w * 0.35), 20, 160, fill='#4A2A1E', width=6)
    return c, botten

NAMN = {'star': 'står (075)', 'A': 'ligger A: benen under', 'B': 'ligger B: hovarna syns'}
W, H = 3 * 600, 3 * 520 + 90
ark = Image.new('RGB', (W, H), '#2F3A6B')
q = ImageDraw.Draw(ark)
try: F = ImageFont.truetype('/System/Library/Fonts/Supplemental/Arial.ttf', 30)
except OSError: F = ImageFont.load_default()
q.text((20, 25), '093 grind 2 · P1: sovande ur 075:s riggar (kvällsblå botten, inget ljus)', fill='#ffffff', font=F)
for r, n in enumerate(['ko', 'gris', 'lamm']):
    for k, lage in enumerate(['star', 'A', 'B']):
        c, bott = djur(n, lage); sk = 560 / (S + OX)
        bit = c.crop((0, 140, S + OX, S + 40)).resize((560, int(924 * sk)))
        x, y = 20 + k * 600, 90 + r * 520
        g = y + int((bott - 140) * sk)
        q.rectangle((x, g - 8, x + 560, y + 480), fill='#3E5A3A')
        ark.paste(bit, (x, y), bit)
        q.text((x + 10, y + 488), f'{n} · {NAMN[lage]}', fill='#E8E2D0', font=F)
ark.save(UT, quality=90)
print(UT)

# korten till stillbilderna i boken (grind2/boken.js): liggande A, beskuret
import os
os.makedirs('avsnitt/093-god-natt-bondgarden-i-boken/grind2/kort', exist_ok=True)
for n in ['ko', 'gris', 'lamm']:
    c, _ = djur(n, 'A'); c.crop(c.getbbox()).save(f'avsnitt/093-god-natt-bondgarden-i-boken/grind2/kort/{n}-sover.png')
