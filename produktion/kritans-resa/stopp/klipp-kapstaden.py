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
# kontrasten (Sanna 30/12: "polish contrast overall, such as flowers"), som i klipp-helsingfors.py: kurvor per lager, så att blommor, blad, stenar och hus skiljer sig från sanden, havet och varandra. Klippgrävlingen får varmare päls, PALS, annars är den lika grå som stenarna; de andra dockorna och fikans saker rörs inte
def kurva(a, g, m=1.): a = 255 * (np.clip(a, 0, 255) / 255) ** np.asarray(g); l = a @ [.3, .59, .11]; return np.clip(l[..., None] + (a - l[..., None]) * m, 0, 255)          # g: gamma (gärna per kanal), m: mättnaden
SAND = (1.35, 1.6, 2.1), 1.          # varmare och mörkare, samma i bakgrunden, dynerna och gatans strand
def blad(a):
    """bladen är grågröna: riktigt gröna, med samma ljus och skugga som förut"""
    l = 255 * ((a @ [.3, .59, .11]) / 255) ** 1.5; return np.clip(l[..., None] * [.84, 1.07, .62] + [0, 2, 4], 0, 255)
def farga(f, a):
    vikt = lambda v, d=10.: np.clip(v / d + .5, 0, 1)[..., None]
    if f.startswith(('buske', 'gras', 'dyn')):
        gron = vikt(a[..., 1] - a[..., 0] - 2); ut = kurva(a, (1.2, 1.35, 1.75)) if f.startswith('dyn') else kurva(a, (1.05, 1.6, 1.25), 1.05); return ut * (1 - gron) + blad(a) * gron
    g, m = KONTRAST.get(f, (1., 1.)); return kurva(a, g, m)
KONTRAST = {**dict.fromkeys(('stenhog', 'sittsten', 'rund-sten', 'smastenar'), ((1.35, 1.38, 1.38), 1.)), **dict.fromkeys(('laga-1', 'laga-skorpor', 'laga-3'), (1.35, 1.12)), 'platta-hus': (1.45, 1.1), 'hoga-hus': (1.45, 1.1), 'stad': (1.3, 1.), 'fyr': (1.3, 1.06), 'bat': (1.35, 1.1), 'berg': (1.05, 1.1), 'molnbank': (1.5, 1.), 'molnduk-1': (1.6, 1.), 'molnduk-2': (1.6, 1.), 'kiosk': (1.2, 1.05), 'kiosk-markis': (1.2, 1.05)}
PALS = (1.12, 1.42, 1.7), 1.
def pals(im): a = np.asarray(im).astype(float); return Image.fromarray(np.dstack([kurva(a[..., :3], *PALS), a[..., 3]]).round().astype(np.uint8))
def oppna(f): im = Image.open(L / f'{f}.png').convert('RGBA'); a = np.asarray(im).astype(float); return Image.fromarray(np.dstack([farga(f, a[..., :3]), a[..., 3]]).round().astype(np.uint8))
def bakgrund():
    """himlen, havet och sanden var för sig, med mjuka gränser där bilden själv byter"""
    a = np.asarray(Image.open(L / 'kapstaden.jpg').convert('RGB')).astype(float); y = np.arange(len(a))[:, None, None]; X = json.loads((L / 'matt.json').read_text()); k = len(a) / 1080
    sand = np.clip((a[..., 0] - a[..., 2] - 4) / 14, 0, 1)[..., None] * (y > (X['STRAND'] - 60) * k); hav = (y > X['HORISONT'] * k).astype(float); him = kurva(a, 1.35, 1.12); ut = him * (1 - hav) + kurva(a, 1.5, 1.08) * hav
    return Image.fromarray((ut * (1 - sand) + kurva(a, *SAND) * sand).round().astype(np.uint8))
