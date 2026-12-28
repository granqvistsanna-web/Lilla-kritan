#!/usr/bin/env python3
"""136: lägger Oslos lager, dockorna och fikans saker i media-c/ (bildmappen för 134–137, ../media-b.sh c) som oslo-*.png och oslo.jpg, och skriver src/oslo_matt.rs och src/oslo-rutor.json (python3 klipp-oslo.py, efter lager/klipp.py och dockor/bygg.py).
Som klipp-tokyo.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering.
media-c/ läses in när kresa-stopp-c byggs, så filerna läggs dit först när byggena är släppta: --matt skriver bara måtten i src/ och lägger bilderna i OSLO_MEDIA."""
import json, os, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; R = H.parents[2]; A = R / 'avsnitt/136-bussen-till-oslo'; L = A / 'lager'; MED = H / 'media-c'; M = Path(os.environ.get('OSLO_MEDIA', MED)); F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
MAPPAR = [MED, *(H.parent / m / 'media' for m in ('nalle-flow/fika', 'nalle-flow/intro', 'utsidan', 'savann-prov/fframes'))]          # crates vars bilder ritas i samma film
SEDDA = {Image.open(f).size for m in MAPPAR if m.is_dir() for f in m.iterdir() if f.suffix in ('.png', '.jpg') and 'oslo' not in f.name}; BILD = {}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const): im = spara(im, h, f'oslo-{namn}.png'); BILD[const] = (f'oslo-{namn}.png', im.width / im.height); return im
oppna = lambda f: Image.open(L / f'{f}.png').convert('RGBA')
DETALJER = json.loads((H / 'oslo-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
# (lagret, höjden i px, konstanten, höjden på en liten kopia)
LAGER = (('gren', 330, 'GREN', 0), ('granris', 300, 'GRANRIS', 0), ('gran-stor', 1250, 'GRAN1', 0), ('gran-2', 560, 'GRAN2', 0), ('gran-3', 330, 'GRAN3', 0), ('skog', 760, 'SKOG', 250),
         ('hus-rott', 560, 'HUS_ROTT', 0), ('hus-gult', 600, 'HUS_GULT', 0), ('hus-vitt', 330, 'HUS_VITT', 0), ('skrov', 640, 'SKROV', 270), ('segel', 700, 'SEGEL', 330), ('klippa', 260, 'KLIPPA', 0),
         ('driva-hog', 430, 'DRIVA_HOG', 0), ('driva-lag', 170, 'DRIVA_LAG', 0), ('blad', 230, 'BLAD', 0), ('buske', 210, 'BUSKE', 0), ('staket', 260, 'STAKET', 0), ('backe', 1050, 'BACKE', 460), ('fat-vafflor', 200, 'FAT_VAFFLOR', 0))
NAMN = {}
def hjartat(im, litet):
    """ett av våfflans fem hjärtan för sig (det snett nere till höger), och våfflan utan det, i samma ruta: fatets färg där hjärtat låg. HJARTA i matt.json: fatets mitt, hjärtats riktning (grader, 0 = höger, + = nedåt), våfflans radie och syltens radie, i andelar av bredden"""
    X = json.loads((L / 'matt.json').read_text())['_HJARTA']; a = np.asarray(im).astype(float); h, b = a.shape[:2]; y, x = np.mgrid[:h, :b]; dx, dy = x - X[0] * b, y - X[1] * h; r = np.hypot(dx, dy); v = (np.degrees(np.arctan2(dy, dx)) - X[2] + 180) % 360 - 180
    vaffla = (a[..., 0] > a[..., 2] + 15) & (a[..., 3] > 100); m = nd.binary_fill_holes(nd.binary_opening(vaffla & (a[..., 1] > 88) & (np.abs(v) < 36) & (r > X[4] * b) & (r < X[3] * b), iterations=2)); mj = nd.gaussian_filter(m.astype(float), 1.0)
    fat = np.median(a[(~vaffla) & (a[..., 3] > 200) & (r > X[3] * b * .9)][:, :3], 0); korn = nd.gaussian_filter(np.random.default_rng(136).normal(0, 6, (h, b)), 1)[..., None]
    rest = a.copy(); w = nd.gaussian_filter(nd.binary_dilation(m, iterations=3).astype(float), 1.0)[..., None]; w = w * ~(vaffla & ~m)[..., None]; rest[..., :3] = rest[..., :3] * (1 - w) + (fat + korn) * w; bit = a.copy(); bit[..., 3] = mj * 255
    for q, n in ((rest, 'rest'), (bit, 'hjarta')): spara(Image.fromarray(q.clip(0, 255).astype(np.uint8)), round(h * litet), f'oslo-vafflan-{n}.png')
    return [float(np.cos(np.radians(X[2]))), float(np.sin(np.radians(X[2])))]
def main():
    M.mkdir(exist_ok=True)
    for n, h, c, liten in LAGER:
        im = oppna(n); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, NAMN.get(c, f'{c}_LITEN'))
    matt = next(q for q in ((2043 - n, 1149 - n // 2) for n in range(40)) if q not in SEDDA); SEDDA.add(matt); im = Image.open(L / 'oslo.jpg').resize(matt, Image.LANCZOS); im.save(M / 'oslo.jpg', quality=93); print('oslo.jpg', matt)          # ett eget mått, inte en annan stads
    wh = {}
    # *_WH är sakens ruta, som konturen och strecken är mätta i. Själva bilden sparas så stor som den visas (visas: bredden i bild), eftersom varje bild tar bredd × höjd × 4 byte i programmet
    for n, hojd, c, visas in (('vafflan', 760, 'VAFFLAN', 740), ('granen', 860, 'GRANEN', 600), ('fagelbordet', 860, 'FAGELBORDET', 640)):
        im = oppna(f'{n}-fika'); im = im.resize((round(im.width * hojd / im.height), hojd), Image.LANCZOS) if hojd < im.height else im; litet = min(1, visas / im.width); spara(im, round(im.height * litet), f'oslo-{n}-fika.png'); wh[f'{c}_WH'] = im.size; lager(f'{n}-fika-liten', im, 340, 'FAGELBORD' if n == 'fagelbordet' else f'{c}_LITEN'); K = F / f'form-oslo-{n}-kontur.json'
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '8'], check=True, stdout=subprocess.DEVNULL)
        if n == 'vafflan': wh['HJARTA_UT'] = hjartat(im, litet)
        k = json.loads(K.read_text()); k['detaljer'] = DETALJER.get(n, []); K.write_text(json.dumps(k))
    # dockorna: delens ruta i riggens px (1024), -liten till slutet och fikan
    rutor = {}; P = {}
    for djur, sl in (('domherre', .42), ('radjur', .42)):
        D = A / 'dockor' / djur; rutor[djur] = {}; P[djur] = json.loads((D / 'punkter.json').read_text()); L_ = json.loads((D / f'{djur}-rigg.json').read_text())['lager']
        for d in L_ + [f'kant-{q}' for q in L_]:          # kant-: delens vita siluett, längst bak
            im = Image.open(D / f'cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'oslo-{namn}-{d}.png')
    (H / 'src/oslo-rutor.json').write_text(json.dumps(rutor) + '\n'); skriv(wh, P); print(len(SEDDA), 'mått')
def skriv(wh, P):
    X = json.loads((L / 'matt.json').read_text())          # mått som läses av på bilderna: horisonten, backens kant, grenens yta
    tal = lambda v: f'"{v}"' if isinstance(v, str) else repr(float(v)); typ = lambda v: '&str' if isinstance(v, str) else 'f64'
    rader = ['//! Måtten på Oslos bilder (136), skrivna av ../klipp-oslo.py: ändra inte för hand. Talen: avsnitt/136-bussen-till-oslo/lager/matt.json', 'use crate::paris_matt::Bild;']
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f'pub const {c}: [f64; {len(v)}] = {[float(q) for q in v]};' for c, v in wh.items()]
    rader += [f'pub const {n}: [[f64; 2]; {len(v)}] = {[[float(q) for q in p] for p in v]};' if isinstance(v, list) and isinstance(v[0], list) else f'pub const {n}: [f64; {len(v)}] = {[float(q) for q in v]};' if isinstance(v, list) else f'pub const {n}: {typ(v)} = {tal(v)};' for n, v in X.items() if n[0] != '_']
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    (H / 'src/oslo_matt.rs').write_text('\n'.join(rader) + '\n')
if __name__ == '__main__': assert '--matt' not in sys.argv or 'OSLO_MEDIA' in os.environ; main()
