#!/usr/bin/env python3
"""123: lägger Madagaskars lager, dockorna och fikans saker i media/ som mada-*.png och madagaskar.jpg, och skriver src/mada_matt.rs och src/mada-rutor.json (python3 klipp-mada.py). Som klipp-havet.py:
varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering."""
import json, subprocess, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parents[3]; A = R / 'avsnitt/123-bussen-till-madagaskar'; L = A / 'lager'; M = Path(__file__).parent / 'media'; F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
SEDDA = {Image.open(f).size for f in M.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('mada')}; BILD = {}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(9) for b in range(9)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const):
    im = spara(im, h, f'mada-{namn}.png'); BILD[const] = (f'mada-{namn}.png', im.width / im.height); print(namn, im.size); return im
def dis(im, t, farg):
    r = np.asarray(im).astype(float); r[..., :3] = r[..., :3] * (1 - t) + np.array(farg) * t; return Image.fromarray(r.clip(0, 255).astype('uint8'))
oppna = lambda f: Image.open(f).convert('RGBA')
DIS = (244, 178, 168)          # himlens ton vid horisonten
# ---- måtten som läses av på bilderna (delar av bildens bredd och höjd) ----
GREN_OVAN = .395          # grenens ovansida
GREN_ROT = .8          # mitten av lövruskan där grenen går ut
GREN_STAM = .867          # stammens mitt vid marken
GREN_SITTER = .32          # där kameleonten sitter i slutet
FRAM = (.595, 0., 1., 1.)          # lövruskan (och stammen) som ritas framför djuret: x0, y0, x1, y1
HORISONT = 630          # där kullarna börjar, i fönstrets 923 px
LIGG = (.5, .7)          # där lemuren ligger på fikagrenen
MAGE = .93          # lemurens mage i sovbilden
# kritans detaljstreck i fikapausens saker, i bildens px (av bilderna)
DETALJER = {'sten': ['M 76 158 C 108 190 140 200 185 190 C 250 182 320 188 378 180 C 430 150 490 120 512 85 C 520 60 510 40 500 26', 'M 392 182 C 405 222 418 262 438 300', 'M 92 292 C 170 288 260 284 350 288'],
            'trad': ['M 30 172 C 110 165 190 138 262 142 C 340 150 420 122 500 108 C 545 102 590 100 622 106 C 640 135 700 140 750 134 C 800 142 850 156 905 156', 'M 362 150 C 392 180 408 212 396 244', 'M 392 180 C 420 226 470 252 505 206 C 520 176 530 150 532 126', 'M 566 122 C 548 160 524 200 542 242 C 580 214 640 214 690 156', 'M 372 330 C 330 400 316 500 346 636', 'M 566 318 C 622 390 640 480 612 560'],
            'gren': ['M 84 412 C 170 408 270 398 350 396', 'M 486 406 C 550 412 612 424 672 432', 'M 882 408 C 960 392 1040 376 1110 366', 'M 66 78 C 84 106 102 134 120 162', 'M 1134 36 C 1112 64 1092 92 1074 120']}
def prickfri(im):
    """de vita kornen mellan vassens och gräsets blad blir bladens färg"""
    a = np.asarray(im).copy(); g = a[..., :3].astype(float); med = np.stack([nd.median_filter(g[..., k], 21) for k in range(3)], -1); p = nd.binary_dilation((g.min(2) - med.min(2) > 22) & (a[..., 3] > 0), iterations=1)
    a[..., :3][p] = med[p]; return Image.fromarray(a)
