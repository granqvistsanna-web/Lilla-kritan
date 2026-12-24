#!/usr/bin/env python3
"""Planskissen över den långa dalen: de riktiga lagren på rad, med de tre banden utmärkta. Samma lägen (KULLAR m.m.) som i dal.js.
Avstånden längs dalen är hoptryckta (100 px/m), så att allt får plats; sakerna har den storlek de får i bild. -> stills/dal-skiss.jpg. Kör: python3 skiss.py"""
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFont
from scipy import ndimage
P = Path(__file__).parent; L = P / 'langa-dalen/v3-lager'; K = P / '../stenar-till-frukten/kritig'; ST = P / 'v3-prov/stills'
Z0, Z1, S, H = -12.5, 55, 100, 1080; W = round((Z1 - Z0) * S); HOR, F = .449, 1.866; px = lambda z: round((z - Z0) * S); fot = lambda x: HOR + .421 * 9.597 / (9.597 + x); ppm = lambda x: 210 * 9.597 / (9.597 + x)
def ljus(m):   # samma filter som sidan (&ljus)
    a = np.asarray(m.convert('RGBA'), float); c = a[..., :3]; g = (c * [.2126, .7152, .0722]).sum(-1, keepdims=True); c = ((g + (c - g) * 1.08) - 127.5) * 1.05 + 127.5; a[..., :3] = np.clip(c * 1.02, 0, 255); return Image.fromarray(a.astype(np.uint8))