sandfarg = lambda h: '#' + ''.join(f'{round(v):02X}' for v in kurva(np.array([int(h[i:i + 2], 16) for i in (1, 3, 5)], float)[None], *SAND)[0])          # sandens enfärgade ytor i koden (SAND_O, SAND_N)
DETALJER = json.loads((H / 'kapstaden-detaljer.json').read_text())          # kritans detaljstreck i fikapausens saker, i bildens px
# (lagret, höjden i px, konstanten, höjden på en liten kopia)
LAGER = (('laga-1', 520, 'LAGA1', 0), ('laga-skorpor', 560, 'SKORPHUS', 0), ('laga-3', 520, 'LAGA3', 0), ('buske', 420, 'BUSKE', 0), ('buske-liten', 260, 'BUSKE_LITEN', 0), ('buske-gron', 300, 'BUSKE_GRON', 0), ('gras-1', 190, 'GRASTUVA', 0), ('gras-2', 170, 'GRASTUVA2', 0),
         ('fyr', 1180, 'FYREN_B', 520), ('bat', 230, 'BAT', 0), ('dyn', 420, 'DYN', 0), ('dyn-lag', 240, 'DYN_LAG', 0), ('stenhog', 520, 'STENHOG', 0), ('sittsten', 260, 'SITTSTEN', 0), ('rund-sten', 280, 'RUND_STEN', 0), ('smastenar', 110, 'SMASTENAR', 0),
         ('berg', 1150, 'BERG', 420), ('molnbank', 330, 'BANK', 0), ('molnduk-1', 520, 'DUK', 0), ('molnduk-2', 500, 'DUK2', 0), ('platta-hus', 620, 'PLATTA_HUS', 250), ('hoga-hus', 1060, 'HOGA_HUS', 0))
NAMN = {'FYREN_B': 'FYREN_LITEN', 'PLATTA_HUS': 'PLATTA_LITEN'}
def horn(im):
    """skorpans övre högra hörn går av längs en ojämn linje: bilden utan hörnet i samma ruta, biten för sig, och bitens ruta i skorpans px"""
    a = np.asarray(im).astype(int); b, h = im.size; x0, y0, x1, y1 = im.getchannel('A').point(lambda v: 255 * (v > 100)).getbbox(); d = .34 * (y1 - y0); n = 9; rng = np.random.default_rng(132)
    linje = [(x1 - 1.25 * d + (1.25 * d + 12) * i / (n - 1), y0 - 12 + (d + 12) * (i / (n - 1)) + (0 if i in (0, n - 1) else rng.uniform(-9, 9))) for i in range(n)]
    m = Image.new('L', (b * 2, h * 2)); ImageDraw.Draw(m).polygon([(2 * x, 2 * y) for x, y in linje + [(b, y0 + d), (b, 0), (linje[0][0], 0)]], fill=255); m = np.asarray(m.resize((b, h), Image.LANCZOS)) / 255.
    def med(w):          # brottytan är ljusare: inkråmet
        ut = np.asarray(im).astype(float).copy(); ut[..., 3] *= w; inne = ut[..., 3] > 128; djup = nd.distance_transform_edt(w > .5); z = np.clip((9 - djup) / 5, 0, 1) * (inne & (a[..., 3] > 128)); ut[..., :3] = ut[..., :3] * (1 - .75 * z[..., None]) + np.array([244, 214, 156.]) * .75 * z[..., None]; return Image.fromarray(ut.clip(0, 255).astype(np.uint8))
    rest, bit = med(1 - m), med(m); r = bit.getchannel('A').point(lambda v: 255 * (v > 8)).getbbox(); return rest, bit.crop(r), [r[0], r[1], r[2] - r[0], r[3] - r[1]]
