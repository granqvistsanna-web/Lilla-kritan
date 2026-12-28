#!/usr/bin/env python3
"""128: lägger Berlins lager, dockorna och fikans saker i media/ som berlin-*.png och berlin.jpg, och skriver src/berlin_matt.rs och src/berlin-rutor.json (python3 klipp-berlin.py).
Som klipp-paris.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering.
Namnen styr vinden och skuggan i paris::stall: "trad" vajar mest, "hack" lite, "gata" och "lykta" inte. Mått som läses av på bilderna: avsnitt/128-bussen-till-berlin/lager/matt.json."""
import io, json, os, re, subprocess, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parents[3]; A = Path(os.environ.get('AVSNITTET', R / 'avsnitt/128-bussen-till-berlin')); L = A / 'lager'; M = Path(__file__).parent / 'media'; F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
SEDDA = {Image.open(f).size for f in M.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('berlin')}; BILD = {}
def skriv(f, data):          # bara det som ändrats, och i ett svep: ett bygge som läser mappen samtidigt får aldrig en halv fil
    if f.exists() and f.read_bytes() == data: return
    t = Path(__file__).parent / f'.{f.name}.ny'; t.write_bytes(data); os.replace(t, f)
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    q = io.BytesIO(); im.save(q, 'PNG', optimize=True); skriv(M / ut, q.getvalue()); return im
def lager(namn, im, h, const): im = spara(im, h, f'berlin-{namn}.png'); BILD[const] = (f'berlin-{namn}.png', im.width / im.height); print(namn, im.size); return im
oppna = lambda f: Image.open(L / f'{f}.png').convert('RGBA')
DIS = (206, 224, 236)          # himlens ton vid horisonten
def dis(im, t): r = np.asarray(im).astype(float); r[..., :3] = r[..., :3] * (1 - t) + np.array(DIS) * t; return Image.fromarray(r.clip(0, 255).astype('uint8'))
X = json.loads((L / 'matt.json').read_text()); DETALJER = json.loads((Path(__file__).parent / 'berlin-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
def main():
    # (lagrets fil, namnet i media, höjden, konstanten, höjden på den lilla kopian)
    for fil, n, h, c, liten in (('gatlykta', 'gatlykta', 584, 'LYKTA', 0), ('husrad', 'husrad', 900, 'GATA', 0), ('lind', 'lind-trad', 760, 'LIND', 0), ('lind-smal', 'lindsmal-trad', 500, 'LIND_LAGT', 0), ('ek', 'ek-trad', 780, 'EK', 0), ('hack', 'hack', 240, 'HACK', 0), ('hack-hog', 'hack-hog', 470, 'HACK_HOG', 0),
                                ('buske', 'buske-hack', 380, 'BUSKE', 0), ('bod', 'bod', 640, 'BOD', 0), ('lovhog', 'lovhog', 260, 'LOVHOG', 0), ('ekblad-1', 'ekblad-1', 120, 'LOV1', 0), ('ekblad-2', 'ekblad-2', 118, 'LOV2', 0), ('ekollon', 'ekollon', 116, 'EKOLLON', 0),
                                ('sparvagn', 'sparvagn', 1000, 'SPARVAGN', 330), ('stenbjorn', 'stenbjorn', 1500, 'STENBJORN', 400), ('port', 'port', 1000, 'PORT', 0), ('hastar', 'hastar', 900, 'HASTAR', 0), ('lindblad', 'lindblad', 190, 'LINDBLAD', 0)):
        im = oppna(fil); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    g = oppna('husrad'); k = g.crop((0, 0, round(g.width * X['KORT']), g.height)); lager('husrad-kort', k, 860, 'GATA_KORT'); lager('husrad-langt', dis(g, .5), 200, 'GATA_LANGT')          # raden efter sidogatan slutar mellan två hus
    p = oppna('port'); lager('port-topp', p.crop((0, round(p.height * X['TOPP'][0]), p.width, round(p.height * X['TOPP'][1]))), None, 'PORT_TOPP')          # takkanten i klippet på hästarna
    Image.open(L / 'berlin.jpg').resize((2046, 1150), Image.LANCZOS).save(j := io.BytesIO(), 'JPEG', quality=93); skriv(M / 'berlin.jpg', j.getvalue())
    # fikans saker och deras konturer
    wh = {}
    for n, b, c in (('munk', 900, 'MUNK'), ('torn', 900, 'TORN'), ('kringla', 900, 'KRINGLA')):
        im = oppna(f'{n}-fika'); q = min(1, b / im.width); im = spara(im.resize((round(im.width * q), round(im.height * q)), Image.LANCZOS), None, f'berlin-{n}-fika.png'); wh[f'{c}_WH'] = im.size; d = im if n == 'torn' else oppna(f'{n}-disk'); lager(f'{n}-fika-liten', d, 640 if n == 'torn' else round(300 * d.height / d.width), f'{c}_LITEN'); K = F / f'form-berlin-{n}-kontur.json'
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; a = np.pad(a, ((20, 20), (20, 20), (0, 0))); Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '8'], check=True, stdout=subprocess.DEVNULL)
        k = json.loads(K.read_text()); k['d'] = DETALJER.get(f'{n}-kontur') or re.sub(r'-?[\d.]+', lambda m: f'{float(m[0]) - 20:.1f}', k['d']); k['start'] = [q - 20 for q in k['start']]; k['detaljer'] = DETALJER[n]; k.update(hornradie=.02, detalj_bred=.6 if n == 'torn' else .8); K.write_text(json.dumps(k))
    # dockorna: delens ruta i riggens px (1024), -liten till slutet och fikan
    rutor, P = {}, {}
    for djur, sl in (('sparv', .3), ('vildsvin', .42)):
        rutor[djur] = {}; P[djur] = json.loads((A / f'dockor/{djur}/punkter.json').read_text())
        L_ = json.loads((A / f'dockor/{djur}/{djur}-rigg.json').read_text())['lager']
        for d in L_ + [f'kant-{q}' for q in L_]:          # kant-: delens vita siluett, längst bak
            im = Image.open(A / f'dockor/{djur}/cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'berlin-{namn}-{d}.png')
    skriv(Path(__file__).parent / 'src/berlin-rutor.json', (json.dumps(rutor) + '\n').encode())
    rader = ['//! Måtten på Berlins bilder (128), skrivna av ../klipp-berlin.py: ändra inte för hand. Talen: avsnitt/128-bussen-till-berlin/lager/matt.json', 'use crate::paris_matt::Bild;']
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f'pub const {c}: [f64; 2] = [{w}., {h}.];' for c, (w, h) in wh.items()]
    rader += [f'pub const {n}: f64 = {float(v)};' if not isinstance(v, list) else f'pub const {n}: [f64; {len(v)}] = {[float(q) for q in v]};' for n, v in X.items() if n not in ('KORT', 'TOPP')]
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    skriv(Path(__file__).parent / 'src/berlin_matt.rs', ('\n'.join(rader) + '\n').encode())
if __name__ == '__main__': main()
