#!/usr/bin/env python3
"""132: lägger Kapstadens lager, dockorna och fikans saker i media-b/ (bildmappen för 130–132, ../media-b.sh) som kapstaden-*.png och kapstaden.jpg, och skriver src/kapstaden_matt.rs och src/kapstaden-rutor.json (python3 klipp-kapstaden.py, efter lager/klipp.py och dockor/bygg.py).
Som klipp-tokyo.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering.
media-b/ läses in när kresa-stopp-b byggs, så filerna läggs dit först när byggena är släppta: --matt skriver bara måtten i src/ och lägger bilderna i KAPSTADEN_MEDIA."""
import json, os, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; R = H.parents[2]; A = R / 'avsnitt/132-bussen-till-kapstaden'; L = A / 'lager'; MED = H / 'media-b'; M = Path(os.environ.get('KAPSTADEN_MEDIA', MED)); F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
MAPPAR = [MED, *(H.parent / m / 'media' for m in ('nalle-flow/fika', 'nalle-flow/intro', 'utsidan', 'savann-prov/fframes'))]          # crates vars bilder ritas i samma film
SEDDA = {Image.open(f).size for m in MAPPAR if m.is_dir() for f in m.iterdir() if f.suffix in ('.png', '.jpg') and 'kapstaden' not in f.name}; BILD = {}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const): im = spara(im, h, f'kapstaden-{namn}.png'); BILD[const] = (f'kapstaden-{namn}.png', im.width / im.height); return im
oppna = lambda f: Image.open(L / f'{f}.png').convert('RGBA')
DETALJER = json.loads((H / 'kapstaden-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
# (lagret, höjden i px, konstanten, höjden på en liten kopia)
LAGER = (('laga-1', 520, 'LAGA1', 0), ('laga-skorpor', 560, 'SKORPHUS', 0), ('laga-3', 520, 'LAGA3', 0), ('buske', 420, 'BUSKE', 0), ('buske-liten', 260, 'BUSKE_LITEN', 0), ('buske-gron', 300, 'BUSKE_GRON', 0), ('gras-1', 190, 'GRASTUVA', 0), ('gras-2', 170, 'GRASTUVA2', 0),
         ('fyr', 1180, 'FYREN_B', 520), ('bat', 230, 'BAT', 0), ('dyn', 420, 'DYN', 0), ('dyn-lag', 240, 'DYN_LAG', 0), ('stenhog', 520, 'STENHOG', 0), ('sittsten', 260, 'SITTSTEN', 0), ('rund-sten', 280, 'RUND_STEN', 0), ('smastenar', 110, 'SMASTENAR', 0),
         ('berg', 1150, 'BERG', 420), ('molnbank', 330, 'BANK', 0), ('molnduk-1', 520, 'DUK', 0), ('molnduk-2', 500, 'DUK2', 0), ('platta-hus', 620, 'PLATTA_HUS', 250), ('hoga-hus', 1060, 'HOGA_HUS', 0))
NAMN = {'FYREN_B': 'FYREN_LITEN', 'PLATTA_HUS': 'PLATTA_LITEN'}
def horn(im, litet):
    """skorpans övre högra hörn går av längs en ojämn linje: bilden utan hörnet i samma ruta, biten för sig, och bitens ruta i skorpans px"""
    a = np.asarray(im).astype(int); b, h = im.size; x0, y0, x1, y1 = im.getchannel('A').point(lambda v: 255 * (v > 100)).getbbox(); d = .34 * (y1 - y0); n = 9; rng = np.random.default_rng(132)
    linje = [(x1 - 1.25 * d + (1.25 * d + 12) * i / (n - 1), y0 - 12 + (d + 12) * (i / (n - 1)) + (0 if i in (0, n - 1) else rng.uniform(-9, 9))) for i in range(n)]
    m = Image.new('L', (b * 2, h * 2)); ImageDraw.Draw(m).polygon([(2 * x, 2 * y) for x, y in linje + [(b, y0 + d), (b, 0), (linje[0][0], 0)]], fill=255); m = np.asarray(m.resize((b, h), Image.LANCZOS)) / 255.
    def med(w):          # brottytan är ljusare: inkråmet
        ut = np.asarray(im).astype(float).copy(); ut[..., 3] *= w; inne = ut[..., 3] > 128; djup = nd.distance_transform_edt(w > .5); z = np.clip((9 - djup) / 5, 0, 1) * (inne & (a[..., 3] > 128)); ut[..., :3] = ut[..., :3] * (1 - .75 * z[..., None]) + np.array([244, 214, 156.]) * .75 * z[..., None]; return Image.fromarray(ut.clip(0, 255).astype(np.uint8))
    rest, bit = med(1 - m), med(m); r = bit.getchannel('A').point(lambda v: 255 * (v > 8)).getbbox(); spara(rest, round(h * litet), 'kapstaden-skorpan-rest.png'); spara(bit.crop(r), round((r[3] - r[1]) * litet), 'kapstaden-skorpan-horn.png'); return [r[0], r[1], r[2] - r[0], r[3] - r[1]]
def main():
    M.mkdir(exist_ok=True)
    for n, h, c, liten in LAGER:
        im = oppna(n); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, NAMN.get(c, f'{c}_LITEN'))
    matt = next(q for q in ((2043 - n, 1149 - n // 2) for n in range(40)) if q not in SEDDA); SEDDA.add(matt); im = Image.open(L / 'kapstaden.jpg').resize(matt, Image.LANCZOS); im.save(M / 'kapstaden.jpg', quality=93); print('kapstaden.jpg', matt)          # ett eget mått, inte en annan stads
    wh = {}
    # *_WH är sakens ruta, som konturen och strecken är mätta i. Själva bilden sparas så stor som den visas (visas: bredden i bild), eftersom varje bild tar bredd × höjd × 4 byte i programmet
    for n, hojd, c, visas in (('skorpan', 640, 'SKORPAN', 770), ('blomman', 760, 'BLOMMAN', 781), ('stenen', 900, 'STENEN', 810)):
        im = oppna(f'{n}-fika'); im = im.resize((round(im.width * hojd / im.height), hojd), Image.LANCZOS) if hojd < im.height else im; litet = min(1, visas / im.width); spara(im, round(im.height * litet), f'kapstaden-{n}-fika.png'); wh[f'{c}_WH'] = im.size; lager(f'{n}-fika-liten', im, 330, f'{c}_LITEN'); K = F / f'form-kapstaden-{n}-kontur.json'
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '8'], check=True, stdout=subprocess.DEVNULL)
        if n == 'skorpan': wh['SKORPAN_HORN'] = horn(im, litet)
        k = json.loads(K.read_text()); k['detaljer'] = DETALJER.get(n, []); K.write_text(json.dumps(k))
    # dockorna: delens ruta i riggens px (1024), -liten till slutet och fikan
    rutor = {}; P = {}
    for djur, sl in (('parlhona', .42), ('klippgravling', .42)):
        D = A / 'dockor' / djur; rutor[djur] = {}; P[djur] = json.loads((D / 'punkter.json').read_text()); L_ = json.loads((D / f'{djur}-rigg.json').read_text())['lager']
        for d in L_ + [f'kant-{q}' for q in L_]:          # kant-: delens vita siluett, längst bak
            im = Image.open(D / f'cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'kapstaden-{namn}-{d}.png')
    lager('klippgravling-boll', Image.open(A / 'dockor/klippgravling/boll.png').convert('RGBA'), 420, 'BOLL')
    (H / 'src/kapstaden-rutor.json').write_text(json.dumps(rutor) + '\n'); skriv(wh, P); print(len(SEDDA), 'mått')
def skriv(wh, P):
    X = json.loads((L / 'matt.json').read_text())          # mått som läses av på bilderna: horisonten, bergets kant, stenens yta
    tal = lambda v: f'"{v}"' if isinstance(v, str) else repr(float(v)); typ = lambda v: '&str' if isinstance(v, str) else 'f64'
    rader = ['//! Måtten på Kapstadens bilder (132), skrivna av ../klipp-kapstaden.py: ändra inte för hand. Talen: avsnitt/132-bussen-till-kapstaden/lager/matt.json', 'use crate::paris_matt::Bild;']
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + ['pub const LAGA: [Bild; 3] = [LAGA1, SKORPHUS, LAGA3];'] + [f'pub const {c}: [f64; {len(v)}] = {[float(q) for q in v]};' for c, v in wh.items()]
    rader += [f'pub const {n}: [f64; {len(v)}] = {[float(q) for q in v]};' if isinstance(v, list) else f'pub const {n}: {typ(v)} = {tal(v)};' for n, v in X.items()]
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    (H / 'src/kapstaden_matt.rs').write_text('\n'.join(rader) + '\n')
if __name__ == '__main__': assert '--matt' not in sys.argv or 'KAPSTADEN_MEDIA' in os.environ; main()
