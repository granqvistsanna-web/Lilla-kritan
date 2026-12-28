#!/usr/bin/env python3
"""130: lägger Washingtons lager, dockorna och fikans saker i media-b/ som washington-*.png och washington.jpg, och skriver src/washington_matt.rs och src/washington-rutor.json (python3 klipp-washington.py --media).
Utan --media hamnar allt i avsnitt/130-bussen-till-washington/lager/media/: inget får läggas i stopp/media-b/ (130–132, se ../media-b.sh) förrän huvudsessionen har släppt byggena, för allt där bakas in i programmet.
Som klipp-kopenhamn.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering."""
import json, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parents[3]; A = R / 'avsnitt/130-bussen-till-washington'; L = A / 'lager'; M = Path(__file__).parent / 'media-b'; F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
SKARPT = '--media' in sys.argv; RIKTIG = M
if not SKARPT: M = F = L / 'media'; M.mkdir(exist_ok=True)
SKAFTETS_FASTE = (367, 612)          # där skaftet lämnar bladet, i washington-lonnlov-fika.png
SEDDA = {Image.open(f).size for f in RIKTIG.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('washington')}; BILD = {}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const): im = spara(im, h, f'washington-{namn}.png'); BILD[const] = (f'washington-{namn}.png', im.width / im.height); return im
oppna = lambda f: Image.open(L / f'{f}.png').convert('RGBA')
DETALJER = json.loads((Path(__file__).parent / 'washington-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
LAGER = (('husrad', 760, 'HUSRAD', 0), ('gatlykta', 584, 'LYKTA', 0), ('lonntrad', 900, 'LONN', 0), ('lonntrad-litet', 640, 'LONN_LITEN', 0), ('kiosk', 685, 'KIOSK', 0), ('kafeman', 620, 'KAFEMAN', 0),
         ('haltrad', 1300, 'HALTRAD', 0), ('skogtrad', 1100, 'SKOGTRAD', 0), ('stenar', 200, 'STENAR', 0), ('sten', 190, 'STEN', 0), ('not', 300, 'NOT', 120),
         ('vitahuset', 860, 'VITAHUSET', 0), ('hack', 130, 'HACK', 0), ('fontan', 170, 'FONTAN', 0), ('rabatt', 150, 'RABATT', 0), ('parktrad', 980, 'PARKTRAD', 0),
         ('gras-brett', 640, 'GRAS_BRED', 0), ('gras-hogt', 600, 'GRAS_HOG', 0), ('gras-remsa', 120, 'GRAS_REMSA', 0), ('maskros', 170, 'MASKROS', 0),
         ('torn', 1400, 'TORN', 0), ('almradtrad', 820, 'ALMRAD', 0), ('almtrad', 1080, 'ALM', 0), ('krona', 700, 'KRONA', 0), ('krona2', 700, 'KRONA2', 0), ('stam', 420, 'STAM', 0),
         ('gas-nacke', 760, 'NACKE', 0), ('unge-gar', 260, 'UNGE_GAR', 0), ('unge-sim', 230, 'UNGE_SIM', 0))
def lovkontur(im):
    """lönnlövets teckning (Sanna 28/12: "improve drawing"): bladets kant med alla uddar kvar, från skaftet varvet runt. Mittnerven och skaftet är ett eget drag (washington-detaljer.json).
    kontur.py rundar bort uddarna och tappar skaftet; `hornradie` läses av fikapausen och ger skarpa hörn"""
    a = nd.binary_fill_holes(np.asarray(im)[..., 3] > 128); q = a.copy(); y, x = np.mgrid[:q.shape[0], :q.shape[1]]; q[(y > SKAFTETS_FASTE[1]) & (np.abs(x - SKAFTETS_FASTE[0]) < 0.55 * (y - SKAFTETS_FASTE[1]) + 4) & (np.abs(x - SKAFTETS_FASTE[0]) < 26)] = 0          # utan skaftet, med en liten skåra där det satt
    m, _ = nd.label(q); q = m == np.bincount(m[m > 0]).argmax(); q = nd.binary_erosion(q, iterations=4)
    import cv2
    c = max(cv2.findContours(q.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea); h = cv2.approxPolyDP(c, 9, True)[:, 0]; c = c[:, 0].astype(float)
    ix = sorted(int(np.argmin(np.hypot(*(c - v).T))) for v in h); bitar = []
    for i, j in zip(ix, ix[1:] + [ix[0] + len(c)]):          # mjukt mellan hörnen, hörnen orörda
        b = c[np.arange(i, j + 1) % len(c)]; n = max(2, round(len(b) / 12)); x = np.linspace(0, len(b) - 1, n + 1)
        g = np.stack([nd.gaussian_filter1d(b[:, k], 7, mode='nearest') for k in (0, 1)], 1); v = np.minimum(1, np.minimum(np.arange(len(b)), len(b) - 1 - np.arange(len(b))) / 14)[:, None]; g = b * (1 - v) + g * v
        bitar += [[np.interp(u, np.arange(len(b)), g[:, k]) for k in (0, 1)] for u in x[:-1]]
    p = np.array(bitar)
    if cv2.contourArea(p.astype(np.float32), oriented=True) > 0: p = p[::-1]
    fot = SKAFTETS_FASTE; p = np.roll(p, -int(np.argmin(np.hypot(*(p - fot).T))), axis=0); f = lambda v: f'{v:.1f}'
    return {'d': 'M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in p) + ' Z', 'punkter': len(p), 'start': p[0].round(1).tolist(), 'hornradie': 0.006}
def skriv_lovet(im): (F / 'form-washington-lonnlov-kontur.json').write_text(json.dumps({**lovkontur(im), 'detaljer': DETALJER['lonnlov']}))
def bara(namn):
    """provbiten: bara de här lagren (och bakgrunden om den finns) in i media, och deras rader i washington_matt.rs"""
    if 'lonnlov' in namn: return skriv_lovet(Image.open(M / 'washington-lonnlov-fika.png'))
    for n, h, c, liten in LAGER:
        if n in namn: im = oppna(n); lager(n, im, h, c); liten and lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    if (L / 'washington.jpg').exists(): Image.open(L / 'washington.jpg').resize((2045, 1149), Image.LANCZOS).save(M / 'washington.jpg', quality=93)
    f = Path(__file__).parent / 'src/washington_matt.rs'; s = f.read_text()
    for c, (fil, q) in BILD.items(): s, n = re.subn(rf'pub const {c}: Bild = .*', f'pub const {c}: Bild = ("{fil}", {q:.4f});', s); assert n == 1, c
    f.write_text(s); print(*BILD)
def main():
    X = json.loads((L / 'matt.json').read_text())          # mått som läses av på bilderna
    assert X['HORISONT'] <= 560, 'gräset måste börja högre upp än den långa dammen och tornets fot (LANGA i washington.rs): beskär himlen i lager/klipp.py'
    for n, h, c, liten in LAGER:
        im = oppna(n); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    Image.open(L / 'washington.jpg').resize((2045, 1149), Image.LANCZOS).save(M / 'washington.jpg', quality=93)
    # fikans saker och deras konturer
    wh = {}
    for n, hojd, c, kalla in (('pannkaka', 760, 'PANNKAKA', 'pannkaka'), ('lonnlov', 900, 'LONNLOV', 'lonnlov'), ('haltrad', 1000, 'HALTRADET', 'haltrad')):
        im = spara(oppna(kalla), hojd, f'washington-{n}-fika.png'); wh[f'{c}_WH'] = im.size; lager(f'{n}-fika-liten', im, 420 if n == 'haltrad' else 330, f'{c}_LITEN'); K = F / f'form-washington-{n}-kontur.json'
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '8'], check=True, stdout=subprocess.DEVNULL)
        if n == 'pannkaka': x, y, b_, h_ = [round(v * q) for v, q in zip(X['SMOR'], im.size * 2)]; q = np.asarray(im.crop((x, y, x + b_, y + h_))).copy(); m, _ = nd.label((q[..., 1] > 195) & (q[..., 3] > 200)); m = nd.binary_fill_holes(m == np.bincount(m[m > 0]).argmax()); q[..., 3] = nd.gaussian_filter(m * 255., .8); spara(Image.fromarray(q), None, 'washington-smor.png')          # klicken ligger ovanpå sirapen
        k = json.loads(K.read_text()); k['detaljer'] = DETALJER.get(n, []); K.write_text(json.dumps(k))
        if n == 'lonnlov': skriv_lovet(im)
    wh['TVATT_SOVER_WH'] = spara(oppna('tvatt-sover'), 420, 'washington-tvatt-sover.png').size
    # dockorna: delens ruta i riggens px (1024), -liten till slutet
    rutor = {}; P = {}
    for djur, sl in (('tvatt', .42), ('gas', .42)):
        rutor[djur] = {}; P[djur] = json.loads((A / f'dockor/{djur}/punkter.json').read_text())
        L_ = json.loads((A / f'dockor/{djur}/{djur}-rigg.json').read_text())['lager']
        for d in L_ + [f'kant-{q}' for q in L_]:          # kant-: delens vita siluett, längst bak
            im = Image.open(A / f'dockor/{djur}/cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'washington-{namn}-{d}.png')
    (Path(__file__).parent / 'src/washington-rutor.json').write_text(json.dumps(rutor) + '\n')
    rader = ['//! Måtten på Washingtons bilder (130), skrivna av ../klipp-washington.py: ändra inte för hand. Talen: avsnitt/130-bussen-till-washington/lager/matt.json', 'use crate::paris_matt::Bild;']
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f"pub const KRONOR: [(f64, f64, f64); {len(X['KRONOR'])}] = [{', '.join(str(tuple(float(v) for v in q)) for q in X.pop('KRONOR'))}];"] + [f'pub const {c}: [f64; 2] = [{w}., {h}.];' for c, (w, h) in wh.items()]
    rader += [f'pub const {n}: f64 = {float(v)};' if not isinstance(v, list) else f'pub const {n}: [f64; {len(v)}] = {[float(q) for q in v]};' for n, v in X.items()]
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    (Path(__file__).parent / 'src/washington_matt.rs').write_text('\n'.join(rader) + '\n'); print(len(SEDDA), 'mått')
if __name__ == '__main__': v = [a for a in sys.argv[1:] if a != '--media']; bara(v) if v else main()