FAT = (1860, 716, 255, 14)          # rutan med fatet, och var skorpans ruta (1349 × 507) ligger i den
def pa_fat(im, mat=(*FAT, 424, 252, (600, 78, 58))):
    """skorpan ligger på samma blåa fat som i fönstret (mat som står framme ligger på ett fat, Sanna 27/12): sett lite uppifrån, som skorpan. I bilden, så att teckningen och konturen får samma form"""
    B, H_, ox, oy, fy, ry, sk_ = mat; q = 2; y, x = np.mgrid[0:H_ * q, 0:B * q] / q; cx, cy = B / 2, fy; rng = np.random.default_rng(7)
    v = np.arctan2((y - cy) / ry, (x - cx) / 902); vag = 1.6 * np.sin(5 * v) + 1.1 * np.sin(9 * v + 1)          # en lätt handritad kant
    e = lambda rx, ry, dy=0: np.clip((1 - np.hypot((x - cx) / rx, (y - cy - dy) / ry)) * min(rx, ry) + vag + .5, 0, 1)
    korn = nd.gaussian_filter(rng.normal(size=x.shape), (1.4, 3.2)); korn /= korn.std(); ut = np.zeros((*x.shape, 4))
    def lagg(a, f, k=0.): f = np.array(f, float) * (1 + k * korn[..., None]); ut[..., :3] = ut[..., :3] * (1 - a[..., None]) + f * a[..., None]; ut[..., 3] = np.maximum(ut[..., 3], a)
    lagg(e(902, ry, 24), (62, 92, 138)); lagg(e(897, ry - 5, 22), (86, 122, 172), .02)          # fatets tjocklek nedtill, med en mörkare linje i fatets egen färg
    lagg(e(902, ry), (62, 92, 138)); lagg(e(896, ry - 6), (148, 183, 214), .025); lagg(e(846, ry * .88, 3), (108, 146, 192)); lagg(e(841, ry * .88 - 4, 5), (122, 160, 203), .02)          # kanten, linjen innanför och ytan
    sk = nd.gaussian_filter(e(*sk_), (9, 20)); lagg(np.minimum(sk * .42, ut[..., 3]), (52, 78, 118))          # skorpans skugga på fatet
    fat = Image.fromarray((np.dstack([ut[..., :3].clip(0, 255), ut[..., 3] * 255])).astype(np.uint8)).resize((B, H_), Image.LANCZOS); fat.alpha_composite(im, (ox, oy)); return fat
def skorpan():
    """skorpan på sitt fat i fikapausen: bilden, bilden utan hörnet, biten och kritans kontur. Återblickens skorpa (-liten) är utan, den får sitt fat i slut_kapstaden.rs"""
    im = oppna('skorpan-fika'); assert im.size == (1349, 507), im.size
    litet = 970 / FAT[0]; hel = pa_fat(im); spara(hel, round(hel.height * litet), 'kapstaden-skorpan-fika.png'); rest, bit, r = horn(im); spara(pa_fat(rest), round(hel.height * litet), 'kapstaden-skorpan-rest.png'); spara(bit, round(bit.height * litet), 'kapstaden-skorpan-horn.png')
    k = kontur(hel, 'skorpan'); k['detaljer'] = DETALJER['skorpan']; (F / 'form-kapstaden-skorpan-kontur.json').write_text(json.dumps(k)); return hel.size, [r[0] + FAT[2], r[1] + FAT[3], r[2], r[3]]
KAKFAT = (1860, 884, 180, 40, 540, 310, (700, 110, 44)); KAKFAT_LITET = (1860, 700, 180, 14, 500, 160, (700, 70, 40))          # fatet under den flätade kakan: i fikapausen lite uppifrån, i kiosken nästan från sidan
def kakan():
    """den flätade kakan på sitt fat: fikapausens bild, konturen med flätans varv, och en liten till kiosken"""
    im = oppna('kaka-fika'); hel = pa_fat(im, KAKFAT); spara(hel, round(hel.height * 1080 / hel.width), 'kapstaden-kaka-fika.png'); lager('kaka-liten', pa_fat(im, KAKFAT_LITET), 200, 'KAKAN_LITEN')
    k = kontur(hel, 'kaka'); k['detaljer'] = DETALJER.get('kaka', []); (F / 'form-kapstaden-kaka-kontur.json').write_text(json.dumps(k)); return hel.size
