#!/usr/bin/env python3
"""127: lägger Stockholms lager, dockorna och fikans saker i media/ som stockholm-*.png och stockholm.jpg, och skriver src/stockholm_matt.rs och src/stockholm-rutor.json (python3 klipp-stockholm.py). Som klipp-paris.py:
varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering."""
import json, runpy, subprocess, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parents[3]; A = R / 'avsnitt/127-bussen-till-stockholm'; L = A / 'lager'; M = Path(__file__).parent / 'media'; F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
SEDDA = {Image.open(f).size for f in M.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('stockholm')}; BILD = {}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const): im = spara(im, h, f'stockholm-{namn}.png'); BILD[const] = (f'stockholm-{namn}.png', im.width / im.height); print(namn, im.size); return im
def dis(im, t, farg): r = np.asarray(im).astype(float); r[..., :3] = r[..., :3] * (1 - t) + np.array(farg) * t; return Image.fromarray(r.clip(0, 255).astype('uint8'))
oppna = lambda f: Image.open(L / f'{f}.png').convert('RGBA')
DIS = (196, 222, 238)          # himlens ton vid horisonten
MATT = json.loads((L / 'matt.json').read_text())          # det som läses av på bilderna, i delar av bredden och höjden (horisonten i fönstrets 923 px)
B0 = {'bulle': (970, 719), 'dalahast': (804, 806), 'tag': (960, 436)}          # bildens mått när strecken mättes
DETALJER = json.loads((Path(__file__).parent / 'stockholm-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
RITA = runpy.run_path(str(L / 'rita.py')); HALL = RITA['HALL']          # strandhällens höjdprofil: bäverns fötter följer den
def main():
    # (lager, höjd, konstant, den lilla kopians höjd)
    for n, h, c, liten in (('husrad', 860, 'GATA', 300), ('gamlastan', 560, 'GAMLA', 345), ('gatlykta', 584, 'LYKTA', 0), ('bjork', 1000, 'BJORK', 0), ('bjork-lutar', 860, 'BJORKLUT', 0), ('tall', 700, 'TALL', 0), ('kiosk-hog', 640, 'KIOSK', 410), ('kiosk-rod', 402, 'KIOSK_ROD', 0),
                           ('klippkulle', 300, 'KULLE', 0), ('klipphall', 260, 'HALLEN2', 0), ('stenar', 190, 'STENAR', 0), ('grastuva', 150, 'TUVA', 0), ('gren', 420, 'GREN', 130), ('lov', 420, 'LOV', 0), ('gnaggren', 220, 'GNAGGREN', 0),
                           ('globen', 860, 'GLOB', 360), ('o-stor', 330, 'O_STOR', 0), ('o-tallar', 330, 'TALLO', 0), ('o-liten', 260, 'O_LITEN', 0),
                           ('farja', 740, 'FARJA', 430), ('stadshuset', 2600, 'STADSHUS', 0), ('sida', 500, 'SIDA', 0), ('racke', 240, 'RACKE', 0), ('kaj', 208, 'KAJ', 0), ('park', 176, 'PARK', 0), ('strand', 227, 'STRAND', 100), ('bullfat', 220, 'BULLFAT', 0), ('stadsgront', 260, 'STADSGRONT', 122), ('stadskaj', 100, 'STADSKAJ', 49), ('ramp', 40, 'RAMP', 0), ('tunnel', 741, 'TUNNEL', 0)):
        im = oppna(n); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    lager('husrad-langt', dis(oppna('husrad'), .42, DIS), 250, 'GATA_LANGT'); lager('o-langt', dis(oppna('o-tallar'), .5, DIS), 110, 'O_LANGT')
    Image.open(L / 'stockholm.jpg').resize((2052, 1154), Image.LANCZOS).save(M / 'stockholm.jpg', quality=93)
    # fikans saker och deras konturer
    wh = {}
    for n, b, c in (('bulle', (970, None), 'BULLE'), ('dalahast', (None, 806), 'DALAHAST'), ('tag', (960, None), 'TAG')):
        im = oppna('bulle-fika' if n == 'bulle' else n); k = min(1, b[0] / im.width if b[0] else b[1] / im.height); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); im = spara(im, None, f'stockholm-{n}-fika.png'); wh[f'{c}_WH'] = im.size
        lager(f'{n}-fika-liten', im, 230 if n != 'tag' else 300, f'{c}_LITEN'); K = F / f'form-stockholm-{n}-kontur.json'
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '6'], check=True)
        k = json.loads(K.read_text()); sx, sy = im.width / B0[n][0], im.height / B0[n][1]; assert abs(sx - 1) < .02 and abs(sy - 1) < .03, (n, im.size); k['detaljer'] = DETALJER[n]; k['d'] = DETALJER.get(f'{n}_d', k['d']);   # fatet är en ren ellips, tåget har raka kanter
        k.update(hornradie=.03 if n == 'bulle' else .008, detalj_bred=.78); K.write_text(json.dumps(k))          # raka kanter är raka, hörn är hörn (kraven 28/12)
    lager('hydda', oppna('hydda'), 420, 'HYDDA')          # högen av pinnar på stranden före stopp 3
    # dockorna: delens ruta i riggens px (1024), -liten till slutet
    rutor = {}; P = {}
    for djur, sl in (('koltrast', .42), ('baver', .5)):
        rutor[djur] = {}; P[djur] = json.loads((A / f'dockor/{djur}/punkter.json').read_text())
        L_ = json.loads((A / f'dockor/{djur}/{djur}-rigg.json').read_text())['lager']
        for d in L_ + [f'kant-{q}' for q in L_]:          # kant-: delens vita siluett, längst bak
            im = Image.open(A / f'dockor/{djur}/cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'stockholm-{namn}-{d}.png')
    (Path(__file__).parent / 'src/stockholm-rutor.json').write_text(json.dumps(rutor) + '\n')
    rader = ['//! Måtten på Stockholms bilder (127), skrivna av ../klipp-stockholm.py: ändra inte för hand.', 'use crate::paris_matt::Bild;']
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f'pub const {c}: [f64; 2] = [{w}., {h}.];' for c, (w, h) in wh.items()]
    rader += [f'pub const {n}: f64 = {float(v)};' for n, v in MATT.items() if not isinstance(v, list)] + [f'pub const {n}: [f64; 2] = {[float(q) for q in v]};' for n, v in MATT.items() if isinstance(v, list) and not isinstance(v[0], list)]
    rader += [f'pub const {n}: [[f64; 2]; {len(v)}] = {[[float(a), float(b)] for a, b in v]};' for n, v in {**{n: v for n, v in MATT.items() if isinstance(v, list) and isinstance(v[0], list)}, 'HALL': HALL}.items()]
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    m, r, t = RITA['TUNNEL']; y = oppna('tunnel').height - 40; rader.append(f'pub const TUNNEL_MYNNING: [f64; 4] = [{m - 1}., {r}., {t}., {y}.];')          # mitten, halva bredden, höjden och rälsen i tunnel.png
    (Path(__file__).parent / 'src/stockholm_matt.rs').write_text('\n'.join(rader) + '\n')
if __name__ == '__main__': main()
