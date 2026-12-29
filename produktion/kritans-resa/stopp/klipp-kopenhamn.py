#!/usr/bin/env python3
"""126: lägger Köpenhamns lager, dockorna och fikans saker i media/ som kopenhamn-*.png och kopenhamn.jpg, och skriver src/kopenhamn_matt.rs och src/kopenhamn-rutor.json (python3 klipp-kopenhamn.py).
Som klipp-paris.py: varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering."""
import json, re, subprocess, sys, tempfile
from pathlib import Path
import numpy as np
from PIL import Image
import cv2
from scipy import ndimage as nd
R = Path(__file__).resolve().parents[3]; A = R / 'avsnitt/126-bussen-till-kopenhamn'; L = A / 'lager'; M = Path(__file__).parent / 'media'; F = R / 'produktion/kritans-resa/nalle-flow/fika/data'
SEDDA = {Image.open(f).size for f in M.iterdir() if f.suffix in ('.png', '.jpg') and not f.name.startswith('kopenhamn')}; BILD = {}
def spara(im, h, ut):
    if h and h < im.height: im = im.resize((round(im.width * h / im.height), h), Image.LANCZOS)
    q = next((im.width + a, im.height + b) for a, b in sorted(((a, b) for a in range(12) for b in range(12)), key=sum) if (im.width + a, im.height + b) not in SEDDA); SEDDA.add(q)
    if q != im.size: im = im.resize(q, Image.LANCZOS)
    im.save(M / ut, optimize=True); return im