PINGVIN = dict(kropp=(0, 0, 1.), huvud=(-293, -304, 1.1), vinge=(500, 285, .95)); PSKALA = .36          # delarnas plats i pingvinens ruta (kroppens px i arket), och bildernas skala
def saker():
    """fikans blomma (protean) och strand, och pingvinen som badar (Sanna 28/12). *_WH är rutan som konturen och strecken är mätta i; bilden sparas så stor som den visas"""
    wh = {'KAKAN_WH': kakan(), 'KIOSK_WH': oppna('kiosk').size, 'KIOSK_RUTA': [274, 526, 1170, 969]}          # kioskens fönster i dess px: vänster, överkant, höger, disken
    lager('kiosk', oppna('kiosk'), 640, 'KIOSKEN'); lager('kiosk-markis', oppna('kiosk-markis'), 640, 'KIOSK_MARKIS'); lager('stad', oppna('stad'), 380, 'STAD'); lager('stad-liten', oppna('stad'), 170, 'STAD_LITEN')
    for n, c, b, visas in (('protea', 'PROTEA', 1899, 900), ('strand', 'STRANDEN', 2618, 1160)):
        im = oppna(f'{n}-fika'); assert im.width == b, (n, im.size); wh[f'{c}_WH'] = im.size; h = round(im.height * visas / b); spara(im, h, f'kapstaden-{n}-fika.png')
        if n == 'protea': spara(oppna('protea-krans'), h, 'kapstaden-protea-krans.png'); lager('protea-fika-liten', im, 330, 'PROTEA_LITEN')
        else: klippor(im)
        k = uddar(im) if n == 'protea' else kontur(im, n); k['detaljer'] = DETALJER[n]; (F / f'form-kapstaden-{n}-kontur.json').write_text(json.dumps(k))
    for n, (x, y, s) in PINGVIN.items():
        im = oppna(f'pingvin-{n}'); q = s * PSKALA; im = im.resize((round(im.width * q), round(im.height * q)), Image.LANCZOS); l = 14; ut = Image.new('RGBA', (im.width + 2 * l, im.height + 2 * l)); ut.paste(im, (l, l)); m = np.asarray(ut)[..., 3] > 110
        kant = np.clip(10.5 - nd.distance_transform_edt(~m), 0, 1); vit = Image.fromarray(np.dstack([np.full((*m.shape, 3), 253.), kant * 255]).astype(np.uint8)); spara(ut, None, f'kapstaden-pingvin-{n}.png'); spara(vit, None, f'kapstaden-pingvin-kant-{n}.png')
        wh[f'PING_{n.upper()}'] = [round(v, 1) for v in (x - l / PSKALA, y - l / PSKALA, ut.width / PSKALA, ut.height / PSKALA)]
    return wh
def klippor(im):
    """strandens två klippgrupper var för sig: i återblicken står de på sanden i viken mellan husraderna (Sanna 2/1: "improve the integrated strand here")"""
    a = np.asarray(im).astype(float); gra = nd.binary_opening((np.ptp(a[..., :3], axis=2) < 16) & (a[..., 1] < 205) & (a[..., 3] > 128), iterations=3)
    for n, c, r in (('v', 'KLIPPOR_V', np.s_[:, :1000]), ('h', 'KLIPPOR_H', np.s_[:, 1800:])):
        lab, _ = nd.label(gra[r]); m = nd.binary_fill_holes(nd.binary_closing(lab == 1 + np.argmax(np.bincount(lab.ravel())[1:]), iterations=6)); m = nd.binary_erosion(m, iterations=3)
        bit = a[r].copy(); bit[..., 3] = 255 * np.clip((nd.gaussian_filter(m.astype(float), 2) - .5) * 1.6 + .5, 0, 1); ut = Image.fromarray(bit.clip(0, 255).astype(np.uint8)); lager(f'strand-klippor-{n}', ut.crop(ut.getchannel('A').point(lambda v: 255 * (v > 20)).getbbox()), 380, c)
