#!/usr/bin/env python3
"""122: lägger hagens lager, dockorna och fikans tre saker i media/ som hagen-*.png och hagen.jpg (python3 klipp-hagen.py), som klipp-havet.py.
Källa: avsnitt/122-bussen-till-hagen/lager/ (klipp.py) och dockor/ (bygg.py). Dockornas delar beskärs; var de ligger i riggen skrivs till src/hag-rutor.json,
och lagrens namn och bredd/höjd till src/hag_bilder.rs. Varje fil får ett eget mått (README.md, fallgropen 23/12), och det som ritas litet får en egen kopia (-liten)."""
import json
from pathlib import Path
import numpy as np
from PIL import Image
R = Path(__file__).resolve().parents[3]; A = R / 'avsnitt/122-bussen-till-hagen'; L = A / 'lager'; M = Path(__file__).parent / 'media'; S = Path(__file__).parent / 'src'
# konstant: (fil, höjd i media, dis mot himlens ton)
LAGER = {'TRAD': ('trad', 900, 0), 'TRAD_LITEN': ('trad', 330, .3), 'BUSKE': ('buske', 640, 0), 'BUSKE_LITEN': ('buske', 110, .3),
         'STANGSEL': ('stangsel', 360, 0), 'STANGSEL_KORT': ('stangsel-kort', 420, 0), 'STANGSEL_LITEN': ('stangsel', 105, .3),
         'DAMM': ('damm', 260, 0), 'VASS': ('vass', 330, 0), 'NACKROS': ('nackros', 150, 0), 'GRAS': ('gras', 420, 0), 'GRAS_BLOM': ('gras-blom', 420, 0),
         'KLOVER': ('klover', 110, 0), 'KLOVER_LITEN': ('klover', 48, 0), 'TUVA_BLOM': ('tuva-blom', 160, 0), 'TUVA_LAG': ('tuva-lag', 90, 0), 'PINNE': ('pinne', 200, 0),
         'GRAS_FIKA': ('gras-fika', 640, 0), 'DAMM_FIKA': ('damm-fika', 660, 0), 'APPLE': (R / 'assets/rekvisita/applet-rott/cut/applet-rott-v3-tunn.png', 160, 0), 'APPLE_FIKA': (R / 'assets/rekvisita/applet-rott/cut/applet-rott-v3-tunn.png', None, 0)}
SEDDA = {Image.open(f).size for f in M.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('hagen')}
rader = []
def spara(im, h, ut, konst=None):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    bh = im.width / im.height
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(9) for b in range(9)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); print(ut, im.size)
    if konst: rader.append(f'pub const {konst}: Bild = ("{ut}", {bh:.4});')
def dis(im, t, farg=(196, 226, 214)):
    r = np.asarray(im).astype(float); r[..., :3] = r[..., :3] * (1 - t) + np.array(farg) * t; return Image.fromarray(r.clip(0, 255).astype('uint8'))
for konst, (fil, h, t) in LAGER.items():
    im = Image.open(fil if isinstance(fil, Path) else L / f'{fil}.png').convert('RGBA'); im = dis(im, t) if t else im
    spara(im, h, f"hagen-{konst.lower().replace('_', '-')}.png", konst)
