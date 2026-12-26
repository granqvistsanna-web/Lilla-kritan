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
LAGER = {'TRAD': ('trad', 900, 0), 'TRAD_LITEN': ('trad', 330, .3), 'BUSKE': ('buske', 880, 0), 'BUSKE_REN': ('buske-ren', 700, 0), 'BUSKE_LITEN': ('buske', 110, .3),
         'STANGSEL': ('stangsel', 360, 0), 'STANGSEL_KORT': ('stangsel-kort', 320, 0), 'STANGSEL_LITEN': ('stangsel', 105, .3),
         'DAMM': ('damm', 520, 0), 'VASS': ('vass', 640, 0), 'NACKROS': ('nackros', 150, 0), 'GRAS': ('gras', 540, 0), 'GRAS_BLOM': ('gras-blom', 600, 0),
         'KLOVER': ('klover', 110, 0), 'KLOVER_LITEN': ('klover', 48, 0), 'TUVA_BLOM': ('tuva-blom', 260, 0), 'TUVA_LAG': ('tuva-lag', 90, 0), 'PINNE': ('pinne', 200, 0),
         'GRAS_FIKA': ('gras-fika', 640, 0), 'DAMM_FIKA': ('damm-fika', 660, 0), 'APPLE': (R / 'assets/rekvisita/applet-rott/cut/applet-rott-v3-tunn.png', 160, 0)}
# de gröna tonerna (Sanna 26/12: "a bit more contrast, very much same shade of green"): ängen, buskarna, gräset och kronan låg alla på nyans 80–84 och ljushet ca 50.
# Kronan djupast och varm, buskarna kallare och mörka, gräset och tuvorna friskt gulgröna. (nyans i grader, mättnad ×, ljushet ×)
# Sedan rita.py (26/12) har allt utom trädet sina slutliga färger redan i lager/.
TON = {'trad': (12, 1.22, .84)}
def ton(im, dh, ks, kl):
    """bara det gröna: blommor, stam, äpplen och vass-kolvar rörs inte"""
    hsv = np.asarray(im.convert('RGB').convert('HSV')).astype(float); h = hsv[..., 0] * 360 / 255
    w = np.clip((h - 50) / 15, 0, 1) * np.clip((170 - h) / 15, 0, 1) * np.clip((hsv[..., 1] - 25) / 30, 0, 1)
    hsv[..., 0] += dh * 255 / 360 * w; hsv[..., 1] *= 1 + (ks - 1) * w; hsv[..., 2] *= 1 + (kl - 1) * w
    ut = Image.fromarray(hsv.clip(0, 255).astype('uint8'), 'HSV').convert('RGB').convert('RGBA'); ut.putalpha(im.getchannel('A')); return ut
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
    im = Image.open(fil if isinstance(fil, Path) else L / f'{fil}.png').convert('RGBA'); im = ton(im, *TON[fil]) if fil in TON else im; im = dis(im, t) if t else im
    spara(im, h, f"hagen-{konst.lower().replace('_', '-')}.png", konst)
a = np.asarray(Image.open(LAGER['APPLE'][0]).convert('RGBA')).copy(); from scipy import ndimage as nd; k = nd.binary_dilation((a[..., :3].min(2) > 170) | (a[..., 3] < 128), iterations=2); inne = nd.binary_erosion(a[..., 3] > 128, iterations=round(a.shape[0] * .035))
a[..., 3] = np.where(k & ~inne, 0, a[..., 3]); spara(Image.fromarray(a), 160, 'hagen-apple-utan.png', 'APPLE_UTAN')          # som hänger i trädet, utan vit kant
for i in range(3): spara(Image.open(L / f'moln-{i + 1}.png').convert('RGBA'), 260, f'hagen-moln-{i + 1}.png', f'MOLN{i + 1}')
B = (2060, 1159); Image.open(L / 'hagen.jpg').convert('RGB').resize(B, Image.LANCZOS).save(M / 'hagen.jpg', quality=93); print('hagen.jpg', B)
rader.append('pub const MOLN: [Bild; 3] = [MOLN1, MOLN2, MOLN3];')
# äpplena i trädet (px i hagen-trad.png, från vänster): fikan låter dem poppa ett i taget
t = np.asarray(Image.open(M / 'hagen-trad.png').convert('RGBA')).astype(int); lab, n = nd.label(nd.binary_opening((t[..., 0] > 170) & (t[..., 1] < 90) & (t[..., 2] < 90) & (t[..., 3] > 200), iterations=3))
APPLEN = sorted([round(float(xs.mean()), 1), round(float(ys.mean()), 1), round(float(np.ptp(xs) + np.ptp(ys)) / 4 + 2, 1)] for ys, xs in (np.nonzero(lab == i) for i in range(1, n + 1)) if len(ys) > 400)
rader.append(f'pub const TRAD_PX: [f64; 2] = [{t.shape[1]}., {t.shape[0]}.];'); rader.append(f'pub const APPLEN: &[[f64; 3]] = &{json.dumps(APPLEN)};')
(S / 'hag_bilder.rs').write_text('// skriven av ../klipp-hagen.py\n' + '\n'.join(rader) + '\n')
# dockorna: delens ruta i riggens px (1024); -liten till slutet och fikan
rutor = {}
def utan_kant(im):
    """delen utan sin vita kant (-utan): det vita som hänger ihop med utsidan tas bort. Kritlinjen stänger in färgen, och det krämvita har blått högst 230 (ark_ur_forlaga.py).
    Scenen lägger hela dockans vita kant under delarna, så att kanten bara syns runt djuret och inte mitt i kroppen (Sanna 26/12: "make sure assets look integrated")"""
    a = np.pad(np.asarray(im), ((1, 1), (1, 1), (0, 0))); lab, _ = nd.label((a[..., :3].min(2) > 236) | (a[..., 3] < 128)); kvar = nd.binary_erosion(lab != lab[0, 0])
    a[..., 3] = a[..., 3] * nd.gaussian_filter(kvar.astype(float), .7); return Image.fromarray(a[1:-1, 1:-1])
