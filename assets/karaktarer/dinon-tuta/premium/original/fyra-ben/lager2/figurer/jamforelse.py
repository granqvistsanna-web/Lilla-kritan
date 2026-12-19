# Jämförelsebild: hjälten och de tre nya som stillbilder (lagren på varandra, ansikte i enkel kod), siluetterna i grått,
# och tagningarna per figur numrerade. python3 jamforelse.py  ->  jamforelse.jpg
import glob, os, json, numpy as np
from PIL import Image, ImageDraw, ImageFont
import klipp
BG = (222, 232, 214); FIG = ['syskon-1', 'syskon-2', 'mamma']; NAMN = {'hjalten': 'hjälten', 'syskon-1': 'syskon-1 (gul, rund)', 'syskon-2': 'syskon-2 (blå, smal)', 'mamma': 'mamma (lila, vuxen)'}
K = {'hjalten': 1.0, 'syskon-1': 1.0, 'syskon-2': 1.0, 'mamma': 1.6}       # storlek i scenen mot hjälten (mamma 1,6 som i riggen)
def font(s):
    for f in ['/System/Library/Fonts/Supplemental/Arial Bold.ttf', '/System/Library/Fonts/Helvetica.ttc']:
        if os.path.exists(f): return ImageFont.truetype(f, s)
    return ImageFont.load_default()
def hjalte():
    ut = Image.new('RGBA', (klipp.W, klipp.H), (0, 0, 0, 0)); L = lambda n: Image.open('../' + n + '.png').convert('RGBA')
    ut.alpha_composite(L('svans')); bf = L('ben-bort-fram'); ut.alpha_composite(bf)
    c = bf.crop(bf.getbbox()); b = bf.getbbox(); c = c.resize((round(c.width * .88), round(c.height * .88)))
    ut.alpha_composite(c, (round(721 + (b[0] - 532) * .88), round(566 + (b[1] - 560) * .88)))
    for n in ['ben-nara-fram', 'ben-nara-bak', 'kropp', 'huvud']: ut.alpha_composite(L(n))
    d = ImageDraw.Draw(ut)
    for x, y, rx, ry in [[401, 175, 10, 14.5], [497, 198, 13, 18]]:
        d.ellipse([x - rx, y - ry, x + rx, y + ry], fill=(55, 30, 34, 255)); d.ellipse([x + rx * .1, y - ry * .6, x + rx * .6, y - ry * .15], fill=(255, 255, 255, 255))
    d.line([378, 256, 391, 265, 404, 270, 418, 266, 432, 258], fill=(110, 40, 55, 255), width=4, joint='curve'); return ut
bilder = {'hjalten': hjalte(), **{f: Image.open(f + '/prov.png').convert('RGBA') for f in FIG}}
def ruta(im, k, h=470, sil=False):
    """figuren beskuren, skalad med k, stående på samma marklinje"""
    b = im.getbbox(); c = im.crop(b); s = 0.62 * k; c = c.resize((round(c.width * s), round(c.height * s)), Image.LANCZOS)
    if sil: a = np.array(c); a[..., :3] = 70; c = Image.fromarray(a)
    return c
rad1 = [ruta(bilder[n], K[n]) for n in bilder]; rad2 = [ruta(bilder[n], K[n] * 0.45, sil=True) for n in bilder]
# tagningarna
tag = {f: sorted(glob.glob(f + '/original/*.jpg')) for f in FIG}
TW = 300; ant = max(len(v) for v in tag.values())
Wd = 60 + sum(c.width + 70 for c in rad1); Hd = 90 + max(c.height for c in rad1) + 60 + max(c.height for c in rad2) + 60 + len(FIG) * (150 + 46) + 30
ut = Image.new('RGB', (max(Wd, 180 + ant * (TW + 14)), Hd), BG); d = ImageDraw.Draw(ut); F = font(26); f2 = font(19)
d.text((30, 20), 'DA-1-familjen: egna lager (19/12). Ben är hjältens, omfärgade; ansiktet ritas i riggen.', fill=(50, 60, 50), font=F)
y0 = 80 + max(c.height for c in rad1); x = 50
for n, c in zip(bilder, rad1):
    ut.paste(c, (x, y0 - c.height), c); d.text((x + 10, y0 + 8), NAMN[n], fill=(50, 60, 50), font=f2); x += c.width + 70
d.rectangle([0, y0 - 2, ut.width, y0], fill=(160, 190, 150))
y1 = y0 + 50 + max(c.height for c in rad2); x = 50; d.text((30, y0 + 40), 'Siluetter (lätta att skilja åt utan färg?)', fill=(90, 100, 90), font=f2)
for c in rad2: ut.paste(c, (x, y1 - c.height), c); x += c.width + 60
y = y1 + 40
for f in FIG:
    m = json.load(open(f + '/matt.json')); vald = set(m['kalla'].values())
    d.text((30, y), f, fill=(50, 60, 50), font=F); y += 40; x = 30
    for i, t in enumerate(tag[f]):
        im = Image.open(t).convert('RGB'); im.thumbnail((TW, 150)); ut.paste(im, (x, y))
        namn = os.path.basename(t).replace('-sanna', '').replace('.jpg', ''); v = os.path.basename(t) in vald
        d.rectangle([x, y, x + im.width - 1, y + im.height - 1], outline=(40, 140, 60) if v else (190, 190, 190), width=4 if v else 1)
        d.text((x + 6, y + 4), f'{i + 1}  {namn}' + ('  VALD' if v else ''), fill=(30, 110, 50) if v else (90, 90, 90), font=f2); x += TW + 14
    y += 156
ut.save('jamforelse.jpg', quality=90); print(ut.size)