def lager(namn, im, h, const): im = spara(im, h, f'kopenhamn-{namn}.png'); BILD[const] = (f'kopenhamn-{namn}.png', im.width / im.height); return im
def dis(im, t, farg): r = np.asarray(im).astype(float); r[..., :3] = r[..., :3] * (1 - t) + np.array(farg) * t; return Image.fromarray(r.clip(0, 255).astype('uint8'))
oppna = lambda f: Image.open(L / f'{f}.png').convert('RGBA')
DIS = (206, 224, 236)          # himlens ton vid horisonten
# ---- måtten som läses av på bilderna (delar av bildens bredd och höjd) ----
TAL = dict(HORISONT=591.)          # där trädranden slutar, i fönstrets 923 px
LISTOR = dict(HJUL_FRAM=[1202 / 1493, 906 / 1197, 580 / 1197], HJUL_BAK=[291.4 / 1493, 904.2 / 1197, 580 / 1197], VEV=[671.7 / 1493, 913.3 / 1197, 135.6 / 1197], BLOM=[1206.5 / 1493, 376 / 1197, 503 / 1493])
DETALJER = json.loads((Path(__file__).parent / 'kopenhamn-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
def rundad(im):          # mjuka saker: kontur.py, med luft runt bilden så att kanten inte får knölar där den når bildens kant
    with tempfile.TemporaryDirectory() as t:
        a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; Image.fromarray(np.pad(a, ((20, 20), (20, 20), (0, 0)))).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', f'{t}/k.json', '--rund', '8'], check=True, stdout=subprocess.DEVNULL); k = json.loads(Path(f'{t}/k.json').read_text())
    k['d'] = re.sub(r'-?[\d.]+', lambda m: f'{float(m[0]) - 20:.1f}', k['d']); k['start'] = [q - 20 for q in k['start']]; return k
def kantig(im):          # kvarnen: skarpa hörn och raka kanter (som klipp-tokyo.py)
    m = nd.binary_fill_holes(np.pad(np.asarray(im)[..., 3] > 100, 20)); m = nd.binary_erosion(m, iterations=3).astype(np.uint8); c = max(cv2.findContours(m, cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea); c = cv2.approxPolyDP(c, 3.5, True)[:, 0].astype(float) - 20
    c = c if cv2.contourArea(c.astype(np.float32), oriented=True) > 0 else c[::-1]; c = np.roll(c, -int(np.argmin(c[:, 1])), 0); return dict(d='M' + ' L'.join(f'{x:.1f} {y:.1f}' for x, y in c) + ' Z', punkter=len(c), start=c[0].round(1).tolist(), hornradie=.006)
def main():
    for n, h, c, liten in (('tegelhus', 900, 'HUS', 0), ('blandhus', 900, 'HUS2', 0), ('fat-wiener', 260, 'FATET', 120), ('kafekvinna', 620, 'KVINNA', 280), ('kafekvinna-underarm', 290, 'UNDERARM', 113), ('kafekvinna-overarm', 241, 'OVERARM', 94), ('kafekvinna-overarm-fyll', 241, 'OVERARM_FYLL', 94), ('bageri', 1000, 'BAGERI', 460), ('gatlykta', 584, 'LYKTA', 0), ('grasremsa', 300, 'GRASREMSA', 0), ('tuva-blom', 230, 'TUVA_BLOM', 0), ('tuva', 150, 'TUVA', 0), ('pollare', 190, 'POLLARE', 0), ('mask', 300, 'MASK', 0), ('hal', 90, 'HAL', 0),
                           ('tegelvagg', 999, 'TEGELVAGG', 0), ('cykelstall', 220, 'CYKELSTALL', 0), ('hack', 700, 'HACK', 0), ('ladcykel-kropp', 1000, 'LADCYKEL', 330), ('hjul', 400, 'LADHJUL', 160), ('lad-blommor', 330, 'LADBLOM', 110), *((f'cykel-{i}', 640, f'CYKEL{i}', 0) for i in range(1, 6)),
                           ('vass-hog', 900, 'VASS_HOG', 420), ('vass-lag', 600, 'VASS_LAG', 280), ('bo', 340, 'BO', 0), ('traebat', 330, 'TRAEBAT', 0), ('segelbat', 1300, 'SEGELBAT', 0), ('kanalbat', 420, 'KANALBAT', 0), ('broklaff', 420, 'BROKLAFF', 190), ('brotorn', 760, 'BROTORN', 330), ('bom-arm', 330, 'BOM_ARM', 0), ('bom-stolpe', 330, 'BOM_STOLPE', 0),
                           ('kvarnhus', 640, 'KVARNHUS', 300), ('vingar', 640, 'VINGAR', 300), ('unge-1', 330, 'UNGE1', 0), ('unge-2', 330, 'UNGE2', 0), ('smula', 90, 'SMULA', 0)):
        im = oppna(n); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, f'{c}_LITEN')
    for d in ('kropp', 'vinge-1', 'vinge-2'): lager(f'bi-{d}', Image.open(R / f'assets/rekvisita/gissa-siluett/cut/bi-{d}.png').convert('RGBA'), 230, f'BI_{d.upper().replace("-", "")}')          # biet vid prästkragarna (Sanna 29/12), alla på samma yta 1152 × 864
    lager('hus-langt', dis(oppna('tegelhus'), .52, DIS), 330, 'HUS_LANGT'); lager('hus2-langt', dis(oppna('blandhus'), .52, DIS), 330, 'HUS2_LANGT'); lager('fargade-langt', oppna('fargade'), 420, 'FARGADE_LITEN')
    Image.open(L / 'kopenhamn.jpg').resize((2049, 1153), Image.LANCZOS).save(M / 'kopenhamn.jpg', quality=93)
    # fikans saker och deras konturer
    wh = {}
    for n, hojd, c, li in (('wiener', 640, 'WIENER', 0), ('krage', 900, 'KRAGE', 230), ('kvarn', 900, 'KVARN', 0)):
        im = oppna(f'{n}-fika'); im0 = im; im = spara(im, hojd, f'kopenhamn-{n}-fika.png'); wh[f'{c}_WH'] = im.size; li and lager(f'{n}-fika-liten', im, li, f'{c}_LITEN'); K = F / f'form-kopenhamn-{n}-kontur.json'
        form = im.copy()
        if n == 'wiener': form.putalpha(Image.open(L / 'wiener-form.png').resize(im.size, Image.LANCZOS))          # brödets egen kontur, fatet är två av detaljstrecken
        k = kantig(im) if n == 'kvarn' else rundad(form); k['detaljer'] = [re.sub(r'\d+', lambda q: str(round(int(q[0]) * im.width / im0.width)), d) for d in DETALJER[n]]          # skrivna i lagrets px
        K.write_text(json.dumps(k))
    # dockorna: delens ruta i riggens px (1024), -liten till slutet
    rutor = {}
    for djur, sl in (('mas', .42), ('svan', .42)):
        rutor[djur] = {}
        for d in json.loads((A / f'dockor/{djur}/{djur}-rigg.json').read_text())['lager']:
            hel = Image.open(A / f'dockor/{djur}/cut/{djur}-{d}-kant.png').convert('RGBA'); x0, y0, x1, y1 = hel.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]
            for sort, im in (('', Image.open(A / f'dockor/{djur}/cut/{djur}-{d}.png').convert('RGBA')), ('-kant', hel)):          # utan vit kant, och med (ritas under hela djuret)
                if (djur, d) == ('svan', 'huvud'): continue          # halsen ligger i remsor
                im = im.crop((x0, y0, x1, y1))
                for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'kopenhamn-{namn}-{d}{sort}.png')
    P = {d: json.loads((A / f'dockor/{d}/punkter.json').read_text()) for d in ('mas', 'svan')}
    # svanens hals klipps i remsor som böjs: ruta (riggens px), remsans över- och underkant och mitten där; huvudet i en bit ovanför
    a, b = P["svan"]["hals"]; im, utan = (Image.open(A / f'dockor/svan/cut/svan-huvud{e}.png').convert('RGBA') for e in ('-kant', '')); x0, y0, x1, y1 = im.getchannel('A').getbbox(); al = np.asarray(im)[..., 3] > 100; ys = [y0] + [a + (b - a) * i / 16 for i in range(17)] + [y1]
    mitt = lambda y: float(np.where(al[int(np.clip(y, a, np.nonzero(al.any(1))[0][-1]))])[0].mean()); ut = []
    for i, (p, q) in enumerate(zip(ys, ys[1:])):
        if q - p < 1: continue
        t, u = max(y0, int(p) - 3), min(y1, int(np.ceil(q)) + 3); c = im.crop((x0, t, x1, u)); bx = c.getchannel('A').getbbox(); n = len(ut); ut.append([x0 + bx[0], t, bx[2] - bx[0], u - t, p, q, mitt(p), mitt(q)])
        for sort, b_ in (('', utan), ('-kant', im)):
            c = b_.crop((x0 + bx[0], t, x0 + bx[2], u))
            for namn, k in (('svan', 1), ('svanliten', .42)): spara(c.resize((max(1, round(c.width * k)), max(1, round(c.height * k))), Image.LANCZOS), None, f'kopenhamn-{namn}-huvud-{n}{sort}.png')
    rutor['remsor'] = dict(svan=ut); (Path(__file__).parent / 'src/kopenhamn-rutor.json').write_text(json.dumps(rutor) + '\n')
    KV = json.loads((L / 'kvarn.json').read_text()); LISTOR.update(NAV=KV['NAV'], KVARN_HUS=KV['KVARN_HUS']); X = json.loads((L / 'matt.json').read_text())          # mått som klipp.py läser av: brons yta, bommens vridpunkt, ungarnas ögon
    rader = ['//! Måtten på Köpenhamns bilder (126), skrivna av ../klipp-kopenhamn.py: ändra inte för hand.', 'use crate::paris_matt::Bild;']
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + ['pub const CYKLAR: [Bild; 5] = [CYKEL1, CYKEL2, CYKEL3, CYKEL4, CYKEL5];'] + [f'pub const {c}: [f64; 2] = [{w}., {h}.];' for c, (w, h) in wh.items()]
    rader += [f'pub const {n}: f64 = {float(v)};' for n, v in {**TAL, **X['tal']}.items()] + [f'pub const {n}: [f64; {len(v)}] = {[round(float(q), 4) for q in v]};' for n, v in {**LISTOR, **X['listor']}.items()] + [f'pub const UNGE_OGA: [[f64; 3]; 2] = {X["unge_oga"]};']
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    (Path(__file__).parent / 'src/kopenhamn_matt.rs').write_text('\n'.join(rader) + '\n'); print(len(SEDDA), 'mått')
if __name__ == '__main__': main()
