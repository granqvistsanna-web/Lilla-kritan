#!/usr/bin/env python3
"""Klistermärkenas sju bilder → media/marke-0..6.png: dagens sak, stor och ensam på plattan i dagens väggfärg, utan älgen
(Sanna 2026-12-26 om märkena i sången: "maybe item in same sticker will be easier to see" och "no elk in every sticker, focus on thing").
Sakerna är filmens egna bilder ur assets/rekvisita; papperet med hjärtat och skummet ritas här som i video.rs. Plattans färg lägger filmen under.
Kör sedan python3 ../../../verktyg/egna-matt.py media --forst vaggkorn.png (filmen läser media-matt/) och bygg om.
   python3 marken.py [--ark UT.jpg]    lager: (bild, bredd, mitt x, mitt y, vridning) i märkets mått 0–1"""
import math, os, sys
from PIL import Image, ImageDraw, ImageFilter
HAR = os.path.dirname(os.path.abspath(__file__)); REK = HAR + '/../../../assets/rekvisita/'
S = 1024

def papper():
    """tisdagens papper med tejp och det röda hjärtat (samma kurva som hjartat() i veckan.rs)"""
    im = Image.new('RGBA', (700, 800), (0, 0, 0, 0)); d = ImageDraw.Draw(im)
    ark = [(48, 72), (652, 82), (640, 760), (38, 768)]
    d.polygon([(x + 10, y + 14) for x, y in ark], fill=(122, 47, 30, 56)); d.polygon(ark, fill='#FFFEFA')
    d.rounded_rectangle((268, 36, 432, 100), 8, fill=(246, 220, 148, 235))
    k = 12.4; P = [(350 + k * 16 * math.sin(u) ** 3, 410 - k * (13 * math.cos(u) - 5 * math.cos(2 * u) - 2 * math.cos(3 * u) - math.cos(4 * u)) - 16) for u in (2 * math.pi * i / 200 for i in range(200))]
    d.polygon(P, fill='#D9402F'); q = Image.new('RGBA', im.size, (0, 0, 0, 0)); dq = ImageDraw.Draw(q)
    dq.polygon([(350 + (x - 350) * 0.8, 398 + (y - 398) * 0.8) for x, y in P], fill='#E04A37'); im.alpha_composite(q.filter(ImageFilter.GaussianBlur(5)))
    return im.rotate(-3, expand=True, resample=Image.BICUBIC)

def skum(bredd):
    """badkarets skum: tussar längs kanten, som tuss() i video.rs. Det ligger över kanten, så att det aldrig blir en glipa mot karet (Sanna 2026-12-28)"""
    im = Image.new('RGBA', (bredd, 210), (0, 0, 0, 0))
    for vit in (False, True):
        d = ImageDraw.Draw(im)
        for i in range(15):
            x = 80 + (bredd - 160) * i / 14; r = 40 + 26 * abs(math.sin(2.3 * i)); y = 112 - 0.3 * r
            for a, b, q in ((0, 0, 1), (-0.8, 0.25, 0.7), (0.8, 0.2, 0.75), (-0.35, -0.55, 0.65), (0.4, -0.5, 0.6)):
                rr = q * r + (0 if vit else 0.07 * r + 3); d.ellipse((x + a * r - rr, y + b * r - rr, x + a * r + rr, y + b * r + rr), fill='#fff' if vit else '#c4dfea')
    return im

M = [[('ryggsack/cut/ryggsack.png', 0.56, 0.50, 0.49, 0)],
     [(papper(), 0.60, 0.46, 0.47, 0), ('pensel/cut/pensel.png', 0.56, 0.62, 0.71, 28)],
     [('spade/cut/spade.png', 0.215, 0.50, 0.44, -10), ('media/sandhog.png', 0.74, 0.50, 0.77, 0)],
     [('tallrik/cut/tallrik.png', 0.76, 0.50, 0.63, 0), ('pannkakor/cut/pannkakor-trave.png', 0.60, 0.50, 0.47, 0)],
     [('radio/cut/radio.png', 0.68, 0.50, 0.49, 0)],
     [('badkar/cut/badkar-bla-kran-tunn.png', 0.80, 0.50, 0.58, 0), (skum(1080), 0.70, 0.50, 0.468, 0), ('badanka/cut/badanka.png', 0.27, 0.29, 0.335, 0)],
     [('golvkudde/cut/golvkudde.png', 0.80, 0.50, 0.52, 0)]]
SKUGGA = [0.81, None, 0.86, 0.78, 0.78, 0.84, 0.675]   # sakens skugga på plattan: mittens höjd (papperet sitter på väggen och har ingen)
for i, lager in enumerate(M):
    im = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    if SKUGGA[i]: sk = Image.new('RGBA', (S, S), (0, 0, 0, 0)); ImageDraw.Draw(sk).ellipse((0.2 * S, (SKUGGA[i] - 0.035) * S, 0.8 * S, (SKUGGA[i] + 0.035) * S), fill=(0, 0, 0, 46)); im.alpha_composite(sk.filter(ImageFilter.GaussianBlur(10)))
    for bild, bredd, sx, sy, v in lager:
        s = bild if isinstance(bild, Image.Image) else Image.open((HAR + '/' if bild.startswith('media/') else REK) + bild).convert('RGBA'); s = s.crop(s.getbbox()); w = int(bredd * S); s = s.resize((w, round(s.height * w / s.width)), Image.LANCZOS)
        if v: s = s.rotate(v, expand=True, resample=Image.BICUBIC)
        im.alpha_composite(s, (round(sx * S - s.width / 2), round(sy * S - s.height / 2)))
    m = Image.new('L', (2048, 2048)); ImageDraw.Draw(m).ellipse((0, 0, 2047, 2047), fill=255); m = m.resize((512, 512), Image.LANCZOS)
    im = im.resize((512, 512), Image.LANCZOS); a = im.getchannel('A'); im.putalpha(Image.composite(a, Image.new('L', (512, 512)), m)); im.save(f'{HAR}/media/marke-{i}.png')
if '--ark' in sys.argv:   # alla sju på ett ark: stora, och i sångens storlek på en telefon
    ut = sys.argv[sys.argv.index('--ark') + 1]; FARG = ['#F2B53A', '#F07A5F', '#5DB85C', '#2A8C7A', '#3F6EA6', '#8A6BBE', '#D9534A']
    ark = Image.new('RGB', (7 * 270, 270 + 130), '#FAF8F2'); d = ImageDraw.Draw(ark)
    for i in range(7):
        im = Image.open(f'{HAR}/media/marke-{i}.png')
        for dd, (px, py) in ((256, (i * 270 + 7, 7)), (96, (i * 270 + 87, 287))):
            d.ellipse((px - dd * 0.03, py - dd * 0.03, px + dd * 1.03, py + dd * 1.03), fill='#fff'); d.ellipse((px, py, px + dd, py + dd), fill=FARG[i]); q = im.resize((dd, dd), Image.LANCZOS); ark.paste(q, (px, py), q)
    ark.save(ut, quality=90)
