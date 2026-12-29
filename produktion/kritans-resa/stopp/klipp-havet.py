#!/usr/bin/env python3
"""120: lägger havets lager (revväggen, godkänt 2026-12-25), dockorna och fikans tre saker i media/ som havet-*.png och havet.jpg (python3 klipp-havet.py).
Källa: avsnitt/120-bussen-till-havet/lager/ (klipp.py), dockor/ och fika/underlag/. Dockornas delar beskärs, och var de ligger i riggen skrivs till src/hav-rutor.json.
Varje fil får ett eget mått (en px bredare om det behövs): lika stora bilder kan byta plats i en rendering (verktyg/egna-matt.py). De andra resornas bilder rörs inte.
Höjderna är ca 1,2 gånger den största i bussprovet (buss-prov.py). Det som också står långt bort får en liten kopia (-liten):
en bild som ritas under halva sin storlek kan bytas ut mot en annan i en hel rendering (README.md, fallgropen 23/12)."""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageEnhance, ImageFilter
R = Path(__file__).resolve().parents[3]; L = R / 'avsnitt/120-bussen-till-havet/lager'; M = Path(__file__).parent / 'media'
# lager: höjd i media (None = som den är klippt), höjd på den lilla kopian
HOJD = {'revvagg': (900, 230), 'fjarran-1': (230, None), 'fjarran-2': (240, None),
        'korall-rosa': (640, None), 'korall-orange': (340, None), 'svamp-gul': (190, None), 'korall-kupol': (110, None),
        'gras-hogt': (800, None), 'gras-1': (630, None), 'gras-2': (400, None), 'gras-knippe': (165, None),
        'sten-rund': (None, 85), 'sten-lag': (None, None),
        'grupp-stor': (420, None), 'grupp-mellan': (245, 125), 'grupp-liten': (165, 95),
        'fram-gras-teal': (500, None), 'fram-ror-rosa': (450, None), 'fram-gras-gron': (480, None), 'fram-kupol': (230, None)}
SEDDA = {Image.open(f).size for f in M.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('havet')}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(9) for b in range(9)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); print(ut, im.size)
def dis(im, t, farg=(140, 216, 216)):
    """dis: det som är långt bort dras mot vattnets ton (som i buss-prov.py)"""
    r = np.asarray(im).astype(float); r[..., :3] = r[..., :3] * (1 - t) + np.array(farg) * t; return Image.fromarray(r.clip(0, 255).astype('uint8'))
def nara(im):
    """stora former nära kameran: lite djupare färg, lite oskarpa"""
    p = Image.new('RGBA', (im.width + 24, im.height + 24)); p.paste(ImageEnhance.Brightness(ImageEnhance.Color(im).enhance(1.08)).enhance(.9), (12, 12)); return p.filter(ImageFilter.GaussianBlur(3))
FJARR = {'fjarran-1': (.74, (104, 198, 203)), 'fjarran-2': (.52, (104, 198, 203))}
for k, (h, liten) in HOJD.items():
    im = Image.open(L / f'{k}.png').convert('RGBA')
    if k in FJARR: im = dis(im, *FJARR[k])
    if k.startswith('fram-'): im = nara(im)
    spara(im, h, f'havet-{k}.png')
    if liten: spara(im if k == 'sten-rund' else dis(im, .33), liten, f'havet-{k}-liten.png')          # de små står långt bort, utom stenen
# vattnet och sanden i samma mått, så att de ligger kant i kant. De bleka reven (fjarran) ritas mellan dem.
B = (2048, 1162)
Image.open(L / 'havet.jpg').convert('RGB').resize(B, Image.LANCZOS).save(M / 'havet.jpg', quality=93); print('havet.jpg', B)
Image.open(L / 'havet-sand.png').convert('RGBA').resize(B, Image.LANCZOS).save(M / 'havet-sand.png', optimize=True); print('havet-sand.png', B)
spara(dis(Image.open(L / 'revvagg.png').convert('RGBA'), .14), 640, 'havet-revvagg-dis.png')
# fikans saker, till fönstret, slutet och pausen
U = L.parent / 'fika/underlag'
for f, h, ut in ((U / 'snacka.png', 600, 'snacka'), (U / 'snacka.png', 150, 'snacka-liten'), (L / 'sjogras-fika.png', 780, 'sjogras-fika'), (L / 'sjogras-fika.png', 330, 'sjogras-liten'),
                 (L / 'korall-orange.png', 548, 'korall-fika'), (U / 'fisk-gul.png', 200, 'fisk-gul'), (U / 'fisk-bla.png', 180, 'fisk-bla'), (U / 'fisk-gul.png', 60, 'fisk-gul-liten'), (U / 'fisk-bla.png', 55, 'fisk-bla-liten')):
    spara(Image.open(f).convert('RGBA'), h, f'havet-{ut}.png')
