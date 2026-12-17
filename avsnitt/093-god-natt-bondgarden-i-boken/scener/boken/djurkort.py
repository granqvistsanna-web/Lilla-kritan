"""093 grind 6: kon, grisen och lammet som bildrutor ur 075:s riggar (assets/rekvisita/<djur>-fyra/), alla i samma ruta så att foten står still.
Sanna 2026-12-17: "improve legs look for animation sleeping animal poses": i stället för läge A (benen borta) viks benen in under kroppen när
djuret lägger sig. Benen vrids framåt kring magens underkant (framben 80°, bakben 60°), kroppen sjunker till marken, huvudet och öronen lite ner,
så att hovarna sticker fram som små knubbar under bröstet och magen.
  star, blunda, gasp (ögonen stängda, O-mun)      ligg-1 … ligg-5 (lägger sig, ögonen sluts i sista), sover
  kon: sover-oga (öppnar ena ögat, rad 19)         lammet: ga-1, ga-2 (små steg, benen svänger)
Från repots rot: python3 avsnitt/093-god-natt-bondgarden-i-boken/scener/boken/djurkort.py  → scener/boken/kort/<djur>-<läge>.png och kort/prov.jpg"""
import json, math, os
from PIL import Image, ImageDraw

R = 'assets/rekvisita/'; HAR = os.path.dirname(os.path.abspath(__file__)); UT = f'{HAR}/kort'
S, OX, OY = 1024, 140, 60   # luft: öronen vrids ut över kanten
FRAM = {'ko': ('ben-3', 'ben-4'), 'gris': ('ben-3', 'ben-4'), 'lamm': ('ben-3', 'ben-4')}   # djuren tittar åt vänster: benen till vänster är frambenen
VIK = {'fram': -90, 'bak': -90}
KNA = {'ko': 1.0, 'gris': 1.0, 'lamm': 0.5}   # benet kortas när det viks (knät böjs): lammets långa ben blir inte pinnar framåt   # grader (PIL: positivt = moturs); framåt = hovarna mot huvudet
HUVUD, ORON = 7, 6

def rigg(n):
    rig = json.load(open(f'{R}{n}-fyra/{n}-rigg.json'))
    fil = lambda d: f'{R}{n}-fyra/' + (rig['kropp'] if d == 'body' else rig['delar'][d].get('fil', f'cut/{n}-{d}.png'))
    def pad(i): c = Image.new('RGBA', (S + 2 * OX, S + 2 * OY)); c.alpha_composite(i, (OX, OY)); return c
    flytta = lambda p: [p[0] + OX, p[1] + OY]
    for d in rig['delar'].values(): d['vridpunkt'] = flytta(d['vridpunkt'])
    for k in ('oga', 'kinder'): rig[k] = [[x + OX, y + OY, r] for x, y, r in rig.get(k) or []]
    if rig.get('mun'): rig['mun'] = [rig['mun'][0] + OX, rig['mun'][1] + OY, rig['mun'][2]]
    return rig, {d: pad(Image.open(fil(d)).convert('RGBA')) for d in rig['lager']}

def vrid(p, c, a):   # punkten p vriden a grader (PIL-riktning) kring c, i bildens koordinater (y ner)
    r = math.radians(-a); x, y = p[0] - c[0], p[1] - c[1]
    return c[0] + x * math.cos(r) - y * math.sin(r), c[1] + x * math.sin(r) + y * math.cos(r)

