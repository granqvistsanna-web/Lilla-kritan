#!/usr/bin/env python3
"""123: lägger Madagaskars lager, dockorna och fikans saker i media/ som mada-*.png och madagaskar.jpg, och skriver src/mada_matt.rs och src/mada-rutor.json (python3 klipp-mada.py). Som klipp-havet.py:
varje fil får ett eget mått, och det som också ritas litet får en liten kopia (-liten), eftersom lika stora eller mycket nedskalade bilder kan byta plats i en rendering."""
import json, re, subprocess, tempfile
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
# 29/12: nytt träd (lager/original/10-trad.jpeg): låg stam till höger, krona över den och EN tjock, rak gren åt vänster
GREN_OVAN = .626          # grenens ovansida, där kameleonten står
GREN_ROT = .888          # där kameleonten är gömd bakom kronan och stammen innan den går ut
GREN_STAM = .80          # stammens mitt vid marken
GREN_SITTER = .366          # där kameleonten står i slutet
FRAM = ((.70, 0., 1., 1.), (.5, 0., 1., .60))          # det som ritas framför djuret: stammen, och kronan över grenen. x0, y0, x1, y1
HORISONT = 630          # där kullarna börjar, i fönstrets 923 px
# kritans detaljstreck i fikapausens saker, i bildens px (av bilderna)
# (29/12: vaniljen, båten och kakaofrukten i stället för stenen, trädet och grenen.) Strecken är mätta i urklippets egna px och skalas med bilden.
DETALJER = {'vanilj': ['M 60 1090 C 300 860 700 600 1180 480', 'M 1640 480 C 2000 520 2400 700 2680 1000', 'M 150 260 C 150 450 170 650 210 820', 'M 500 100 C 680 180 860 290 990 410', 'M 840 650 C 790 850 700 1050 610 1230', 'M 2630 70 C 2480 200 2330 380 2230 550',
                       'M 1280 420 C 1300 340 1500 330 1530 420 C 1540 520 1440 600 1360 580 C 1290 560 1260 480 1280 420', 'M 1400 640 C 1380 900 1340 1200 1290 1440', 'M 1440 640 C 1440 900 1430 1200 1420 1480', 'M 1480 640 C 1510 900 1540 1200 1580 1460'],
            # båten (14-bat, utan utriggare): seglets två ränder, relingen och tre vågstreck. Vattnet är inte med i konturen, så kritan ritar en ren båt (Sanna 29/12)
            'bat': ['M 1125 420 C 1380 400 1640 330 1860 250', 'M 1140 700 C 1400 680 1660 620 1890 550', 'M 380 1010 C 850 1160 1950 1160 2400 990', 'M 190 1430 C 300 1390 420 1450 540 1410', 'M 1180 1440 C 1320 1400 1460 1460 1600 1420', 'M 2050 1420 C 2180 1380 2310 1440 2450 1390'],
            # kakaofrukten: kanten mot bladet, bladets nerv, tre fåror längs frukten, öppningens två bågar och sex bönor i rad i ETT streck (Sanna 29/12: "better drawing")
            'kakao': ['M 480 362 C 600 250 820 170 1150 240', 'M 170 278 C 480 240 820 150 1180 105', 'M 90 1180 C 150 800 500 380 1040 255', 'M 170 1230 C 300 880 620 500 1090 330', 'M 420 1300 C 800 1250 1150 900 1290 500', 'M 300 1195 C 420 950 760 560 1095 450', 'M 1095 450 C 1080 700 800 1080 300 1195', 'M 972 592 C 994 616 993 652 970 674 C 946 696 910 695 888 672 C 910 695 908 732 885 754 C 862 775 825 774 803 751 C 825 774 824 811 800 833 C 777 855 740 854 718 830 C 740 854 739 890 716 912 C 692 934 655 933 634 909 C 655 933 654 969 631 991 C 607 1013 571 1012 549 989 C 571 1012 569 1049 546 1071 C 523 1092 486 1091 464 1068 C 442 1044 443 1008 467 986 C 490 964 527 965 549 989 C 527 965 528 929 552 907 C 575 885 612 886 634 909 C 612 886 613 849 636 827 C 660 806 696 807 718 830 C 696 807 698 770 721 748 C 744 726 781 727 803 751 C 781 727 782 691 806 669 C 829 647 866 648 888 672 C 866 648 867 612 890 590 C 914 568 950 569 972 592']}
SKALA = lambda bana, k: re.sub(r'-?\d+(?:\.\d+)?', lambda m: f'{float(m.group()) * k:.0f}', bana)
def prickfri(im):
    """de vita kornen mellan vassens och gräsets blad blir bladens färg"""
    a = np.asarray(im).copy(); g = a[..., :3].astype(float); med = np.stack([nd.median_filter(g[..., k], 21) for k in range(3)], -1); p = nd.binary_dilation((g.min(2) - med.min(2) > 22) & (a[..., 3] > 0), iterations=1)
    a[..., :3][p] = med[p]; return Image.fromarray(a)