# långt bort (Sanna 29/12: fiskar "in the far back, just like hints" och en ubåt): utan vit kant och i vattnets ton
def utan_kant(im, px):
    r = np.asarray(im.convert('RGBA')).copy(); r[..., 3] = np.asarray(Image.fromarray(r[..., 3]).filter(ImageFilter.MinFilter(2 * px + 1)).filter(ImageFilter.GaussianBlur(1.2))); return Image.fromarray(r)
for f in ('gul', 'bla'): im = utan_kant(Image.open(U / f'fisk-{f}.png'), 14); spara(dis(im.crop(im.getbbox()), .5, (104, 198, 203)), 70, f'havet-fisk-{f}-langt.png')
from scipy import ndimage as nd
def ubat():
    """070:s ubåt: den vita kanten bort, turkost blir gult (syns mot vattnet), de gula ringarna blir korallröda, ljust glas, vänd åt vänster"""
    r = np.asarray(Image.open(R / 'avsnitt/070-turkosa-ubaten/scener/lager/ubat/original/ubat-gul.png').convert('RGBA')).astype(float); a = r[..., 3]; rgb = r[..., :3]
    vit = (rgb.min(2) > 150) | (a < 128); lab, _ = nd.label(np.pad(vit, 1, constant_values=True)); ute = (lab == lab[0, 0])[1:-1, 1:-1]; ute = nd.binary_dilation(ute, iterations=1)
    inne = ~ute; lab, n = nd.label(inne); inne = np.isin(lab, 1 + np.nonzero(nd.sum(inne, lab, range(1, n + 1)) > 900)[0]); hal = nd.binary_fill_holes(inne) & (a < 128); hal = nd.binary_dilation(hal, iterations=5) & nd.binary_fill_holes(inne)
    h = np.asarray(Image.fromarray(rgb.astype('uint8')).convert('HSV')) / 255.; tur = ((h[..., 0] > .36) & (h[..., 0] < .62))[..., None]; v, m = h[..., 2:], h[..., 1:2]
    gul = np.array([255, 206, 92.]) * np.clip((v / .8) ** .55, 0, 1.03); gul = gul + (255 - gul) * np.clip(.45 - m, 0, .45)          # ljusstrimman blir ljusgul
    rod = np.array([240, 116, 98.]) * np.clip(v, 0, 1); ut = np.where(tur, gul, np.where(m > .35, rod, rgb)); ut[hal] = (226, 247, 246)
    al = nd.gaussian_filter((inne | hal).astype(float), 1.1) * 255; im = Image.fromarray(np.dstack([ut, al]).clip(0, 255).astype('uint8')); return im.crop(im.getbbox()).transpose(Image.FLIP_LEFT_RIGHT)
spara(dis(ubat(), .16, (104, 198, 203)), 210, 'havet-ubat-langt.png')
# dockorna: delens ruta i riggens px (1024). Skalan så att de aldrig ritas under halva storleken; -liten till slutet
rutor = {}
for djur, sk, sl in (('krabba', .8, .3), ('skoldpadda', 1, .34), ('blackfisk', 1, .36), ('delfin', 1, .44)):
    rutor[djur] = {}
    for f in sorted((L.parent / f'dockor/{djur}/cut').glob('*.png')):
        im = Image.open(f).convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); d = f.stem[len(djur) + 1:]; rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
        for namn, k in ((djur, sk), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'havet-{namn}-{d}.png')
(Path(__file__).parent / 'src/hav-rutor.json').write_text(json.dumps(rutor) + '\n')
