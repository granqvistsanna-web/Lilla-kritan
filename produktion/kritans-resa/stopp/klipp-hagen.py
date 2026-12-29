#!/usr/bin/env python3
"""122: lägger hagens lager, dockorna och fikans tre saker i media/ som hagen-*.png och hagen.jpg (python3 klipp-hagen.py), som klipp-havet.py.
Källa: avsnitt/122-bussen-till-hagen/lager/ (klipp.py) och dockor/ (bygg.py). Dockornas delar beskärs; var de ligger i riggen skrivs till src/hag-rutor.json,
och lagrens namn och bredd/höjd till src/hag_bilder.rs. Varje fil får ett eget mått (README.md, fallgropen 23/12), och det som ritas litet får en egen kopia (-liten)."""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter
R = Path(__file__).resolve().parents[3]; A = R / 'avsnitt/122-bussen-till-hagen'; L = A / 'lager'; M = Path(__file__).parent / 'media'; S = Path(__file__).parent / 'src'
# konstant: (fil, höjd i media, dis mot himlens ton)
LAGER = {'TRAD': ('trad', 900, 0), 'TRAD_LITEN': ('trad', 330, .3), 'BUSKE': ('buske', 880, 0), 'BUSKE_REN': ('buske-ren', 700, 0), 'BUSKE_LITEN': ('buske', 110, .3),
         'STANGSEL': ('stangsel', 360, 0), 'STANGSEL_KORT': ('stangsel-kort', 320, 0), 'STANGSEL_LITEN': ('stangsel', 105, .3),
         'DAMM': ('damm', 520, 0), 'VASS': ('vass', 640, 0), 'NACKROS': ('nackros', 150, 0), 'GRAS': ('gras', 540, 0), 'GRAS_BLOM': ('gras-blom', 600, 0),
         'KLOVER': ('klover', 110, 0), 'KLOVER_LITEN': ('klover', 48, 0), 'TUVA_BLOM': ('tuva-blom', 260, 0), 'TUVA_LAG': ('tuva-lag', 90, 0), 'PINNE': ('pinne', 200, 0),
         'MASKROS': ('maskros', 800, 0), 'MASKROS_KAL': ('maskros-kal', 800, 0), 'MASKROS_FRO': ('maskros-fro', 238, 0), 'TRAKTOR': ('traktor', 500, 0), 'TRAKTOR_KAL': ('traktor-kal', 500, 0),
         'TRAKTOR_HJUL1': ('traktor-hjul-1', 294, 0), 'TRAKTOR_HJUL2': ('traktor-hjul-2', 193, 0), 'TRAKTOR_HJUL3': ('traktor-hjul-3', 168, 0), 'APPLE': (R / 'assets/rekvisita/applet-rott/cut/applet-rott-v3-tunn.png', 160, 0)}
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

# fikans konturer: ytterkonturen ur bilden, sedan detaljstrecken i lagrets px, omräknade till media (maskrosen och traktorn: lager/fika-detaljer.json, rita.py)
import subprocess, math, re, tempfile
F = R / 'produktion/kritans-resa/nalle-flow/fika/data'; K = R / 'verktyg/kontur.py'; DET = json.load(open(L / 'fika-detaljer.json'))
def kontur(n, fil, detaljer, bred, tat=1):          # 60 px luft runt bilden, annars plattas kanten till; tat: smala glipor under så många px täpps till
    im = Image.open(M / fil); luft = Image.new('RGBA', (im.width + 120, im.height + 120)); luft.paste(im, (60, 60)); luft.putalpha(luft.getchannel('A').filter(ImageFilter.MaxFilter(tat)).filter(ImageFilter.MinFilter(tat))); tmp = Path(tempfile.gettempdir()) / f'hagen-{n}-luft.png'; luft.save(tmp); ut = F / f'form-{n}-kontur.json'
    subprocess.run(['python3', K, tmp, ut], check=True, stdout=subprocess.DEVNULL); tmp.unlink(); d = json.load(open(ut)); flytt = lambda xs: [round(x - 60, 1) for x in xs]
    d.update(d=re.sub(r'-?[\d.]+', lambda m: f'{float(m[0]) - 60:.1f}', d['d']), start=flytt(d['start']), bbox=flytt(d['bbox'][:2]) + d['bbox'][2:], detaljer=detaljer, hornradie=.006, detalj_bred=bred); json.dump(d, open(ut, 'w'))
def mjuk(p, k=1.):
    """en mjuk kurva genom punkterna (Catmull-Rom)"""
    p = np.asarray(p, float) * k; q = np.r_[p[:1], p, p[-1:]]; ut = f'M {p[0][0]:.0f} {p[0][1]:.0f} C'
    for i in range(1, len(p)): a, c = q[i] + (q[i + 1] - q[i - 1]) / 6, q[i + 1] - (q[i + 2] - q[i]) / 6; ut += f' {a[0]:.0f} {a[1]:.0f} {c[0]:.0f} {c[1]:.0f} {q[i + 1][0]:.0f} {q[i + 1][1]:.0f}'
    return ut