def main():
    stammar, kanter = [], []
    for n, h, c, liten in (('gras-1', 400, 'GRAS1', 0), ('gras-2', 400, 'GRAS2', 0), ('vass', 640, 'VASS', 0), ('tuva', 130, 'TUVA', 0), ('buske', 230, 'BUSKE', 110), ('palm', 620, 'PALM', 300), ('blommor', 200, 'BLOMMOR', 84), ('blombuske', 300, 'BLOMBUSKE', 0), ('baobab-1', 1240, 'BAOBAB1', 420), ('baobab-2', 700, 'BAOBAB2', 330), ('lagun', 190, 'LAGUN', 0)):
        im = oppna(L / f'{n}.png'); im = lager(n, prickfri(im) if n in ('vass', 'gras-1', 'gras-2', 'palm') else im, h, c)
        if liten: lager(f'{n}-liten', dis(oppna(L / f'{n}.png'), 0 if n in ('palm', 'blommor') else .38, DIS), liten, f'{c}_LITEN')          # palmen och blommorna står nära också i slutet: ingen dis
        if n.startswith('baobab'): stammar.append(np.asarray(im)[..., 3] > 128)
    for i in (1, 2): lager(f'fjarran-{i}', dis(oppna(L / f'fjarran-{i}.png'), .34, DIS), 240 + i, f'FJARRAN{i}')          # 29/12: allén i färg, lite dis
    # stammarnas högra kant uppifrån och ner, i delar av höjden från bildens mitt: geckons tår följer den
    for stam in stammar:
        h, w = stam.shape; kant = []
        for y in np.linspace(.3, .97, 24):
            rad = stam[round(y * h)]; x = round(w / 2)
            while x < w - 1 and rad[x]: x += 1
            kant.append((x - w / 2) / h)
        kanter.append(kant)
    # grenen: hela trädet, och det som ska framför djuret
    g = oppna(L / 'gren.png'); a = np.asarray(g).copy(); hh, ww = a.shape[:2]; yy, xx = np.mgrid[:hh, :ww]
    a[..., 3] = np.where(np.any([(xx >= x0 * ww) & (xx <= x1 * ww) & (yy >= y0 * hh) & (yy <= y1 * hh) for x0, y0, x1, y1 in FRAM], 0), a[..., 3], 0); fram = Image.fromarray(a)
    g2 = lager('gren', g, 900, 'GREN'); lager('gren-fram', fram.resize(g2.size, Image.LANCZOS), None, 'GREN_FRAM'); g3 = lager('gren-liten', g, 400, 'GREN_LITEN'); lager('gren-fram-liten', fram.resize(g3.size, Image.LANCZOS), None, 'GREN_FRAM_LITEN')
    Image.open(L / 'madagaskar.jpg').resize((2048, 1152), Image.LANCZOS).save(M / 'madagaskar.jpg', quality=93)
    # fikans saker och deras konturer
    wh = {}; KLART = lambda *f: all((A / x).exists() for x in f)          # det som inte är klippt än hoppas över, och måtten behåller sina gamla värden
    for n, f, b, c, tjock, rund in (('vanilj', 'vanilj-fika', (None, 1040), 'VANILJ_WH', 5, 4), ('bat', 'bat-fika', (None, 1040), 'BAT_WH', 5, 4), ('kakao', 'kakao-fika', (640, None), 'KAKAO_WH', 0, 10)):
        if not (L / f'{f}.png').exists(): continue
        im = oppna(L / f'{f}.png'); k = min(1, b[0] / im.height if b[0] else b[1] / im.width); im = im.resize((round(im.width * k), round(im.height * k)), Image.LANCZOS); im = spara(im, None, f'mada-{n}-fika.png'); wh[c] = im.size
        K = F / f'form-mada-{n}-kontur.json'          # konturen ritas runt hela formen. Smala delar (rankan, masten, stagen) görs tjockare först, annars rundas de bort
        with tempfile.TemporaryDirectory() as t:
            a = np.asarray(im).copy(); m = a[..., 3] > 100
            if n == 'bat':          # vattnet (turkost) hör inte till konturen: bara båten, det största sammanhängande stycket
                r_, g_, b_ = (a[..., i].astype(int) for i in range(3)); m &= ~((g_ > r_ + 25) & (b_ > r_ + 25)); m = nd.binary_opening(m, iterations=2); lab, _ = nd.label(m); m = lab == np.bincount(lab[lab > 0]).argmax()
            m = nd.binary_fill_holes(m)
            if tjock: m = nd.binary_fill_holes(nd.binary_dilation(m, iterations=tjock))
            a[..., 3] = m * 255; Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', K, '--rund', str(rund)], check=True)
        kk = json.loads(K.read_text()); kk['detaljer'] = [SKALA(d, k) for d in DETALJER[n]]; K.write_text(json.dumps(kk))
        lager(f'{n}-liten', oppna(L / f'{f}.png'), 200, f'{n.upper()}_LITEN')          # återblickens lilla kopia
    if KLART('lager/choklad.png'): wh['CHOKLAD_WH'] = spara(oppna(L / 'choklad.png'), 330, 'mada-choklad.png').size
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
              '/// stammens högra kant på baobab-1 och baobab-2, jämnt från 30 % till 97 % av höjden', 'pub const STAM_KANTER: [[f64; 24]; 2] = [' + ', '.join('[' + ', '.join(f'{k:.4f}' for k in v) + ']' for v in kanter) + '];']
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = {p2(v)};' for d, q in P.items() for n, v in q.items()]
    MF = Path(__file__).parent / 'src/mada_matt.rs'; nya = {x.split('const ')[1].split(':')[0] for x in rader if 'const ' in x}
    gamla = [x + ';' for l in MF.read_text().splitlines() if l.startswith('pub const') for x in l.rstrip(';').split('; pub const ')]; gamla = [x if x.startswith('pub') else 'pub const ' + x for x in gamla]
    rader += [x for x in gamla if x.split('const ')[1].split(':')[0] not in nya]
    MF.write_text('\n'.join(rader) + '\n')
if __name__ == '__main__': main()