def main():
    stammar, kanter = [], []
    for n, h, c, liten in (('gras-1', 400, 'GRAS1', 0), ('gras-2', 400, 'GRAS2', 0), ('vass', 640, 'VASS', 0), ('tuva', 130, 'TUVA', 0), ('sten', 190, 'STEN', 0), ('buske', 230, 'BUSKE', 110), ('baobab-1', 1240, 'BAOBAB1', 420), ('baobab-2', 700, 'BAOBAB2', 330), ('lagun', 190, 'LAGUN', 0)):
        im = oppna(L / f'{n}.png'); im = lager(n, prickfri(im) if n in ('vass', 'gras-1', 'gras-2') else im, h, c)
        if liten: lager(f'{n}-liten', dis(oppna(L / f'{n}.png'), .38, DIS), liten, f'{c}_LITEN')
        if n.startswith('baobab'): stammar.append(np.asarray(im)[..., 3] > 128)
    for i in (1, 2): lager(f'fjarran-{i}', dis(oppna(L / f'fjarran-{i}.png'), .5, DIS), 240 + i, f'FJARRAN{i}')
    # stammarnas högra kant uppifrån och ner, i delar av höjden från bildens mitt: geckons tår följer den
    for stam in stammar:
        h, w = stam.shape; kant = []
        for y in np.linspace(.3, .97, 24):
            rad = stam[round(y * h)]; x = round(w / 2)
            while x < w - 1 and rad[x]: x += 1
            kant.append((x - w / 2) / h)
        kanter.append(kant)
    # grenen: hela trädet, och det som ska framför djuret
    g = oppna(L / 'gren.png'); a = np.asarray(g).copy(); hh, ww = a.shape[:2]; yy, xx = np.mgrid[:hh, :ww]; x0, y0, x1, y1 = FRAM
    a[..., 3] = np.where((xx >= x0 * ww) & (xx <= x1 * ww) & (yy >= y0 * hh) & (yy <= y1 * hh), a[..., 3], 0); fram = Image.fromarray(a)
    g2 = lager('gren', g, 1000, 'GREN'); lager('gren-fram', fram.resize(g2.size, Image.LANCZOS), None, 'GREN_FRAM'); g3 = lager('gren-liten', g, 460, 'GREN_LITEN'); lager('gren-fram-liten', fram.resize(g3.size, Image.LANCZOS), None, 'GREN_FRAM_LITEN')
    Image.open(L / 'madagaskar.jpg').resize((2048, 1152), Image.LANCZOS).save(M / 'madagaskar.jpg', quality=93)
    # fikans saker och deras konturer
    wh = {}; KLART = lambda *f: all((A / x).exists() for x in f)          # det som inte är klippt än hoppas över, och måtten behåller sina gamla värden
    for n, f, b, c in (('sten', 'sten', (None, 700), 'STEN_WH'), ('trad', 'baobab-2', (720, None), 'TRAD_WH'), ('gren', 'fikagren', (None, 1200), 'GREN_WH')):
        if not (L / f'{f}.png').exists(): continue
        im = oppna(L / f'{f}.png'); k = min(1, b[0] / im.height if b[0] else b[1] / im.width); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); im = spara(im, None, f'mada-{n}-fika.png'); wh[c] = im.size
        K = F / f'form-mada-{n}-kontur.json'          # konturen ritas runt hela formen: hålen mellan grenarna fylls först
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); m = nd.binary_fill_holes(a[..., 3] > 100)
            if n == 'gren':          # bladskaften (y 120-265) är för smala för konturens rundning: de görs bredare först
                D = nd.distance_transform_edt; smalt = m & (D(~(D(m) > 13)) > 13); smalt[:120] = smalt[265:] = False; m |= D(~smalt) < 9
            a[..., 3] = m * 255; Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '4' if n == 'gren' else '10'], check=True)
        k = json.loads(K.read_text()); k['detaljer'] = DETALJER[n]; K.write_text(json.dumps(k))
    if KLART('lager/fikagren.png'): lager('gren-fika-liten', oppna(L / 'fikagren.png'), 170, 'GREN_FIKA_LITEN')
    if KLART('lager/lemur-sover.png'): wh['SOVER_WH'] = spara(oppna(L / 'lemur-sover.png'), 420, 'mada-lemur-sover.png').size
    # dockorna: delens ruta i riggens px (1024), -liten till slutet. Kameleonten i tre färger med samma rutor
    RF = Path(__file__).parent / 'src/mada-rutor.json'; rutor = json.loads(RF.read_text())
    for djur, sk, sl in (('lemur', 1, .42), ('flamingo', 1, .42), ('gecko', 1, .34), ('kameleont', 1, .42)):
        if not KLART(f'dockor/{djur}/punkter.json'): continue
        rutor[djur] = {}; delar = json.loads((A / f'dockor/{djur}/{djur}-rigg.json').read_text())['lager']
        for d in delar:
            for farg in ('', 'gul', 'rod') if djur == 'kameleont' else ('',):
                im = oppna(A / f'dockor/{djur}/cut/{djur}{farg}-{d}.png')
                if not farg: x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]
                im = im.crop((x0, y0, x1, y1))
                for namn, k in ((djur, sk), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'mada-{namn}{farg}-{d}.png')
    RF.write_text(json.dumps(rutor) + '\n')
    P = {d: json.loads((A / f'dockor/{d}/punkter.json').read_text()) for d in rutor if KLART(f'dockor/{d}/punkter.json')}          # fot, höft, näbb … (dockor/bygg.py)
    p2 = lambda v: f'[{v[0]:.1f}, {v[1]:.1f}]'
    rader = ['//! Måtten på Madagaskars bilder (123), skrivna av ../klipp-mada.py: ändra inte för hand.', '/// fil, bredd/höjd', "pub type Bild = (&'static str, f64);"]
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()]
    rader += [f'pub const {c}: [f64; 2] = [{w}., {h}.];' for c, (w, h) in wh.items()]
    rader += [f'pub const GREN_MATT: [f64; 3] = [{GREN_OVAN}, {GREN_ROT}, {GREN_STAM}];', f'pub const GREN_SITTER: f64 = {GREN_SITTER};', f'pub const HORISONT: f64 = {HORISONT}.;',
              f'pub const GREN_LIGG: [f64; 2] = [{LIGG[0]}, {LIGG[1]}];', f'pub const SOVER_MAGE: f64 = {MAGE};',
              '/// stammens högra kant på baobab-1 och baobab-2, jämnt från 30 % till 97 % av höjden', 'pub const STAM_KANTER: [[f64; 24]; 2] = [' + ', '.join('[' + ', '.join(f'{k:.4f}' for k in v) + ']' for v in kanter) + '];']
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = {p2(v)};' for d, q in P.items() for n, v in q.items()]
    MF = Path(__file__).parent / 'src/mada_matt.rs'; nya = {x.split('const ')[1].split(':')[0] for x in rader if 'const ' in x}
    gamla = [x + ';' for l in MF.read_text().splitlines() if l.startswith('pub const') for x in l.rstrip(';').split('; pub const ')]; gamla = [x if x.startswith('pub') else 'pub const ' + x for x in gamla]
    rader += [x for x in gamla if x.split('const ')[1].split(':')[0] not in nya]
    MF.write_text('\n'.join(rader) + '\n')
if __name__ == '__main__': main()