las = lambda f: ljus(Image.open(f))
stills = np.stack([np.asarray(Image.open(ST / f'{i}.jpg').convert('RGB'), float) for i in range(5)]); rad = np.median(stills.transpose(1, 0, 2, 3).reshape(H, -1, 3), 1)
bild = Image.fromarray(np.repeat(rad[:, None], W, 1).clip(0, 255).astype(np.uint8)).convert('RGBA'); hy = round(HOR * H)
him = np.asarray(Image.open(ST / '4.jpg').convert('RGB').crop((0, 0, 1920, 350)).resize((W, 350)), float); u = np.clip((350 - np.arange(350)) / 120, 0, 1)[:, None, None]; a = np.asarray(bild, float).copy(); a[340:hy, :, :3] = a[340, 0, :3]; a[:350, :, :3] = him * u + a[340, 0, :3] * (1 - u); bild = Image.fromarray(a.astype(np.uint8))
def lagg(m, z, y, b):   # mitten z, foten y (andel), bredden i px
    m = m.resize((round(b), round(m.height * b / m.width)), Image.LANCZOS); bild.alpha_composite(m, (max(0, px(z) - m.width // 2), max(0, round(y * H) - m.height))) if px(z) - m.width // 2 >= 0 else bild.alpha_composite(m.crop((m.width // 2 - px(z), 0, m.width, m.height)), (0, round(y * H) - m.height))
band = las(L / 'band.png'); k = 1920 / 3168; band = band.resize((round(band.width * k), round(band.height * k)), Image.LANCZOS); x = 0
while x < W: bild.alpha_composite(band.crop((0, 0, min(band.width, W - x), band.height)), (x, hy - band.height)); x += band.width
import re; KULLAR = [(f, float(z), float(x), float(h)) for f, z, x, h in re.findall(r"\['(kulle-\w+)', ([-\d.]+), ([\d.]+), ([\d.]+)\]", (P / 'dal.js').read_text())]
for f, z, x, h in KULLAR:
    m = las(L / f'{f}.png'); lagg(m, z, fot(x) + .008, h * ppm(x) * m.width / m.height)
m = las(L / 'damm.png'); lagg(m, 15, fot(4) + .01, ppm(4) * m.width / m.height)
spar = las(L / 'spar.png')
for i in range(5, -1, -1):
    x = 3.3 + 4.4 * i; b = 1.7 * ppm(x); y0, y1 = fot(x + 2.3), fot(max(-1, x - 2.3)); s = spar.resize((round(b), max(6, round((y1 - y0) * H)))); bild.alpha_composite(s, (px(38.5 + .16 * x) + round((1 if i % 2 else -1) * .95 * ppm(x)) - s.width // 2, round(y0 * H)))
m = las(K / 'palm.png'); lagg(m, 6, fot(1.7), 3.8 * ppm(1.7) * m.width / m.height)
fr = np.random.default_rng(4)
for i in range(120):
    z, x = fr.uniform(Z0 + .5, Z1 - .5), fr.uniform(-1.6, 9) if i % 3 else fr.uniform(-1.8, -1.2); t = las(K / f'gras-{1 + i % 6}.png'); h = fr.uniform(.22, .36) * ppm(x); lagg(t, z, fot(x), h * t.width / t.height)
def dino(i, x0, x1):   # ur stillbilden: allt som inte är grönt, största sammanhängande delen
    c = stills[i][560:965, x0:x1]; m = ndimage.binary_fill_holes(ndimage.binary_opening(c[..., 0] - c[..., 1] > 28, iterations=2)); lab, n = ndimage.label(m); m = lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, n + 1))); m = ndimage.binary_dilation(m, iterations=2)
    return Image.fromarray(np.dstack([c, ndimage.gaussian_filter(m.astype(float), .8) * 255]).astype(np.uint8))
for i, x0, x1, z in ((0, 1130, 1600, -1.2), (0, 640, 1040, -6), (4, 170, 640, 24.5), (4, 1450, 1840, 33)): bild.alpha_composite(dino(i, x0, x1), (px(z) - (x1 - x0) // 2, 560))
# banden
TOPP, NED = 150, 130; ut = Image.new('RGB', (W, H + TOPP + NED), (255, 251, 242)); ut.paste(bild.convert('RGB'), (0, TOPP)); d = ImageDraw.Draw(ut, 'RGBA'); ty = lambda n: ImageFont.truetype(str(P / '../../kritans-resa/nalle-flow/intro/media/Fredoka-Bold.ttf'), n); mork = (62, 58, 52)
BAND = [(.33, HOR, (74, 118, 128), 'Långt bort: horisonten är rak'), (HOR + .012, .70, (232, 132, 60), 'Mellanplanet: låga kullar i grupper, öppet emellan'), (.725, .985, (196, 70, 108), 'Gångremsan: helt plan, här går dinorna')]
for y0, y1, f, t in BAND:
    a, b = TOPP + y0 * H, TOPP + y1 * H; d.rectangle((0, a, 26, b), fill=f); d.rectangle((W - 26, a, W, b), fill=f)
    if y0 > .7: [d.line((x, a, x + 34, a), fill=(*f, 210), width=5) for x in range(30, W - 30, 62)]
    tw = d.textlength(t, font=ty(46)); x = 60 if y0 > .7 else W - tw - 100; yy = b - 78 if y0 > .7 else a + 14 if y0 > .4 else TOPP + 150
    d.rounded_rectangle((x - 24, yy - 6, x + tw + 24, yy + 62), 34, fill=(255, 251, 242, 235)); d.text((x, yy), t, font=ty(46), fill=f)
for z, t in ((-4, 'Skogsbrynet'), (6, 'Stora ängen, öppet'), (16, 'Dammen'), (28, 'Grottan i kullen'), (38.5, 'Jättarnas stig, öppet'), (47.5, 'Stenbacken')): d.text((px(z), 78), t, font=ty(58), fill=mork, anchor='mm')
d.text((W / 2, H + TOPP + NED / 2), 'När kameran följer dinorna:  gångremsan glider i full fart,  kullarna i knappt halva farten,  horisonten nästan inte alls', font=ty(50), fill=mork, anchor='mm')
ut.save(P / 'stills/dal-skiss.jpg', quality=90); print(ut.size)