def uddar(im):
    """en kontur med spetsarna kvar, som lovkontur i klipp-washington.py: mjukt mellan hörnen, hörnen orörda. Börjar nere vid stjälken"""
    import cv2
    q = nd.binary_fill_holes(np.asarray(im)[..., 3] > 128); q = nd.binary_erosion(q, iterations=8); c = max(cv2.findContours(q.astype(np.uint8), cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_NONE)[0], key=cv2.contourArea); h = cv2.approxPolyDP(c, 22, True)[:, 0]; c = c[:, 0].astype(float)
    ix = sorted(int(np.argmin(np.hypot(*(c - v).T))) for v in h); p = []
    for i, j in zip(ix, ix[1:] + [ix[0] + len(c)]):
        b = c[np.arange(i, j + 1) % len(c)]; n = max(2, round(len(b) / 26)); u = np.arange(len(b)); g = np.stack([nd.gaussian_filter1d(b[:, k], 14, mode='nearest') for k in (0, 1)], 1); v = np.minimum(1, np.minimum(u, len(b) - 1 - u) / 28)[:, None]; g = b * (1 - v) + g * v
        p += [[np.interp(z, u, g[:, k]) for k in (0, 1)] for z in np.linspace(0, len(b) - 1, n + 1)[:-1]]
    p = np.array(p)
    if cv2.contourArea(p.astype(np.float32), oriented=True) < 0: p = p[::-1]
    p = np.roll(p, -int(np.argmin(np.hypot(p[:, 0] - 910, p[:, 1] - im.height))), axis=0); f = lambda v: f'{v:.1f}'
    return {'d': 'M' + ' L'.join(f'{f(x)} {f(y)}' for x, y in p) + ' Z', 'punkter': len(p), 'start': p[0].round(1).tolist(), 'hornradie': 0.006}
def kontur(im, n):
    with tempfile.TemporaryDirectory() as t:
        a = np.asarray(im).copy(); a[..., 3] = nd.binary_fill_holes(a[..., 3] > 100) * 255; Image.fromarray(a).save(f'{t}/hel.png'); subprocess.run(['python3', R / 'verktyg/kontur.py', f'{t}/hel.png', f'{t}/k.json', '--rund', '8'], check=True, stdout=subprocess.DEVNULL); return json.loads(Path(f'{t}/k.json').read_text())
