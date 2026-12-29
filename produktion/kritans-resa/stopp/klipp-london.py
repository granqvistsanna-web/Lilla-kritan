#!/usr/bin/env python3
"""134: lägger Londons lager, dockorna och fikans saker i media-c/ (bildmappen för 134–137, ../media-c) som london-*.png och london.jpg, och skriver src/london_matt.rs och src/london-rutor.json (python3 klipp-london.py, efter lager/klipp.py och dockor/bygg.py).
Som klipp-tokyo.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering.
media-c/ läses in när kresa-stopp-c byggs, så filerna läggs dit först när byggena är släppta: --matt skriver bara måtten i src/ och lägger bilderna i LONDON_MEDIA."""
import json, os, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; R = H.parents[2]; A = R / 'avsnitt/134-bussen-till-london'; L = A / 'lager'; MED = H / 'media-c'; M = Path(os.environ.get('LONDON_MEDIA', MED)); F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
MAPPAR = [MED, *(H.parent / m / 'media' for m in ('nalle-flow/fika', 'nalle-flow/intro', 'utsidan', 'savann-prov/fframes'))]          # crates vars bilder ritas i samma film
SEDDA = {Image.open(f).size for m in MAPPAR if m.is_dir() for f in m.iterdir() if f.suffix in ('.png', '.jpg') and 'london' not in f.name}; BILD = {}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const): im = spara(im, h, f'london-{namn}.png'); BILD[const] = (f'london-{namn}.png', im.width / im.height); return im
oppna = lambda f: Image.open(L / f'{f}.png').convert('RGBA')
STJART = [[(712, 128), (722, 90), (738, 56)], [(766, 138), (812, 118), (858, 104)]]          # som i lager/fika-teckningar.py
EXTRA = {'fisk': {'hornradie': .006, 'detalj_bred': .8, 'mitt': [700, 370]}, 'ros': {'hornradie': .006, 'detalj_bred': .8, 'mitt': [450, 600]}}          # hornradie: andel av bilden, inte px (12 gjorde alla kurvor till raka streck). 'mitt': fyllningen växer från hela sakens mitt
DETALJER = json.loads((H / 'london-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
# (lagret, höjden i px, konstanten, höjden på en liten kopia). Höjden är så stor som bilden visas som mest, med inzoomningen
LAGER = (('husrad', 760, 'RAD', 350), ('husrad', 238, 'RAD_LANGT', 0), ('flygplan', 84, 'FLYGPLAN', 0), ('moln', 110, 'MOLN', 0), ('trad', 720, 'TRAD', 0), ('trad-ungt', 560, 'TRAD_UNGT', 0), ('rosbuske', 370, 'ROSBUSKE', 0), ('grind', 480, 'GRIND', 0), ('gras', 100, 'GRAS', 0),
         ('stenmur', 420, 'STENMUR', 0), ('flatsten', 118, 'FLATSTEN', 0), ('bar', 104, 'BAR', 0), ('rod-mur', 290, 'ROD_MUR', 0), ('rod-buss', 900, 'ROD_BUSS', 330), ('dorr-v', 620, 'DORR_V', 0), ('dorr-h', 612, 'DORR_H', 0),
         ('damm', 330, 'DAMM', 90), ('vass', 640, 'VASS', 0), ('vass-liten', 300, 'VASS_LITEN', 0), ('telefon', 480, 'TELEFON', 0), ('fisk', 130, 'FISK', 0),
         ('torn', 1130, 'TORN', 460), ('urtavla', 830, 'URTAVLA', 170), ('narvagg', 1170, 'NARVAGG', 0), ('bro', 236, 'BRO', 0), ('ros-stjalk', 780, 'ROS_STJALK', 0), *((f'ros-{i}', h, f'ROS_{i}', 0) for i, h in ((2, 450), (3, 314), (4, 187))))
def rosen():
    """rosen halvöppen: lagren läggs ihop exakt som london::slar_ut ritar dem när den börjar slå ut (ROS_LAGER i matt.json)"""
    ut = Image.new('RGBA', (900, 1200))
    for i, (x, y, h, s) in enumerate(json.loads((L / 'matt.json').read_text())['ROS_LAGER']): im = oppna(f'ros-{i + 1}' if i else 'ros-stjalk'); im = im.resize((round(im.width * h * s / im.height), round(h * s)), Image.LANCZOS); ut.alpha_composite(im, (round(x - im.width / 2), round(y - im.height / 2)))
    return ut
def saker(wh, bara=()):
    # *_WH är sakens ruta, som konturen och strecken är mätta i. Själva bilden sparas så stor som den visas (visas: bredden i bild), eftersom varje bild tar bredd × höjd × 4 byte i programmet
    for n, hojd, c, visas in (('fisk-pommes', 760, 'FISK', 1040), ('ros', 1200, 'ROS', 585), ('telefon', 900, 'TELEFON', 460)):
        if bara and n not in bara: continue
        im = rosen() if n == 'ros' else oppna(f'{n}-fika'); im = im.resize((round(im.width * hojd / im.height), hojd), Image.LANCZOS) if hojd < im.height else im
        if n == 'fisk-pommes':          # strecken i stjärtfenan, samma som kritan ritar
            t_ = Image.new('RGBA', im.size); d = ImageDraw.Draw(t_); [d.line(p, fill='#B4651F', width=9, joint='curve') for p in STJART]; im.alpha_composite(t_.filter(ImageFilter.GaussianBlur(1.2)))
        litet = min(1, visas / im.width); spara(im, round(im.height * litet), f'london-{n}-fika.png'); wh[f'{c}_WH'] = im.size; k_ = n.split('-')[0]; K = F / f'form-london-{k_}-kontur.json'
        if n == 'telefon': spara(oppna('telefon-ram').resize(im.size, Image.LANCZOS), round(im.height * litet), 'london-telefon-ram.png')
        if n == 'fisk-pommes' and not bara: lager(f'{n}-liten', im, 100, 'FISKPOMMES_LITEN')
        if n == 'ros': lager(f'{n}-fika-liten', oppna('ros-buske'), 250, f'{c}_LITEN')          # återblickens ros sitter i busken, utan stjälk
        with tempfile.TemporaryDirectory() as t:
            form = L / f'{k_[:4]}-form.png'; a = np.asarray(Image.open(form) if form.exists() else im).copy(); a[..., 3]          # det kritan ritar först (fika-teckningar.py): fisken och blomman, annars hela saken
            a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '8', '--slat', '11' if k_ == 'fisk' else '6'], check=True, stdout=subprocess.DEVNULL)
        k = json.loads(K.read_text()); k['detaljer'] = DETALJER.get(k_, []); k.update(EXTRA.get(k_, {})); k.update({'pommes': DETALJER['pommes'][0]} if k_ == 'fisk' else {}); K.write_text(json.dumps(k))
