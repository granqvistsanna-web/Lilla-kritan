#!/usr/bin/env python3
"""Liten fågel på två korta ben som klistermärkesdocka (vattenhålet i 104, 2026-12-21, rekvisita/fagel-liten.md).

Dockarket är ett Flow-ark med sex hela delar: kropp, huvud (med näbb), vinge, stjärt och två ben. Delarna väljs
efter plats på arket, får ny vit kant (tunn_kant) och läggs ihop i en 1024-rigg i samma form som strutsens
(djur_tva.Fagel): huvudet heter "hals", vingen bakas in i kroppen, benen delas i knät (ben-N + fot-N).

  python3 verktyg/fagel_liten.py <mapp> <namn>                  cut/, <namn>-rigg.json, prov.jpg
  python3 verktyg/fagel_liten.py <mapp> <namn> --dricka ut.mp4  dricktest 8 s: tittar, doppar näbben två gånger, tittar upp

<mapp>/fagel-spec.json:
  "ark", "skala" (arkets px → riggens), "kant" (vit kant i riggens px), "skugga" som lejonet,
  "bitar": {del: [fx, fy]}  ungefärlig mitt på arket (andel), delarna: body, hals, vinge, svans, ben-1, ben-2
  "plats": {del: [x, y]}    delens mitt i riggen (1024)
  "vrid":  {del: grader}    valfritt, moturs
  "vridpunkt": {del: [fx, fy]}  andel av delens ruta i riggen (hals: huvudets botten, svans: roten, ben: höften)
  "kna": 0.55                 benet delas här (andel av höjden), foten vrids kring knät
  "oga": [[fx, fy, r]], "kinder": [[fx, fy, r]], "kind_farg"   i huvudets ruta (r i riggens px)
"""
import json, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).parent))
import tunn_kant
from djur_tva import Fagel, fonster

mapp, namn = Path(sys.argv[1]), sys.argv[2]
S = json.load(open(mapp / 'fagel-spec.json')); (mapp / 'cut').mkdir(exist_ok=True)

# ---- delarna på arket: klistermärket (fyllning + vit kant) närmast varje angiven plats
J = np.asarray(Image.open(mapp / S['ark']).convert('RGB')); H, W = J.shape[:2]
lapp = ndimage.binary_fill_holes(ndimage.binary_closing(J.min(2) < 246, iterations=4))
lab, n = ndimage.label(lapp); stl = ndimage.sum(lapp, lab, range(1, n + 1))
ids = [i + 1 for i in range(n) if stl[i] > 4000]; cm = ndimage.center_of_mass(lapp, lab, ids)
fyll = J.min(2) < 225

def del_(fx, fy):
    i = ids[min(range(len(ids)), key=lambda q: (cm[q][1] / W - fx) ** 2 + (cm[q][0] / H - fy) ** 2)]
    r = ndimage.find_objects(lab)[i - 1]; m = (lab[r] == i) & ndimage.binary_fill_holes(fyll[r])
    fl, k = ndimage.label(ndimage.binary_closing(m, iterations=2)); s = ndimage.sum(m, fl, range(1, k + 1))
    m &= np.isin(fl, 1 + np.where(s > 0.06 * s.max())[0])   # kritkorn i den vita kanten är inte delar
    return np.dstack([J[r], m * 255]).astype(np.uint8)

def duk(a, mitt, vrid=0):
    im = Image.fromarray(a); im = im.resize((round(im.width * S['skala']), round(im.height * S['skala'])), Image.LANCZOS)
    if vrid: im = im.rotate(vrid, expand=True, resample=Image.BICUBIC)
    ut = Image.new('RGBA', (1024, 1024)); ut.paste(im, (round(mitt[0] - im.width / 2), round(mitt[1] - im.height / 2)), im)
    a = np.asarray(ut).copy(); a[a[..., 3] == 0, :3] = 255; return a

def kant(a):
    rgb, al = tunn_kant.ny_alfa(a, S.get('kant', 7))
    lb, k = ndimage.label(al > 0.08)
    if k > 1: al = al * (lb == np.bincount(lb[lb > 0]).argmax())   # bara delen själv, inga lösa korn
    return np.dstack([rgb, (al * 255).astype(np.uint8)])

def ruta(a):
    ys, xs = np.nonzero(a[..., 3] > 128); return xs.min(), ys.min(), xs.max(), ys.max()

B, rigg = {}, {}
for k, (fx, fy) in S['bitar'].items():
    B[k] = duk(del_(fx, fy), S['plats'][k], S.get('vrid', {}).get(k, 0))
# vingen bakas in i kroppen (den rör sig inte för sig), med sin egen vita kant
kropp = Image.fromarray(kant(B['body'])); kropp.alpha_composite(Image.fromarray(kant(B.pop('vinge'))))
Image.fromarray(np.asarray(kropp)).save(mapp / 'cut' / f'{namn}-body.png')
vp = lambda k, a: [round(v) for v in np.add(ruta(a)[:2], np.multiply(S['vridpunkt'][k], np.subtract(ruta(a)[2:], ruta(a)[:2])))]
for k in ('hals', 'svans'):
    a = kant(B[k]); Image.fromarray(a).save(mapp / 'cut' / f'{namn}-{k}.png')
    rigg[k] = {'fil': f'cut/{namn}-{k}.png', 'vridpunkt': vp(k, a), 'foralder': 'body'}