def main():
    M.mkdir(exist_ok=True)
    for n, h, c, liten in LAGER:
        im = oppna(n); lager(n, im, h, c)
        if liten: lager(f'{n}-liten', im, liten, NAMN.get(c, f'{c}_LITEN'))
    matt = next(q for q in ((2043 - n, 1149 - n // 2) for n in range(40)) if q not in SEDDA); SEDDA.add(matt); im = bakgrund().resize(matt, Image.LANCZOS); im.save(M / 'kapstaden.jpg', quality=93); print('kapstaden.jpg', matt)          # ett eget mått, inte en annan stads
    wh = {}
    # *_WH är sakens ruta, som konturen och strecken är mätta i. Själva bilden sparas så stor som den visas (visas: bredden i bild), eftersom varje bild tar bredd × höjd × 4 byte i programmet
    wh['SKORPAN_WH'], wh['SKORPAN_HORN'] = skorpan(); im = oppna('skorpan-fika'); lager('skorpan-fika-liten', im.resize((round(im.width * 640 / im.height), 640), Image.LANCZOS) if im.height > 640 else im, 330, 'SKORPAN_LITEN'); wh.update(saker())
    # dockorna: delens ruta i riggens px (1024), -liten till slutet och fikan
    rutor = {}; P = {}
    for djur, sl in (('parlhona', .42), ('klippgravling', .42)):
        D = A / 'dockor' / djur; rutor[djur] = {}; P[djur] = json.loads((D / 'punkter.json').read_text()); L_ = json.loads((D / f'{djur}-rigg.json').read_text())['lager']
        for d in L_ + [f'kant-{q}' for q in L_]:          # kant-: delens vita siluett, längst bak
            im = Image.open(D / f'cut/{djur}-{d}.png').convert('RGBA'); x0, y0, x1, y1 = im.getchannel('A').getbbox(); rutor[djur][d] = [x0, y0, x1 - x0, y1 - y0]; im = im.crop((x0, y0, x1, y1)); im = pals(im) if djur == 'klippgravling' and not d.startswith('kant-') else im
            for namn, k in ((djur, 1), (f'{djur}liten', sl)): spara(im.resize((max(1, round(im.width * k)), max(1, round(im.height * k))), Image.LANCZOS), None, f'kapstaden-{namn}-{d}.png')
    lager('klippgravling-boll', pals(Image.open(A / 'dockor/klippgravling/boll.png').convert('RGBA')), 420, 'BOLL')
    (H / 'src/kapstaden-rutor.json').write_text(json.dumps(rutor) + '\n'); skriv(wh, P); print(len(SEDDA), 'mått')
def skriv(wh, P):
    X = json.loads((L / 'matt.json').read_text()); X |= {n: sandfarg(X[n]) for n in ('SAND_O', 'SAND_N')}          # mått som läses av på bilderna: horisonten, bergets kant, stenens yta
    tal = lambda v: f'"{v}"' if isinstance(v, str) else repr(float(v)); typ = lambda v: '&str' if isinstance(v, str) else 'f64'
    rader = ['//! Måtten på Kapstadens bilder (132), skrivna av ../klipp-kapstaden.py: ändra inte för hand. Talen: avsnitt/132-bussen-till-kapstaden/lager/matt.json', 'use crate::paris_matt::Bild;']
    rader += [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + ['pub const LAGA: [Bild; 3] = [LAGA1, SKORPHUS, LAGA3];'] + [f'pub const {c}: [f64; {len(v)}] = {[float(q) for q in v]};' for c, v in wh.items()]
    rader += [f'pub const {n}: [f64; {len(v)}] = {[float(q) for q in v]};' if isinstance(v, list) else f'pub const {n}: {typ(v)} = {tal(v)};' for n, v in X.items()]
    rader += [f'pub const {d.upper()}_{n.upper()}: [f64; 2] = [{v[0]:.1f}, {v[1]:.1f}];' for d, q in P.items() for n, v in q.items()]
    (H / 'src/kapstaden_matt.rs').write_text('\n'.join(rader) + '\n')
if '--skorpan' in sys.argv:          # bara skorpan: de andra bilderna och måtten rörs inte
    import re
    F = Path(os.environ.get('KAPSTADEN_DATA', F)); SEDDA |= {Image.open(f).size for f in MED.iterdir() if f.suffix in ('.png', '.jpg') and 'skorpan-' not in f.name}; wh, hn = skorpan(); m = Path(os.environ.get('KAPSTADEN_MATT', H / 'src/kapstaden_matt.rs')); t = m.read_text()
    for c, v in (('SKORPAN_WH', wh), ('SKORPAN_HORN', hn)): t, n = re.subn(rf'(pub const {c}: \[f64; \d\] = )\[.*?\];', lambda q: q[1] + f'{[float(x) for x in v]};', t); assert n == 1, c
    m.write_text(t); print(wh, hn); sys.exit()
if '--saker' in sys.argv:          # bara blomman, stranden och pingvinen: de andra bilderna rörs inte
    import re
    SEDDA |= {Image.open(f).size for f in MED.iterdir() if f.suffix in ('.png', '.jpg') and not re.search('kaka-|kiosk|-stad|protea|strand-|pingvin', f.name)}; wh = saker(); m = H / 'src/kapstaden_matt.rs'; t = m.read_text()
    rader = [f'pub const {c}: Bild = ("{f}", {q:.4f});' for c, (f, q) in BILD.items()] + [f'pub const {c}: [f64; {len(v)}] = {[float(x) for x in v]};' for c, v in wh.items()]
    for rad in rader: c = rad.split(':')[0]; t = re.sub(rf'{c}:.*\n', '', t) + rad + '\n'
    m.write_text(t); print(*rader, sep='\n'); sys.exit()
if __name__ == '__main__': assert '--matt' not in sys.argv or 'KAPSTADEN_MEDIA' in os.environ; main()