def rakt(p, k=1.): return 'M ' + ' L '.join(f'{x * k:.0f} {y * k:.0f}' for x, y in p)
def ring(x, y, r, k=1., n=16): return mjuk([(x + r * math.sin(2 * math.pi * i / n), y - r * math.cos(2 * math.pi * i / n)) for i in range(n + 1)], k)
# maskrosen: fröbollens mitt, åtta frön med solfjäder, två bladnerver
k = Image.open(M / 'hagen-maskros.png').width / Image.open(L / 'maskros.png').width; st = DET['maskros']['streck']
kontur('maskros', 'hagen-maskros.png', [mjuk(st[0], k)] + [rakt(p, k) for p in st[1:9]] + [mjuk(p, k) for p in st[9:]], .8, 17)
# traktorn: hjulen, hytten, ratten, huven, vagnen och höet
k = Image.open(M / 'hagen-traktor.png').width / Image.open(L / 'traktor.png').width; HJ = DET['traktor']['hjul']
kontur('traktor', 'hagen-traktor.png', [mjuk([(730, 305), (790, 262), (882, 243), (985, 272), (1060, 340), (1104, 438)], k), ring(882, 478, 105, k), ring(882, 478, 38, k), rakt([(832, 238), (850, 52), (944, 52), (944, 236)], k), rakt([(968, 240), (968, 52), (1122, 52), (1162, 250), (1162, 404), (1112, 404)], k),
    rakt([(1074, 272), (1122, 212)], k), rakt([(1098, 244), (1138, 280)], k), rakt([(1190, 252), (1190, 436)], k), rakt([(1192, 322), (1508, 322)], k), ring(1431, 546, 66, k), mjuk([(1306, 522), (1330, 462), (1378, 426), (1431, 416), (1500, 436)], k),
    rakt([(28, 357), (606, 357)], k), rakt([(94, 358), (94, 532)], k), rakt([(138, 358), (138, 532)], k), rakt([(494, 358), (494, 532)], k), rakt([(538, 358), (538, 532)], k), mjuk([(206, 540), (228, 492), (268, 460), (316, 451), (364, 460), (404, 492), (426, 540)], k), ring(316, 564, 58, k)] + [mjuk(p, k) for p in DET['traktor']['ho'][:4]], .72)
rader2 = [f'/// maskrosens mitt, fröets fot i sin bild, och fröna som flyger (grader, längd), i bildernas px\npub const MASKROS_FRON: ([f64; 2], [f64; 2], &[[f64; 2]]) = ({[round(v * KM, 1) for v in DET["maskros"]["mitt"]]}, {[round(v * KF, 1) for v in DET["maskros"]["fro_fot"]]}, &{[[float(a), float(b)] for a, b in DET["maskros"]["fron"]]});'
          for KM, KF in [(Image.open(M / 'hagen-maskros.png').width / Image.open(L / 'maskros.png').width, Image.open(M / 'hagen-maskros-fro.png').width / Image.open(L / 'maskros-fro.png').width)]]
rader2.append(f'/// traktorns hjul: mitten och storleken i hagen-traktor.png\npub const TRAKTOR_HJUL: [[f64; 4]; 3] = {[[round(v * k, 1) for v in h] for h in HJ]};')
rader2 += [f'pub const {n}_PX: [f64; 2] = [{w}., {h}.];' for n in ('MASKROS', 'TRAKTOR', 'MASKROS_FRO') for w, h in [Image.open(M / f"hagen-{n.lower().replace('_', '-')}.png").size]]
(S / 'hag_bilder.rs').write_text((S / 'hag_bilder.rs').read_text() + '\n'.join(rader2) + '\n')
# äppelträdet (Sanna 29/12: "better drawing"): lövklasarna, grenarna, barken och äpplen som äpplen, mätta ur hagen-trad.png
def apple(x, y, r):
    """samma äpple som i kronan: två kullar upptill, smalare nertill, skaftet sist i samma drag"""
    y += .22 * r; return mjuk([(x + dx * r, y + dy * r) for dx, dy in ((0, -.62), (.42, -.92), (.92, -.62), (1.02, .02), (.72, .68), (.3, .92), (0, .84), (-.3, .92), (-.72, .68), (-1.02, .02), (-.92, -.62), (-.42, -.92), (0, -.62), (-.02, -1.), (-.2, -1.32))])
LOV = [[(440, 408), (424, 385), (428, 340), (445, 320), (452, 285), (485, 270), (518, 276), (535, 232), (590, 207), (645, 232), (700, 236), (742, 262), (748, 300), (776, 330), (770, 380), (738, 402), (728, 440), (680, 466), (628, 460)],
       [(200, 335), (240, 316), (285, 325), (302, 350), (335, 350), (346, 385), (338, 408), (385, 412), (412, 450), (395, 495), (350, 516), (322, 512), (312, 552), (262, 572), (212, 556)],
       [(1062, 340), (1030, 308), (980, 304), (942, 335), (932, 362), (880, 338), (828, 350), (810, 392), (768, 402), (754, 440), (775, 482), (846, 486), (862, 528), (920, 549), (985, 535), (1014, 495)],
       [(208, 212), (240, 268), (310, 290), (400, 266), (430, 228), (482, 222), (497, 180), (482, 138)], [(505, 132), (540, 172), (610, 186), (700, 172), (752, 128)], [(868, 136), (850, 165), (790, 166), (756, 200), (770, 250), (820, 270)]]
GREN = [[(316, 534), (380, 590), (470, 612), (530, 648), (556, 692)], [(400, 500), (428, 555), (470, 585), (540, 600), (584, 624), (594, 580), (584, 530), (566, 490)], [(604, 470), (622, 505), (634, 518), (642, 500), (650, 466)], [(682, 462), (672, 520), (676, 578), (684, 606), (722, 572), (760, 540), (784, 490)], [(866, 520), (790, 560), (735, 608), (700, 684)], [(604, 700), (600, 770), (580, 830), (556, 880)], [(652, 690), (646, 770), (656, 830), (668, 884)]]
kontur('appeltrad', 'hagen-trad.png', [mjuk(p) for p in LOV + GREN] + [apple(*APPLEN[i]) for i in (0, 1, 2, 4, 5, 3, 7, 6, 8)], .72)