x0, y0, x1, y1 = ruta(B['hals']); hb = lambda fx, fy: [round(x0 + fx * (x1 - x0)), round(y0 + fy * (y1 - y0))]
rigg['hals']['boj'] = {'bas': rigg['hals']['vridpunkt'], 'langd': 1}   # Fagel kräver nyckeln; dricka() vrider med 'hals', inte 'boj'
for nr in (1, 2):
    a = kant(B[f'ben-{nr}']); bx0, by0, bx1, by1 = ruta(a); ky = round(by0 + S.get('kna', 0.55) * (by1 - by0))
    ov, ne = a.copy(), a.copy(); ov[ky:, :, 3] = 0; ne[:ky, :, 3] = 0
    if nr == 1: ov[..., :3] = ne[..., :3] = (a[..., :3] * 0.88).astype(np.uint8)   # bortre benet lite mörkare
    for k, b in ((f'ben-{nr}', ov), (f'fot-{nr}', ne)): Image.fromarray(b).save(mapp / 'cut' / f'{namn}-{k}.png')
    rigg[f'ben-{nr}'] = {'fil': f'cut/{namn}-ben-{nr}.png', 'vridpunkt': vp(f'ben-{nr}', a), 'foralder': 'body'}
    rigg[f'fot-{nr}'] = {'fil': f'cut/{namn}-fot-{nr}.png', 'vridpunkt': [round((bx0 + bx1) / 2), ky], 'foralder': f'ben-{nr}'}
R = {'storlek': 1024, 'tva_ben': True, **({'skugga': S['skugga']} if 'skugga' in S else {}), 'kropp': f'cut/{namn}-body.png',
     'lager': ['svans', 'ben-1', 'fot-1', 'ben-2', 'fot-2', 'body', 'hals'], 'ansikte_pa': 'hals', 'delar': rigg,
     'oga': [[*hb(fx, fy), r] for fx, fy, r in S['oga']], 'mun': [0, 0, 0],
     'kinder': [[*hb(fx, fy), r] for fx, fy, r in S.get('kinder', [])], 'kind_farg': S.get('kind_farg', '#F0A0A3'), 'frans': False}
json.dump(R, open(mapp / f'{namn}-rigg.json', 'w'), indent=1)


def dricka(t):
    """8 s: tittar sig om (0–2), doppar näbben i vattnet två gånger med små klunkar (2–6,4), tittar upp och blinkar."""
    st = f.vilolage(); st['andas'] = 0.010 * np.sin(t * 2 * np.pi / 2.4)
    st['bl'] = 1 - max(fonster(t, 1.0, 1.2, 0.07), fonster(t, 6.9, 7.1, 0.07))
    st['blick'] = 0.04 * np.sin(np.pi * np.clip(t / 1.8, 0, 1) * 2) * fonster(t, -1, 2.0)
    ned = max(fonster(t, 2.0, 3.9, 0.35), fonster(t, 4.4, 6.3, 0.35))   # huvudet ner till vattnet, två gånger
    klunk = 0.5 - 0.5 * np.cos(2 * np.pi * max(0, t - 2.4) * 2.6)     # små klunkar när näbben är nere
    st['hals'] = 62 * ned + 6 * klunk * ned                           # hela huvudet vrids kring sin botten
    st['svans'] = -14 * ned + 3 * np.sin(t * 2 * np.pi / 1.6)          # stjärten upp när huvudet går ner
    st['gung'] = 10 * ned
    return st


f = Fagel(mapp, namn, 0)
if '--dricka' in sys.argv:
    ut = Path(sys.argv[sys.argv.index('--dricka') + 1])
    with tempfile.TemporaryDirectory() as tmp:
        for i in range(8 * 25):
            bild = Image.new('RGBA', (1024, 1024), (205, 231, 170, 255)); bild.alpha_composite(f.rita_lage(dricka(i / 25)))
            bild.convert('RGB').save(f'{tmp}/{i:04d}.png')
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-framerate', '25', '-i', f'{tmp}/%04d.png', '-vf', 'scale=720:720',
                        '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', str(ut)], check=True)
    print(ut)
else:
    rad = Image.new('RGB', (3 * 512, 512), (205, 231, 170))
    for i, t in enumerate((0.5, 2.9, 3.4)):
        rad.paste(f.rita_lage(dricka(t)).resize((512, 512), Image.LANCZOS), (i * 512, 0), f.rita_lage(dricka(t)).resize((512, 512), Image.LANCZOS))
    rad.save(mapp / 'prov.jpg', quality=88); print(mapp / 'prov.jpg')