def bild(n, rig, L, k=0.0, ogon='oppna', mun='le', huvud=0.0, steg=0.0, dy=None):
    """k: 0 står, 1 ligger. ogon: oppna | stangda | ett. mun: le | o. huvud: extra grader för huvudet (gäspet lyfter det). steg: benens sving (−1…1)."""
    kb = L['body'].getbbox(); mage = kb[3] - 46   # vikpunkten: så högt att det vikta benet ligger ovanför marken
    D = round(DY[n] * k if dy is None else dy)
    hp = rig['delar']['huvud']['vridpunkt']; ha = HUVUD * k + huvud
    c = Image.new('RGBA', L['body'].size)
    for d in rig['lager']:
        i = L[d]; ox, oy = 0, D
        if d.startswith('ben'):
            fram = d in FRAM[n]; px = rig['delar'][d]['vridpunkt'][0]
            a = VIK['fram' if fram else 'bak'] * k + (12 * steg * (1 if (d in ('ben-1', 'ben-4')) else -1) if steg else 0)
            f = 1 - (1 - KNA[n]) * k
            if f < 1: i = i.transform(i.size, Image.AFFINE, (1, 0, 0, 0, 1 / f, mage - mage / f), resample=Image.BICUBIC)
            if a: i = i.rotate(a, center=(px, mage), resample=Image.BICUBIC)
            if MARK.get(n): i = i.copy(); i.paste((0, 0, 0, 0), (0, MARK[n] - D + 2, i.width, i.height))   # under marken syns inget (benen viks in, inte ner i gräset)
        elif d in ('huvud', 'ora-1', 'ora-2') and ha:
            i = i.rotate(ha + (ORON * k if d.startswith('ora') else 0), center=tuple(hp), resample=Image.BICUBIC)
        t = Image.new('RGBA', c.size); t.alpha_composite(i, (ox, oy)); c.alpha_composite(t)
    q = ImageDraw.Draw(c); fh = lambda x, y: (lambda p: (p[0], p[1] + D))(vrid((x, y), hp, ha) if ha else (x, y))
    for x, y, r in rig['kinder']:
        x, y = fh(x, y); k_ = Image.new('RGBA', c.size); ImageDraw.Draw(k_).ellipse((x - r, y - r * 0.7, x + r, y + r * 0.7), fill=rig.get('kind_farg', '#EE8C95') + '60'); c.alpha_composite(k_)
    for j, (x, y, r) in enumerate(rig['oga']):
        x, y = fh(x, y)
        if ogon == 'oppna' or (ogon == 'ett' and j == 0):
            q.ellipse((x - r, y - r * 1.15, x + r, y + r * 1.15), fill='#2a1d1a'); q.ellipse((x - r * 0.7, y - r * 0.75, x, y - r * 0.05), fill='#ffffff')
        else: q.arc((x - r * 1.1, y - r * 0.9, x + r * 1.1, y + r * 0.9), 15, 165, fill='#2a1d1a', width=max(5, int(r * 0.42)))
    if rig.get('mun'):
        x, y, w = rig['mun']; x, y = fh(x, y)
        if mun == 'o': q.ellipse((x - w * 0.32, y - w * 0.3, x + w * 0.32, y + w * 0.42), fill='#5A2E24', outline='#4A2A1E', width=5)
        else: q.arc((x - w / 2, y - w * 0.35, x + w / 2, y + w * 0.35), 20, 160, fill='#4A2A1E', width=6)
    return c

DY, MARK = {}, {}
LAGEN = {'star': {}, 'blunda': {'ogon': 'stangda'}, 'gasp': {'ogon': 'stangda', 'mun': 'o', 'huvud': -5},
         **{f'ligg-{i}': {'k': (1 - math.cos(math.pi * i / 6)) / 2} for i in range(1, 6)}, 'sover': {'k': 1, 'ogon': 'stangda'}}
EXTRA = {'ko': {'sover-oga': {'k': 1, 'ogon': 'ett'}}, 'lamm': {'ga-1': {'steg': 1}, 'ga-2': {'steg': -1}}, 'gris': {}}
os.makedirs(UT, exist_ok=True); prov = []
for n in ['ko', 'gris', 'lamm']:
    rig, L = rigg(n)
    mark = max(L[d].getbbox()[3] for d in rig['lager'] if d.startswith('ben'))   # hovarna = marken
    MARK[n] = mark; DY[n] = mark - L['body'].getbbox()[3] - 3   # kroppen vilar på marken
    alla = {**LAGEN, **EXTRA[n]}; bilder = {namn: bild(n, rig, L, **o) for namn, o in alla.items()}
    ruta = [min(b.getbbox()[i] for b in bilder.values()) if i < 2 else max(b.getbbox()[i] for b in bilder.values()) for i in range(4)]
    ruta[3] = mark + 8   # foten: alla rutor slutar 8 px under marken (hovarnas vita kant)
    for namn, b in bilder.items(): b.crop(ruta).save(f'{UT}/{n}-{namn}.png')
    H = ruta[3] - ruta[1]; json.dump({'H': H, 'star': ruta[3] - bilder['star'].getbbox()[1], 'sank': 8 / H, 'lagen': list(bilder)}, open(f'{UT}/{n}.json', 'w'))
    prov.append((n, [bilder[x].crop(ruta) for x in ['star', 'ligg-2', 'ligg-4', 'sover', 'gasp']]))
# provarket: stå → ligga för varje djur, på kvällsblå botten med en gräsrand
W = 5 * 420; ark = Image.new('RGB', (W, 3 * 380 + 20), '#2F3A6B'); q = ImageDraw.Draw(ark)
for r, (n, bs) in enumerate(prov):
    for k, b in enumerate(bs):
        s = 360 / max(b.size); bb = b.resize((int(b.width * s), int(b.height * s))); x, y = 20 + k * 420, 20 + r * 380
        q.rectangle((x - 10, y + 360 - 6, x + 400, y + 372), fill='#3E5A3A'); ark.paste(bb, (x + (400 - bb.width) // 2, y + 360 - bb.height), bb)
ark.save(f'{UT}/prov.jpg', quality=88); print(f'{UT}/prov.jpg', DY)
