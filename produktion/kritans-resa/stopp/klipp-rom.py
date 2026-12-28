#!/usr/bin/env python3
"""135: lägger Roms lager, dockorna och fikans saker i media-c/ (bildmappen för 134–137, ../media-b.sh c) som rom-*.png och rom.jpg, och skriver src/rom_matt.rs och src/rom-rutor.json (python3 klipp-rom.py, efter lager/klipp.py och dockor/bygg.py).
Som klipp-tokyo.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering.
media-c/ läses in när kresa-stopp-c byggs, så filerna läggs dit först när byggena är släppta: --matt skriver bara måtten i src/ och lägger bilderna i ROM_MEDIA."""
import json, os, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; R = H.parents[2]; A = R / 'avsnitt/135-bussen-till-rom'; L = A / 'lager'; MED = H / 'media-c'; M = Path(os.environ.get('ROM_MEDIA', MED)); F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
MAPPAR = [MED, *(H.parent / m / 'media' for m in ('nalle-flow/fika', 'nalle-flow/intro', 'utsidan', 'savann-prov/fframes'))]          # crates vars bilder ritas i samma film
SEDDA = {Image.open(f).size for m in MAPPAR if m.is_dir() for f in m.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('rom')}; BILD = {}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const): im = spara(im, h, f'rom-{namn}.png'); BILD[const] = (f'rom-{namn}.png', im.width / im.height); return im
oppna = lambda f: Image.open((R / 'avsnitt/130-bussen-till-washington/lager/kafeman.png') if f == 'kafeman' else L / f'{f}.png').convert('RGBA')
def tata(im):          # små hål mellan bladen får bladens färg, annars syns bakgrunden som ljusa fläckar
    a = np.asarray(im).copy(); tat = a[..., 3] > 128; hal = nd.binary_dilation(nd.binary_fill_holes(tat) & ~tat, iterations=4); i = nd.distance_transform_edt(hal | ~tat, return_distances=False, return_indices=True)
    fyll = nd.gaussian_filter(a[i[0], i[1], :3].astype(float), (2, 2, 0)); a[hal, :3] = fyll[hal]; a[hal, 3] = 255; return Image.fromarray(a)
DETALJER = json.loads((H / 'rom-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
# (lagret, höjden i px, konstanten, höjden på en liten kopia)
LAGER = (('husrad', 400, 'HUSRAD', 0), ('husrad-b', 415, 'HUSRAD_B', 0), ('siluett', 500, 'SILUETT', 0), ('kiosk', 700, 'KIOSK', 0), ('kafeman', 612, 'KAFEMAN', 0), ('hoga-vagg', 960, 'HOGA_HUS', 0), ('vagg-tak', 1080, 'TAKVAGG', 0), ('vagg-bo', 330, 'BO', 0), ('vagg-bo-fram', 330, 'BO_FRAM', 0),
         ('trad-1', 640, 'TRAD1', 0), ('trad-2', 560, 'TRAD2', 0), ('trad-cypress', 480, 'CYPRESS', 0), ('trad-apelsin', 440, 'APELSIN', 0), ('trad-kruka', 200, 'KRUKA', 0),
         ('fontan', 760, 'FONTAN', 330), ('vagg-mur', 420, 'MUR', 0), ('bron', 460, 'BRON', 0), ('gren', 620, 'GREN', 0), ('vass', 260, 'VASS', 0), ('fisk', 90, 'FISK', 0), ('colosseum', 640, 'COLOS', 400))
def main():
    M.mkdir(exist_ok=True)
    for n, h, c, liten in LAGER:
        im = tata(oppna(n)) if n == 'gren' else oppna(n); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    matt = next(q for q in ((2043 - n, 1149 - n // 2) for n in range(40)) if q not in SEDDA); SEDDA.add(matt); im = Image.open(L / 'rom.jpg').resize(matt, Image.LANCZOS); im.save(M / 'rom.jpg', quality=93); print('rom.jpg', matt)          # ett eget mått, inte en annan stads
    wh = {}
    # *_WH är sakens ruta, som konturen och strecken är mätta i. Själva bilden sparas så stor som den visas (visas: bredden i bild), eftersom varje bild tar bredd × höjd × 4 byte i programmet
    for n, hojd, c, visas in (('glassen', 760, 'GLASSEN', 780), ('skotern', 760, 'SKOTERN', 870), ('pelaren', 900, 'PELAREN', 600)):
        im = oppna(f'{n}-fika'); im = im.resize((round(im.width * hojd / im.height), hojd), Image.LANCZOS) if hojd < im.height else im; litet = min(1, visas / im.width); spara(im, round(im.height * litet), f'rom-{n}-fika.png'); wh[f'{c}_WH'] = im.size; lager(f'{n}-fika-liten', im, 330, f'{c}_LITEN'); K = F / f'form-rom-{n}-kontur.json'
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; 
            if n == 'skotern': r = a[:130, 358:410, 3]; r[:] = nd.binary_dilation(r > 100, iterations=5) * 255          # spegelns smala arm, annars tappar konturen spegeln
            Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, *(('--rund', '8') if n == 'glassen' else ('--krymp', '3', '--rund', '2', '--slat', '2.5', '--steg', '8'))], check=True, stdout=subprocess.DEVNULL)
        k = json.loads(K.read_text()); k['detaljer'] = DETALJER.get(n, []); k.update({} if n == 'glassen' else {'hornradie': .006}); K.write_text(json.dumps(k))
    # dockorna: delens ruta i riggens px (1024), -liten till slutet och fikan
    rutor = {}; P = {}
    for djur, sl in (('svala', .42), ('hager', .42)):
        D = A / 'dockor' / djur; rutor[djur] = {}; P[djur] = json.loads((D / 'punkter.json').read_text()); L_ = json.loads((D / f'{djur}-rigg.json').read_text())['lager']
        for d in L_ + [f'kant-{q}' for q in L_]:          # kant-: delens vita siluett, längst bak
            im = Image.open(D / f'cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'rom-{namn}-{d}.png')
    (H / 'src/rom-rutor.json').write_text(json.dumps(rutor) + '\n'); skriv(wh, P); print(len(SEDDA), 'mått')
def skriv(wh, P):
    X = json.loads((L / 'matt.json').read_text())          # mått som läses av på bilderna: horisonten, skålarna, boets rand
    tal = lambda v: f'"{v}"' if isinstance(v, str) else repr(float(v)); typ = lambda v: '&str' if isinstance(v, str) else 'f64'
    rader = ['//! Måtten på Roms bilder (135), skrivna av ../klipp-rom.py: ändra inte för hand. Talen: avsnitt/135-bussen-till-rom/lager/matt.json', 'use crate::paris_matt::Bild;']
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f'pub const {c}: [f64; {len(v)}] = {[float(q) for q in v]};' for c, v in wh.items()]
    par = lambda v: f'[[f64; 2]; {len(v)}] = {[[float(q) for q in p] for p in v]}' if isinstance(v[0], list) else f'[f64; {len(v)}] = {[float(q) for q in v]}'
    rader += [f'pub const {n}: {par(v)};' if isinstance(v, list) else f'pub const {n}: {typ(v)} = {tal(v)};' for n, v in X.items()]
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    (H / 'src/rom_matt.rs').write_text('\n'.join(rader) + '\n')
if __name__ == '__main__': assert '--matt' not in sys.argv or 'ROM_MEDIA' in os.environ; main()