a = np.asarray(Image.open(LAGER['APPLE'][0]).convert('RGBA')).copy(); from scipy import ndimage as nd; k = nd.binary_dilation((a[..., :3].min(2) > 170) | (a[..., 3] < 128), iterations=2); inne = nd.binary_erosion(a[..., 3] > 128, iterations=round(a.shape[0] * .035))
a[..., 3] = np.where(k & ~inne, 0, a[..., 3]); spara(Image.fromarray(a), 160, 'hagen-apple-utan.png', 'APPLE_UTAN')          # som hänger i trädet, utan vit kant
for i in range(3): spara(Image.open(L / f'moln-{i + 1}.png').convert('RGBA'), 260, f'hagen-moln-{i + 1}.png', f'MOLN{i + 1}')
B = (2060, 1159); Image.open(L / 'hagen.jpg').convert('RGB').resize(B, Image.LANCZOS).save(M / 'hagen.jpg', quality=93); print('hagen.jpg', B)
rader.append('pub const MOLN: [Bild; 3] = [MOLN1, MOLN2, MOLN3];')
(S / 'hag_bilder.rs').write_text('// skriven av ../klipp-hagen.py\n' + '\n'.join(rader) + '\n')
# dockorna: delens ruta i riggens px (1024); -liten till slutet och fikan
rutor = {}
for djur, sk, sl in (('hast', 1, .42), ('anka', .8, .3), ('hund', .9, .3), ('get', 1, .36)):
    rutor[djur] = {}
    for f in sorted((A / f'dockor/{djur}/cut').glob('*.png')):
        im = Image.open(f).convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); d = f.stem[len(djur) + 1:]; rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
        for namn, k in ((djur, sk), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'hagen-{namn}-{d}.png')
(S / 'hag-rutor.json').write_text(json.dumps(rutor) + '\n')

# fikans konturer: dammens rand är en slät oval, vassen och näckrosen är detaljstreck (px i damm-fika.png halverad, k till hagen-damm-fika.png)
import subprocess, math, re, tempfile
F = R / 'produktion/kritans-resa/nalle-flow/fika/data'; K = R / 'verktyg/kontur.py'
for n, v in (('gras', []), ('damm', ['--rund', '16'])):          # 60 px luft runt bilden, annars plattar --rund till nederkanten
    im = Image.open(M / f'hagen-{n}-fika.png'); luft = Image.new('RGBA', (im.width + 120, im.height + 120)); luft.paste(im, (60, 60)); tmp = Path(tempfile.gettempdir()) / f'hagen-{n}-luft.png'; luft.save(tmp); ut = F / f'form-{n}-kontur.json'
    subprocess.run(['python3', K, tmp, ut, *v], check=True, stdout=subprocess.DEVNULL); tmp.unlink(); d = json.load(open(ut))
    flytt = lambda xs: [round(x - 60, 1) for x in xs]
    d.update(d=re.sub(r'-?[\d.]+', lambda m: f'{float(m[0]) - 60:.1f}', d['d']), start=flytt(d['start']), bbox=flytt(d['bbox'][:2]) + d['bbox'][2:]); json.dump(d, open(ut, 'w'))
k = Image.open(M / 'hagen-damm-fika.png').width / 887
def streck(*p): return 'M ' + ' '.join(f'{x * k:.0f} {y * k:.0f}' + (' C' if i == 0 else '') for i, (x, y) in enumerate(p))
def kolv(x, y, a, b, v):
    """en vasskolv: avlång, lutad v grader, och stjälken ner till dammen"""
    c, s = math.cos(math.radians(v)), math.sin(math.radians(v)); r = lambda dx, dy: (x + dx * c - dy * s, y + dx * s + dy * c)
    return streck(r(0, b), r(-1.35 * a, b), r(-1.35 * a, -b), r(0, -b), r(1.35 * a, -b), r(1.35 * a, b), r(0, b))
d = json.load(open(F / 'form-damm-kontur.json'))
d['detaljer'] = [kolv(577, 95, 13, 39, -12), streck((585, 134), (592, 155), (597, 175), (600, 192)), kolv(655, 60, 13, 41, 8), streck((648, 101), (644, 130), (641, 160), (639, 188)), kolv(700, 110, 13, 37, 14), streck((691, 146), (687, 160), (684, 175), (682, 190)),
    streck((206, 322), (165, 318), (128, 326), (126, 348), (128, 366), (155, 368), (184, 356)), streck((164, 376), (200, 388), (262, 384), (282, 360), (292, 342), (282, 336), (273, 330)),
    streck((212, 338), (200, 315), (225, 318), (240, 300), (255, 318), (282, 318), (266, 340), (252, 354), (228, 354), (212, 338))]
json.dump(d, open(F / 'form-damm-kontur.json', 'w'))
