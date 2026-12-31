#!/usr/bin/env python3
"""124: lägger Paris lager, dockorna och fikans saker i media/ som paris-*.png och paris.jpg, och skriver src/paris_matt.rs och src/paris-rutor.json (python3 klipp-paris.py). Som klipp-mada.py:
varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering."""
import json, subprocess, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage as nd
R = Path(__file__).resolve().parents[3]; A = R / 'avsnitt/124-bussen-till-paris'; L = A / 'lager'; M = Path(__file__).parent / 'media'; F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
SEDDA = {Image.open(f).size for f in M.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('paris')}; BILD = {}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const):
    im = spara(im, h, f'paris-{namn}.png'); BILD[const] = (f'paris-{namn}.png', im.width / im.height); print(namn, im.size); return im
def dis(im, t, farg):
    r = np.asarray(im).astype(float); r[..., :3] = r[..., :3] * (1 - t) + np.array(farg) * t; return Image.fromarray(r.clip(0, 255).astype('uint8'))
oppna = lambda f: Image.open(L / f'{f}.png').convert('RGBA')
DIS = (206, 224, 236)          # himlens ton vid horisonten
# ---- måtten som läses av på bilderna (delar av bildens bredd och höjd) ----
HORISONT = 622          # där trädranden slutar, i fönstrets 923 px
BRADA = .895          # fönsterbrädans ovansida där katten står
TAK_B, GOLV_B, GOLV_OVAN, HAST_H = .95, .93, .82, .285          # karusellen: takets bredd av höjden, golvets av takets, var hästarna står på golvet, hästarnas höjd
LIGG = (.5, .656, .42)          # där den sovande katten ligger i fikans fönster: x, magens y, bredden
DETALJER = json.loads((Path(__file__).parent / 'paris-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
def fikafonster():
    """fönstret med blomlådan under brädan, i en bild"""
    f, l = Image.open(L / 'fonster-smalt.png').convert('RGBA'), oppna('blomlada'); l = l.resize((round(f.width * .66), round(l.height * f.width * .66 / l.width)), Image.LANCZOS); y = round(f.height * .93)
    ut = Image.new('RGBA', (f.width, y + l.height)); ut.alpha_composite(f, (0, 0)); ut.alpha_composite(l, ((f.width - l.width) // 2, y)); return ut
def fonsterhus():
    """huset till fönstret i återblicken: första husets tak ur husraden på en slät bit av kattens vägg"""
    g = oppna('husrad'); b = np.asarray(g.getchannel('A')); W = round(g.width * .2125); tak = g.crop((0, 0, W, round(g.height * .315))); tak = tak.crop(tak.getbbox())
    n = round(tak.width * .155); tak.paste(tak.crop((0, 0, n, tak.height)).transpose(Image.FLIP_LEFT_RIGHT), (tak.width - n, 0))          # högra takfoten: grannhuset skar den, vänstra speglad
    v = oppna('vagg'); k = round(v.width * .36); yta = v.crop((round(v.width * .32), round(v.height * .28), round(v.width * .32) + k, round(v.height * .28) + round(k * .98)))
    w = 640; tak = tak.resize((w, round(tak.height * w / tak.width)), Image.LANCZOS); vb = round(w * .93); yta = yta.resize((vb, round(vb * 1.02)), Image.LANCZOS)
    fot = v.crop((round(v.width * .3), round(v.height * .936), round(v.width * .7), v.height)); fot = fot.resize((vb, round(vb * .075)), Image.LANCZOS); yta.paste(fot, (0, yta.height - fot.height))
    ut = Image.new('RGBA', (w, tak.height + yta.height - 14)); ut.alpha_composite(yta, ((w - vb) // 2, tak.height - 14)); ut.alpha_composite(tak, (0, 0)); return ut
def main():
    for n, h, c, liten in (('husrad', 900, 'GATA', 0), ('gatlykta', 584, 'LYKTA', 0), ('parktrad', 600, 'PARKTRAD', 0), ('kastanjetrad', 660, 'KASTANJETRAD', 0), ('hack', 228, 'HACK', 0), ('stol-1', 402, 'STOL1', 0), ('stol-2', 402, 'STOL2', 0), ('kafebord', 415, 'BORD', 0),
                           ('vagg', 999, 'VAGG', 0), ('fonster', 900, 'FONSTER', 0), ('blomlada', 300, 'LADA', 200), ('mur', 170, 'MUR', 0), ('moln', 215, 'MOLN', 0), ('karusell-tak', 620, 'K_TAK', 190), ('karusell-pelare', 434, 'K_PELARE', 220), ('karusell-golv', 240, 'K_GOLV', 90),
                           ('hast-1', 320, 'HAST1', 130), ('hast-2', 320, 'HAST2', 130), ('hast-3', 320, 'HAST3', 130), ('torn', 2400, 'TORN', 760), ('kastanj-oppen', 560, 'SKAL', 0), ('kastanj-not', 300, 'NOT', 0)):
        im = oppna(n); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    HUS_SIST = fonsterhus()
    lager('husrad-langt', dis(oppna('husrad'), .5, DIS), 200, 'GATA_LANGT')
    Image.open(L / 'paris.jpg').resize((2048, 1152), Image.LANCZOS).save(M / 'paris.jpg', quality=93)
    # fikans saker och deras konturer
    wh = {}
    for n, im, b, c in (('croissant', oppna('croissant'), (None, 900), 'CROISSANT'), ('kastanj', oppna('kastanj'), (700, None), 'KASTANJ'), ('fonster', fikafonster(), (820, None), 'FIKAFONSTER')):
        k = min(1, b[0] / im.height if b[0] else b[1] / im.width); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); im = spara(im, None, f'paris-{n}-fika.png'); wh[f'{c}_WH'] = im.size
        lager(f'{n}-fika-liten', im, 230, f'{c}_LITEN'); K = F / f'form-paris-{n}-kontur.json'
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', '4' if n == 'kastanj' else '10'], check=True)
        k = json.loads(K.read_text()); k['detaljer'] = DETALJER[n]; K.write_text(json.dumps(k))
    wh['SOVER_WH'] = spara(oppna('katt-sover'), 420, 'paris-katt-sover.png').size
    lager('hus', HUS_SIST, 560, 'HUS')
    # bara blommorna och bladen ur blomlådan (färgen), så att kattens svans kan hänga bakom dem och framför brädorna
    im = Image.open(L / 'blomlada.png').convert('RGBA'); a = np.asarray(im).astype(float); mx, mn = a[..., :3].max(-1), a[..., :3].min(-1)
    m = nd.binary_opening(((mx - mn) / np.maximum(mx, 1) > .3) & (a[..., 2] < np.maximum(a[..., 0], a[..., 1]) * .8) & (a[..., 3] > 60), iterations=2); lab, n = nd.label(m); m = np.isin(lab, 1 + np.where(nd.sum(m, lab, range(1, n + 1)) > 1500)[0])
    m = nd.binary_fill_holes(nd.binary_closing(m, iterations=3)); a[..., 3] *= np.clip(nd.gaussian_filter(m.astype(float), 1.) * 1.6 - .3, 0, 1); im = Image.fromarray(a.astype('uint8')); spara(im.resize((round(im.width * 300 / im.height), 300), Image.LANCZOS), None, 'paris-blommor.png'); BILD['BLOMMOR'] = ('paris-blommor.png', im.width / im.height)
    # dockorna: delens ruta i riggens px (1024), -liten till slutet
    rutor = {}
    for djur, sl in (('duva', .42), ('katt', .42)):
        rutor[djur] = {}
        for d in json.loads((A / f'dockor/{djur}/{djur}-rigg.json').read_text())['lager']:
            im = Image.open(A / f'dockor/{djur}/cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1))
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'paris-{namn}-{d}.png')
    # delar som böjs klipps i remsor: ruta (riggens px), remsans över- och underkant och mitten där. Duvans hals (huvudet i en bit ovanför) och svansen som hänger ur blommorna
    REMSOR = {'duva': ('huvud', [None] + [255 + 185 * i / 12 for i in range(12)] + [None]), 'katt': ('svans', [None] + [150 + 390 * i / 20 for i in range(1, 20)] + [None])}
    rutor['remsor'] = {}
    for djur, (d, ys) in REMSOR.items():
        im = Image.open(A / f'dockor/{djur}/cut/{djur}-{d}.png').convert('RGBA'); a = np.asarray(im)[..., 3] > 100; x0, y0, x1, y1 = im.getchannel('A').getbbox(); ys = [y0] + ys[1:-1] + [y1]
        mitt = lambda y: 310. if djur == 'duva' else float(np.where(a[int(np.clip(y, y0 + 40, y1 - 40))])[0].mean()); ut = []
        for i, (p, q) in enumerate(zip(ys, ys[1:])):
            t, b = max(y0, int(p) - 3), min(y1, int(np.ceil(q)) + 3); c = im.crop((x0, t, x1, b)); bx = c.getchannel('A').getbbox(); c = c.crop((bx[0], 0, bx[2], b - t)); ut.append([x0 + bx[0], t, bx[2] - bx[0], b - t, p, q, mitt(p), mitt(q)])
            for namn, k in ((djur, 1), (f'{djur}liten', .42))[:2 if djur == 'duva' else 1]: spara(c.resize((max(1, round(c.width * k)), max(1, round(c.height * k))), Image.LANCZOS), None, f'paris-{namn}-{d}-{i}.png')
        rutor['remsor'][djur] = ut
    (Path(__file__).parent / 'src/paris-rutor.json').write_text(json.dumps(rutor) + '\n')
    P = {d: json.loads((A / f'dockor/{d}/punkter.json').read_text()) for d in REMSOR}
    rader = ['//! Måtten på Paris bilder (124), skrivna av ../klipp-paris.py: ändra inte för hand.', '/// fil, bredd/höjd', "pub type Bild = (&'static str, f64);"]
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f'pub const {c}: [f64; 2] = [{w}., {h}.];' for c, (w, h) in wh.items()]
    rader += [f'pub const {n}: f64 = {float(v)};' for n, v in (('HORISONT', HORISONT), ('FONSTER_BRADA', BRADA), ('TAK_B', TAK_B), ('GOLV_B', GOLV_B), ('GOLV_OVAN', GOLV_OVAN), ('HAST_H', HAST_H))] + [f'pub const FIKA_LIGG: [f64; 3] = {list(LIGG)};']
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    (Path(__file__).parent / 'src/paris_matt.rs').write_text('\n'.join(rader) + '\n')
if __name__ == '__main__': main()