for djur, sk, sl in (('hast', 1, .42), ('anka', .8, .3), ('hund', .9, .3), ('get', 1, .36)):
    rutor[djur] = {}
    for f in sorted((A / f'dockor/{djur}/cut').glob('*.png')):
        im = Image.open(f).convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); d = f.stem[len(djur) + 1:]; rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
        for namn, k in ((djur, sk), (f'{djur}liten', sl)):
            for q, b in (('', im), ('-utan', utan_kant(im))): spara(b.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'hagen-{namn}-{d}{q}.png')
(S / 'hag-rutor.json').write_text(json.dumps(rutor) + '\n')

# fikans konturer: dammens rand är en slät oval, vassen och näckrosen är detaljstreck (px i damm-fika.png halverad, k till hagen-damm-fika.png)
import subprocess, math, re, tempfile
F = R / 'produktion/kritans-resa/nalle-flow/fika/data'; K = R / 'verktyg/kontur.py'
for n, fil, v in (('gras', 'hagen-gras-fika.png', []), ('damm', 'hagen-damm-fika.png', ['--rund', '16']), ('appeltrad', 'hagen-trad.png', ['--rund', '12'])):          # 60 px luft runt bilden, annars plattar --rund till nederkanten
    im = Image.open(M / fil); luft = Image.new('RGBA', (im.width + 120, im.height + 120)); luft.paste(im, (60, 60)); tmp = Path(tempfile.gettempdir()) / f'hagen-{n}-luft.png'; luft.save(tmp); ut = F / f'form-{n}-kontur.json'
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
d['detaljer'] = [kolv(577, 68, 13, 33, -10), streck((582, 101), (588, 130), (595, 160), (601, 188)), kolv(651, 37, 13, 37, 0), streck((651, 74), (651, 110), (651, 145), (650, 180)), kolv(716, 88, 13, 31, 9), streck((711, 119), (707, 140), (702, 160), (698, 180)),
    streck((258, 334), (282, 336), (290, 342), (289, 350), (286, 366), (250, 378), (207, 378), (160, 378), (126, 364), (126, 350), (150, 349), (180, 348), (205, 346), (180, 343), (155, 340), (131, 336), (140, 326), (170, 318), (198, 318)),
    streck((218, 344), (204, 340), (199, 330), (201, 320), (206, 320), (210, 322), (214, 325), (214, 312), (222, 303), (233, 300), (244, 303), (252, 312), (252, 325), (256, 322), (260, 320), (265, 320), (267, 330), (262, 340), (248, 344), (240, 347), (226, 347), (218, 344))]
json.dump(d, open(F / 'form-damm-kontur.json', 'w'))
# äppelträdet (Sanna 26/12: kritan ritar inte äpplet i gissningen): kronan och stammen i ett drag, sedan kronans undersida och tre äpplen (px i hagen-trad.png)
k = 1; d = json.load(open(F / 'form-appeltrad-kontur.json'))
d['detaljer'] = [streck((315, 533), (400, 575), (480, 590), (565, 640)), streck((876, 526), (800, 560), (740, 580), (690, 640))] + [kolv(APPLEN[i][0], APPLEN[i][1] - 2, APPLEN[i][2], APPLEN[i][2], 0) for i in (4, 0, 6, 3)]      # två grenar och fyra äpplen, osymmetriskt: två ringar och ett streck under blev ett ledset ansikte
json.dump(d, open(F / 'form-appeltrad-kontur.json', 'w'))
