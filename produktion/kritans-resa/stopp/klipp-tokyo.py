#!/usr/bin/env python3
"""129: lägger Tokyos lager, dockorna och fikans saker i media/ som tokyo-*.png och tokyo.jpg, och skriver src/tokyo_matt.rs och src/tokyo-rutor.json (python3 klipp-tokyo.py).
Som klipp-kopenhamn.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering."""
import json, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parents[3]; A = R / 'avsnitt/129-bussen-till-tokyo'; L = A / 'lager'; M = Path(__file__).parent / 'media'; F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
SEDDA = {Image.open(f).size for f in M.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('tokyo')}; BILD = {}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const): im = spara(im, h, f'tokyo-{namn}.png'); BILD[const] = (f'tokyo-{namn}.png', im.width / im.height); return im
oppna = lambda f: Image.open(L / f'{f}.png').convert('RGBA')
DETALJER = json.loads((Path(__file__).parent / 'tokyo-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
def tussar(im):
    """tallens tre största gröna tussar som egna bilder (fikan låter dem gunga en i taget ovanpå hela tallen): rutor i bildens px, uppifrån"""
    a = np.asarray(im).astype(int); g = nd.binary_opening((a[..., 3] > 120) & (a[..., 1] > a[..., 0] + 8), iterations=5); m, n = nd.label(g); st = np.argsort(nd.sum(g, m, range(1, n + 1)))[::-1][:3] + 1; ut = []
    for j in sorted(st, key=lambda j: np.where(m == j)[0].mean()):
        hel = nd.binary_fill_holes(nd.binary_dilation(m == j, iterations=5)); r = nd.find_objects(hel.astype(int))[0]; b = np.asarray(im).copy(); b[..., 3] = np.minimum(b[..., 3], nd.gaussian_filter(hel * 255., 1.2)); y, x = r[0].start, r[1].start
        spara(Image.fromarray(b[r]), None, f'tokyo-tuss-{len(ut)}.png'); ut.append([x, y, r[1].stop - x, r[0].stop - y])
    assert len(ut) == 3, 'tallen ska ha tre tussar'; return ut
LAGER = (('husrad', 760, 'HUSRAD', 0), ('gatlykta', 584, 'LYKTA', 0), ('buske', 260, 'BUSKE', 0), ('buskar', 300, 'BUSKAR', 0), ('mur', 420, 'MUR', 0), ('rishus', 940, 'RISHUS', 0), ('bro', 620, 'BRO', 0), ('tall', 1040, 'TALL', 0), ('blad', 110, 'BLAD', 0), ('blad-3', 190, 'BLAD3', 0), ('stenar', 150, 'STENAR', 0),
                           ('tag-nos', 460, 'TAG_NOS', 230), ('tag-vagn', 460, 'TAG_VAGN', 230), ('perrongtak', 700, 'PERRONGTAK', 0), ('perrong', 160, 'PERRONG', 0), ('gren', 900, 'GREN', 0), ('fagel-rygg', 520, 'FAGEL_RYGG', 0), ('karp-vit', 300, 'KARP_VIT', 0), ('karp-gul', 280, 'KARP_GUL', 0),
                           ('korsbarstrad', 1350, 'TRAD_STOR', 680), ('korsbarstrad-litet', 760, 'TRAD_LITEN', 0), ('kvist', 900, 'KVIST', 0), ('kron-1', 150, 'KRON1', 0), ('kron-2', 130, 'KRON2', 0), ('kron-3', 90, 'KRON3', 0), ('matta', 150, 'MATTA', 0), ('rod-lykta', 380, 'LYKTA_ROD', 0), ('rod-lykta-oval', 400, 'LYKTA_OVAL', 0))
def bara(namn):
    """provbiten: bara de här lagren (och bakgrunden om den finns) in i media, och deras rader i tokyo_matt.rs"""
    for n, h, c, liten in LAGER:
        if n in namn: im = oppna(n); lager(n, im, h, c); liten and lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    if (L / 'tokyo.jpg').exists(): Image.open(L / 'tokyo.jpg').resize((2047, 1151), Image.LANCZOS).save(M / 'tokyo.jpg', quality=93)
    f = Path(__file__).parent / 'src/tokyo_matt.rs'; s = f.read_text()
    for c, (fil, q) in BILD.items(): s, n = re.subn(rf'pub const {c}: Bild = .*', f'pub const {c}: Bild = ("{fil}", {q:.4f});', s); assert n == 1, c
    f.write_text(s); print(*BILD)
def main():
    for n, h, c, liten in LAGER:
        im = oppna(n); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    Image.open(L / 'tokyo.jpg').resize((2047, 1151), Image.LANCZOS).save(M / 'tokyo.jpg', quality=93)
    # fikans saker och deras konturer
    wh = {}
    for n, hojd, c in (('risboll', 760, 'RISBOLL'), ('tall-fika', 900, 'TALLEN'), ('bro-fika', 560, 'BRON')):
        im = spara(oppna(n), hojd, f'tokyo-{n}-fika.png'); wh[f'{c}_WH'] = im.size; lager(f'{n}-fika-liten', im, 330, f'{c}_LITEN'); K = F / f'form-tokyo-{n}-kontur.json'
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); a[..., 3] = (nd.binary_fill_holes(a[..., 3] > 100) if n != 'bro-fika' else a[..., 3] > 100) * 255; Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '8'], check=True, stdout=subprocess.DEVNULL)
        if n == 'tall-fika': wh['TUSSAR'] = tussar(im)
        k = json.loads(K.read_text()); k['detaljer'] = DETALJER.get(n, []); K.write_text(json.dumps(k))
    # dockorna: delens ruta i riggens px (1024), -liten till slutet
    rutor = {}; P = {}
    for djur, sl in (('karp', .42), ('fagel', .42)):
        rutor[djur] = {}; P[djur] = json.loads((A / f'dockor/{djur}/punkter.json').read_text())
        L_ = json.loads((A / f'dockor/{djur}/{djur}-rigg.json').read_text())['lager']
        for d in L_ + [f'kant-{q}' for q in L_]:          # kant-: delens vita siluett, längst bak
            im = Image.open(A / f'dockor/{djur}/cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'tokyo-{namn}-{d}.png')
    (Path(__file__).parent / 'src/tokyo-rutor.json').write_text(json.dumps(rutor) + '\n')
    X = json.loads((L / 'matt.json').read_text())          # mått som läses av på bilderna: horisonten, grenens yta, var fågeln sitter
    rader = ['//! Måtten på Tokyos bilder (129), skrivna av ../klipp-tokyo.py: ändra inte för hand. Talen: avsnitt/129-bussen-till-tokyo/lager/matt.json', 'use crate::paris_matt::Bild;']
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + ['pub const KRON: [Bild; 3] = [KRON1, KRON2, KRON3];'] + [f'pub const TUSSAR: [[f64; 4]; 3] = {[[float(v) for v in q] for q in wh.pop("TUSSAR")]};'] + [f'pub const {c}: [f64; 2] = [{w}., {h}.];' for c, (w, h) in wh.items()]
    rader += [f'pub const {n}: f64 = {float(v)};' if not isinstance(v, list) else f'pub const {n}: [f64; {len(v)}] = {[float(q) for q in v]};' for n, v in X.items()]
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    (Path(__file__).parent / 'src/tokyo_matt.rs').write_text('\n'.join(rader) + '\n'); print(len(SEDDA), 'mått')
if __name__ == '__main__': bara(sys.argv[1:]) if sys.argv[1:] else main()