def bara_fika():
    """--fika: bara rosen, dess lager, konturerna och deras mått (29/12). Alla andra bilder ligger orörda"""
    global LAGER; ut = H / 'src/london_matt.rs'; fore = ut.read_text(); SEDDA.update(Image.open(f).size for f in MED.glob('london*') if '-ros-' not in f.name and 'fisk-pommes-fika' not in f.name); [f.unlink() for f in MED.glob('london-ros-*.png')]; X = json.loads((L / 'matt.json').read_text()); wh = {}
    for n, h, c, _ in LAGER:
        if n.startswith('ros-') : lager(n, oppna(n), h, c)
    saker(wh, ('fisk-pommes', 'ros'))
    rader = [r for r in fore.splitlines() if not r.startswith(('pub const ROS_', 'pub const FISK_WH'))]; rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items() if c.startswith('ROS')] + [f'pub const {c}: [f64; 2] = {[float(q) for q in v]};' for c, v in wh.items()] + [f"pub const ROS_LAGER: [[f64; 4]; 4] = {[[float(q) for q in v] for v in X['ROS_LAGER']]};"]
    ut.write_text('\n'.join(rader) + '\n')
def main():
    M.mkdir(exist_ok=True); [f.unlink() for f in M.glob('london*') if not f.is_symlink()]          # inga gamla bilder kvar: allt i mappen byggs in i programmet
    for n, h, c, liten in LAGER:
        im = oppna(n); lager(c.lower().replace('_', '-') if c == 'RAD_LANGT' else n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    matt = next(q for q in ((2043 - n, 1149 - n // 2) for n in range(40)) if q not in SEDDA); SEDDA.add(matt); im = Image.open(L / 'london.jpg').resize(matt, Image.LANCZOS); im.save(M / 'london.jpg', quality=93); print('london.jpg', matt)          # ett eget mått, inte en annan stads
    wh = {}
    saker(wh)
    # dockorna: delens ruta i riggens px (1024), -liten till slutet och fikan
    rutor = {}; P = {}
    for djur, sl in (('korp', .36), ('pelikan', .42)):
        D = A / 'dockor' / djur; rutor[djur] = {}; P[djur] = json.loads((D / 'punkter.json').read_text()); L_ = json.loads((D / f'{djur}-rigg.json').read_text())['lager']
        for d in L_ + [f'kant-{q}' for q in L_]:          # kant-: delens vita siluett, längst bak
            im = Image.open(D / f'cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'london-{namn}-{d}.png')
    (H / 'src/london-rutor.json').write_text(json.dumps(rutor) + '\n'); skriv(wh, P); print(len(SEDDA), 'mått')
def skriv(wh, P):
    X = json.loads((L / 'matt.json').read_text())          # mått som läses av på bilderna: horisonten, murens ovansida, dörrarna, urtavlan
    tal = lambda v: f'"{v}"' if isinstance(v, str) else repr(float(v)); typ = lambda v: '&str' if isinstance(v, str) else 'f64'
    rader = ['//! Måtten på Londons bilder (134), skrivna av ../klipp-london.py: ändra inte för hand. Talen: avsnitt/134-bussen-till-london/lager/matt.json', 'use crate::paris_matt::Bild;']
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f'pub const {c}: [f64; {len(v)}] = {[float(q) for q in v]};' for c, v in wh.items()]
    form = lambda v: (f'[{form(v[0])[0]}; {len(v)}]', [form(q)[1] for q in v]) if isinstance(v, list) else ('f64', float(v))
    rader += [f'pub const {n}: {form(v)[0]} = {form(v)[1]};' if isinstance(v, list) else f'pub const {n}: {typ(v)} = {tal(v)};' for n, v in X.items()]
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    (H / 'src/london_matt.rs').write_text('\n'.join(rader) + '\n')
if __name__ == '__main__': assert '--matt' not in sys.argv or 'LONDON_MEDIA' in os.environ; bara_fika() if '--fika' in sys.argv else main()
