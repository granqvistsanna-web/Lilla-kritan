#!/usr/bin/env python3
"""137: lägger Helsingfors lager, dockorna och fikans saker i media-c/ (bildmappen för 134–137, ../media-b.sh c) som helsingfors-*.png och helsingfors.jpg, och skriver src/helsingfors_matt.rs och src/helsingfors-rutor.json (python3 klipp-helsingfors.py, efter lager/klipp.py och dockor/bygg.py).
Som klipp-kapstaden.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering.
Filnamnen med -trad vajar lite i vinden (paris::liv)."""
import json, subprocess, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; R = H.parents[2]; A = R / 'avsnitt/137-bussen-till-helsingfors'; L = A / 'lager'; M = H / 'media-c'; F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
MAPPAR = [M, *(H.parent / m / 'media' for m in ('nalle-flow/fika', 'nalle-flow/intro', 'utsidan', 'savann-prov/fframes'))]          # crates vars bilder ritas i samma film
SEDDA = {Image.open(f).size for m in MAPPAR if m.is_dir() for f in m.iterdir() if f.suffix in ('.png', '.jpg') and 'helsingfors' not in f.name}; BILD = {}; PX = []
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q); PX.append((q[0] * q[1] * 4 / 1e6, ut))
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const): im = spara(im, h, f'helsingfors-{namn}.png'); BILD[const] = (f'helsingfors-{namn}.png', im.width / im.height); return im
def dis(im, t, farg): r = np.asarray(im).astype(float); r[..., :3] = r[..., :3] * (1 - t) + np.array(farg) * t; return Image.fromarray(r.clip(0, 255).astype('uint8'))
# lite mer kontrast i resans egna bilder (Sanna 29/12: "a bit more contrast overall"): mellantonerna blir djupare, vitt och svart ligger kvar. Tal över 1 = djupare. Djuren, fikapausens saker och det serien delar är orörda
KLIPPOR = 1.42; HIMMEL, HAV = 1.18, 1.42
KONTRAST = {**dict.fromkeys(('husrad', 'litet-hus'), 1.45), **dict.fromkeys(('kyrka', 'trappa'), 1.4), **dict.fromkeys(('klippa', 'kulle', 'klipplag', 'stenar', 'remsa'), KLIPPOR), **dict.fromkeys(('bjork', 'bjork-2', 'bjork-par'), 1.3), **dict.fromkeys(('vass', 'vass-2', 'tuva'), 1.25), 'oarna': 1.35, 'isbrytare': 1.05}
def kurva(im, g): a = np.asarray(im).astype(float); a[..., :3] = 255 * (a[..., :3] / 255) ** g; return Image.fromarray(a.round().astype('uint8'))
def bakgrund(): im = Image.open(L / 'helsingfors.jpg').convert('RGB'); y = round(im.height * json.loads((L / 'matt.json').read_text())['HORISONT'] / 923); ut = kurva(im, HIMMEL); ut.paste(kurva(im.crop((0, y, *im.size)), HAV), (0, y)); return ut
oppna = lambda f: kurva(Image.open(L / f'{f}.png').convert('RGBA'), KONTRAST.get(f, 1))
DETALJER = json.loads((H / 'helsingfors-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
# (lagret, filens namn, höjden i px, konstanten, höjden på en liten kopia och dess konstant)
LAGER = (('husrad', 'husrad', 500, 'HUSRAD', 0, ''), ('litet-hus', 'litet-hus', 460, 'LITET_HUS', 0, ''), ('kyrka', 'kyrka', 1370, 'KYRKA', 420, 'KYRKA_LITEN'), ('trappa', 'trappa', 230, 'TRAPPA', 0, ''), ('isbrytare', 'isbrytare', 860, 'BATBILD', 420, 'BAT_LITEN'),
         ('klippa', 'klippa', 330, 'KLIPPA', 110, 'KLIPPA_LITEN'), ('kulle', 'kulle', 240, 'KULLE', 0, ''), ('klipplag', 'klipplag', 190, 'KLIPPLAG', 0, ''), ('stenar', 'stenar', 110, 'STENAR', 0, ''), ('remsa', 'remsa', 90, 'REMSA', 0, ''),
         ('bjork', 'bjork-trad', 760, 'BJORK', 0, ''), ('bjork-2', 'bjork-2-trad', 700, 'BJORK2', 0, ''), ('bjork-par', 'bjork-par-trad', 680, 'BJORKPAR', 0, ''), ('vass', 'vass-trad', 420, 'VASS', 0, ''), ('vass-2', 'vass-2-trad', 340, 'VASS2', 0, ''), ('tuva', 'tuva', 140, 'TUVA', 0, ''),
         ('brygga-i-vatten', 'brygga-liten', 215, 'BRYGGA_LITEN', 0, ''), ('oarna', 'oarna', 100, 'OARNA', 0, ''))
def main():
    M.mkdir(exist_ok=True); [f.unlink() for f in M.glob('helsingfors*') if not f.is_symlink()]
    for n, fil, h, c, liten, c2 in LAGER:
        im = oppna(n); lager(fil, im, h, c)
        if liten: lager(f'{fil}-liten', im, liten, c2)
    lager('husrad-langt', dis(oppna('husrad'), .28, (232, 228, 222)), 260, 'HUSRAD_LANGT')
    matt = next(q for q in ((2043 - n, 1149 - n // 2) for n in range(60)) if q not in SEDDA); SEDDA.add(matt); PX.append((matt[0] * matt[1] * 4 / 1e6, 'helsingfors.jpg')); bakgrund().resize(matt, Image.LANCZOS).save(M / 'helsingfors.jpg', quality=93)
    wh = {}
    # *_WH är sakens ruta, som konturen och strecken är mätta i. Bilden sparas så stor som den visas (visas: bredden i bild)
    for n, hojd, c, visas, liten in (('pirogen', 620, 'PIROGEN', 800, 150), ('bastun', 860, 'BASTUN', 960, 420), ('bryggan', 880, 'BRYGGAN', 1080, 0)):
        im = oppna(f'{n}-fika'); im = im.resize((round(im.width * hojd / im.height), hojd), Image.LANCZOS) if hojd < im.height else im; litet = min(1, visas / im.width); spara(im, round(im.height * litet), f'helsingfors-{n}-fika.png'); wh[f'{c}_WH'] = im.size; K = F / f'form-helsingfors-{n}-kontur.json'
        if liten: lager(f'{n}-fika-liten', im, liten, f'{c}_LITEN')
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; rak = ('--rund', '8')
            if n == 'bastun': u = np.where(a[-30, :, 3])[0]; a[-30:-3, u[0]:u[-1], 3] = 255; a[-3:, :, 3] = 0; rak = ('--krymp', '3', '--rund', '2', '--slat', '2.5', '--steg', '8')          # raka tak och hörn, och stenarnas underkant i ett rakt streck
            Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, *rak], check=True, stdout=subprocess.DEVNULL)
        k = json.loads(K.read_text()); k['detaljer'] = DETALJER.get(n, []); K.write_text(json.dumps(k))
    # dockorna: delens ruta i riggens px (1024), -liten till slutet
    rutor = {}; P = {}
    for djur, sl in (('dopping', .42), ('utter', .42)):
        D = A / 'dockor' / djur; rutor[djur] = {}; P[djur] = json.loads((D / 'punkter.json').read_text()); L_ = json.loads((D / f'{djur}-rigg.json').read_text())['lager']
        for d in L_ + [f'kant-{q}' for q in L_]:          # kant-: delens vita siluett, längst bak
            im = Image.open(D / f'cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'helsingfors-{namn}-{d}.png')
    lager('utter-rullad', Image.open(A / 'dockor/utter/rullad.png').convert('RGBA'), 330, 'RULLAD')
    (H / 'src/helsingfors-rutor.json').write_text(json.dumps(rutor) + '\n'); skriv(wh, P)
    s = sum(v for v, _ in PX); print(f'{len(PX)} bilder, {s:.0f} MB avkodat. Störst:', *(f'{n} {v:.1f}' for v, n in sorted(PX, reverse=True)[:6])); assert s < 90, 'över bildbudgeten'
def skriv(wh, P):
    X = json.loads((L / 'matt.json').read_text())          # mått som läses av på bilderna och dockorna
    for n in ('KLIPPA_O', 'KLIPPA_N'): X[n] = '#%02X%02X%02X' % tuple(round(255 * (int(X[n][i:i + 2], 16) / 255) ** KLIPPOR) for i in (1, 3, 5))
    def typ(v): return '&str' if isinstance(v, str) else f'[{typ(v[0])}; {len(v)}]' if isinstance(v, (list, tuple)) else 'f64'
    def tal(v): return f'"{v}"' if isinstance(v, str) else '[' + ', '.join(map(tal, v)) + ']' if isinstance(v, (list, tuple)) else repr(float(v))
    rader = ['//! Måtten på Helsingfors bilder (137), skrivna av ../klipp-helsingfors.py: ändra inte för hand. Talen: avsnitt/137-bussen-till-helsingfors/lager/matt.json', 'use crate::paris_matt::Bild;']
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f'pub const {n}: {typ(v)} = {tal(v)};' for n, v in {**wh, **X, **{f'{d.upper()}_{n.upper()}': [round(q, 1) for q in v] for d, p in P.items() for n, v in p.items()}}.items()]
    (H / 'src/helsingfors_matt.rs').write_text('\n'.join(rader) + '\n')
if __name__ == '__main__': main()
