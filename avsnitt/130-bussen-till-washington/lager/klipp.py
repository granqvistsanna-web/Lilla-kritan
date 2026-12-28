#!/usr/bin/env python3
"""Klipper Washingtons lager (130) ur Flows botten: python3 lager/klipp.py [ark …]  ->  lager/<namn>.png, washington.jpg och matt.json. Djuren görs av dockor/bygg.py.
Klippningen är havets (120, lager/klipp.py: ingen kant, färgen i kanten tas inifrån), som i 124 och 129. K.lager mäter avståndet till bottnens färg."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageFilter, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent; O = H / 'original'
sp = importlib.util.spec_from_file_location('K', H.parents[1] / '120-bussen-till-havet/lager/klipp.py'); K = importlib.util.module_from_spec(sp); sp.loader.exec_module(K); K.H, K.O = H, O
ARK = {}
def ark(f): ARK[f.__name__] = f; return f
def klipp(fil, tal, namn, kontur=6, hal=10 ** 9): K.KONTUR = kontur; K.lager(fil, tal, namn, hal=hal); K.KONTUR = 9
def matt(**nya): f = H / 'matt.json'; f.write_text(json.dumps(json.loads(f.read_text()) | nya) + '\n')
@ark
def bakgrund():
    """himlen beskärs upptill och gräset sträcks lite nedåt, så att gräset börjar vid 556 av 923 (den långa dammen och tornets fot ligger på det). Gräsets skiftningar i sidled dämpas, och de yttersta 5 % jämnas ut: bilden läggs spegelvänd bredvid sig själv"""
    J = Image.open(O / 'bakgrund-v2.jpeg').convert('RGB'); a = np.asarray(J).astype(int); kol = a[:, 200:-200].mean(1); y0 = next(y for y in range(900, 1200) if kol[y, 0] > 130 and kol[y + 6, 0] > 130 and kol[y - 14, 0] < 90)
    topp = 150; hh = round((y0 - topp) / (556 / 923)); b = round(hh * 16 / 9); x0 = (J.width - b) // 2; gras = J.crop((x0, y0, x0 + b, J.height - 8)).resize((b, hh - (y0 - topp)), Image.LANCZOS)
    J = np.vstack([np.asarray(J.crop((x0, topp, x0 + b, y0))), np.asarray(gras)]).astype(float); y0 -= topp; x = np.arange(b); k = round(b * .05); korn = J - nd.gaussian_filter(J, (3, 3, 0))
    g = J[y0 + 8:]; slat = nd.gaussian_filter(g, (6, 40, 0)); g += .75 * (nd.gaussian_filter1d(slat.mean(1, keepdims=True), 14, axis=0) - slat)
    w = np.clip(1 - np.minimum(x, b - 1 - x) / k, 0, 1)[None, :, None] ** 1.5; J = J * (1 - w) + (nd.gaussian_filter1d(J, k * .5, axis=1, mode='reflect') + korn * .8) * w
    Image.fromarray(J.clip(0, 255).astype('uint8')).save(H / 'washington.jpg', quality=93); matt(HORISONT=round(y0 / hh * 923)); print('washington.jpg', J.shape, y0 / hh * 923)
def avgrona(namn, gor=lambda a: a[..., 1] > a[..., 0] - 14):
    """den gröna bottnen som ligger kvar inne i det rosa: stora hål blir genomskinliga, prickar får färgen bredvid"""
    a = np.asarray(Image.open(H / f'{namn}.png').convert('RGBA')).copy(); g = nd.binary_dilation(gor(a.astype(int)) & (a[..., 3] > 0), iterations=2); m, n = nd.label(g)
    if not n: return
    stor = (nd.sum(g, m, range(n + 1)) > 260)[m] & g; i = nd.distance_transform_edt(g | (a[..., 3] < 128), return_indices=True)[1]; a[g, :3] = a[i[0][g], i[1][g], :3]
    a[..., 3] = np.where(stor, 0, a[..., 3]); a[..., 3] = np.where(nd.binary_dilation(stor, iterations=2), nd.gaussian_filter(a[..., 3].astype(float), 1), a[..., 3]); Image.fromarray(a).save(H / f'{namn}.png')
def avvita(*namn):
    """samma sak för vit botten, på saker som själva inte har något vitt"""
    for n in namn: avgrona(n, lambda a: a[..., :3].min(2) > 188)
def delar(fil, tal, namn, fran):
    """sakerna på arkets nedre del (från `fran` av höjden), vänster till höger"""
    J = Image.open(O / fil).convert('RGB'); J.crop((0, round(fran * J.height), *J.size)).save(O / '_del.png'); klipp('_del.png', tal, namn, 4); (O / '_del.png').unlink()
@ark
def husrad():
    """det vänstra räcket hängde utanför husväggen: det slutar i en stolpe på trappan i stället"""
    klipp('husrad-v1.jpeg', 24, ['husrad'], 7, 300); a = np.asarray(Image.open(H / 'husrad.png')).copy(); a[600:985, :37, 3] = 0; im = Image.fromarray(a); g = ImageDraw.Draw(im); g.line([(47, 852), (47, 925)], fill=(104, 96, 91, 255), width=10); im.save(H / 'husrad.png', optimize=True)
ROSA = lambda a: (a[..., 0] > a[..., 1] + 22) & (a[..., 2] > a[..., 1] - 14) & (a[..., 0] > 190)
def krona(n, ner): avgrona(n, lambda a: (a[..., 0] > a[..., 1] - 6) & (np.arange(len(a))[:, None] < ner * len(a)))          # bottnens rosa korn i kronans kant (ovanför stammen)
@ark
def lonnar(): klipp('lonnar-v1.jpeg', 24, ['lonntrad', 'lonntrad-litet', 'gatlykta', 'fonster'], 5, 900); [avgrona(n, ROSA) for n in ('lonntrad', 'lonntrad-litet', 'gatlykta', 'fonster')]; krona('lonntrad', .67); krona('lonntrad-litet', .63)
@ark
def park(): N = ['haltrad', 'skogtrad', 'sten', 'stenar', 'not']; klipp('park-v1.jpeg', 24, N, 5, 900); [avgrona(n, ROSA) for n in N]; avgrona('haltrad', lambda a: (a[..., 0] > a[..., 1] - 6) & (a[..., 2] > 95) & (np.arange(len(a))[:, None] < .5 * len(a))); krona('skogtrad', .55)
@ark
def vitahuset():
    """räckets hål på taket fylls med ljus blågrå: genomskinliga såg de ut som bokstäver mot himlen (27/12)"""
    klipp('vitahuset-v2.jpeg', 22, ['vitahuset'], 5, 60); avgrona('vitahuset', lambda a: (a[..., 1] > a[..., 0] + 8) & (a[..., 1] > a[..., 2] + 8))
    a = np.asarray(Image.open(H / 'vitahuset.png')).astype(float); al = a[..., 3:] / 255; inne = nd.binary_fill_holes(a[..., 3] > 128); hal = nd.binary_dilation(inne & (a[..., 3] <= 250), iterations=1) & nd.binary_erosion(inne, iterations=3)
    platta = nd.binary_closing(hal, np.ones((5, 21))) | hal; f = nd.gaussian_filter(platta.astype(float), 1.2)[..., None]          # springorna i en grupp blir en slät platta, annars läses de ändå som bokstäver på håll
    a[..., :3] = np.where(platta[..., None] | (f > .02), np.array([250, 246, 234.]) * (1 - f) + np.array([228, 233, 236.]) * f, a[..., :3]); a[platta, 3] = 255; Image.fromarray(a.astype(np.uint8)).save(H / 'vitahuset.png', optimize=True)
@ark
def hack():
    """fontänens gräddvita sten är nästan lika ljus som bottnens rosa: den klipps på färgtonen"""
    klipp('hack-v2.jpeg', 24, ['y', 'hack', 'fontan', 'parktrad', 'rabatt'], 5, 900); [avgrona(n, ROSA) for n in ('hack', 'parktrad')]; krona('parktrad', .7); krona('hack', 1)
    a = np.asarray(Image.open(O / 'hack-v2.jpeg').convert('RGB').crop((130, 590, 1310, 950))).astype(float); g = nd.gaussian_filter(a, (1.5, 1.5, 0)); m, _ = nd.label(nd.binary_opening(g[..., 0] - g[..., 1] < 19, iterations=3)); m = nd.binary_fill_holes(m == np.bincount(m[m > 0]).argmax())
    m = nd.gaussian_filter(m.astype(float), 4) > .5; inne = nd.binary_erosion(m, iterations=5); ix = nd.distance_transform_edt(~inne, return_indices=True)[1]; a = a[ix[0], ix[1]]; im = Image.fromarray(np.dstack([a, nd.gaussian_filter(m.astype(float), 1) * 255]).astype(np.uint8)); im = im.crop(im.getchannel('A').getbbox()); im.save(H / 'fontan.png', optimize=True); print('fontan', im.size)
@ark
def gras(): N = ['gras-brett', 'gras-remsa', 'gras-hogt', 'maskros']; klipp('gras-v1.jpeg', 24, N, 4, 300); [avgrona(n, ROSA) for n in N]
@ark
def torn():
    """markstrecket under tornet tas bort: bilden kapas strax ovanför det"""
    J = Image.open(O / 'torn-v1.jpeg').convert('RGB'); b, h = J.size; J.crop((round(.36 * b), 0, round(.64 * b), round(.929 * h))).save(O / '_del.png'); klipp('_del.png', 24, ['torn'], 4, 10 ** 9); (O / '_del.png').unlink()
    a = np.asarray(Image.open(H / 'torn.png')).astype(float); fram = np.median(a[1200:1400, 90:170, :3].reshape(-1, 3), 0); a[..., :3] = (a[..., :3] * (np.array([252, 250, 244.]) / fram)).clip(0, 255); Image.fromarray(a.astype(np.uint8)).save(H / 'torn.png', optimize=True)          # samma varma vita som Vita huset
@ark
def dammtrad():
    """raden, almen och kronan. Kronans form vänds upp och ner så att den ojämna kanten hänger neråt framför tornet, men ljuset ligger kvar uppifrån"""
    klipp('damm-trad-v2.jpeg', 24, ['almradtrad', 'almtrad', 'krona'], 5, 900); [avgrona(n, ROSA) for n in ('almradtrad', 'almtrad', 'krona')]; krona('almradtrad', .5); krona('almtrad', .5); krona('krona', 1)
    q = np.asarray(Image.open(H / 'almtrad.png')).astype(float).copy(); q[:round(.64 * len(q)), :, :3] = (q[:round(.64 * len(q)), :, :3] * [.72, .82, .74]); Image.fromarray(q.astype(np.uint8)).save(H / 'almtrad.png', optimize=True)          # lika mörk krona som de andra
    a = np.asarray(Image.open(H / 'krona.png')).astype(float); fyll = nd.binary_erosion(a[..., 3] > 250, iterations=10); f = nd.median_filter(a[..., :3], (13, 13, 1)); prick = (a[..., :3].min(2) - f.min(2)) > 22; c = np.where(prick[..., None], f, a[..., :3])
    u = nd.gaussian_filter(nd.binary_erosion(fyll, iterations=8).astype(float), 3)[..., None]; ut = (c * u + c[::-1] * (1 - u)) * np.linspace(1.04, .82, len(a))[:, None, None]          # hörnen, där formen är bredare, får kronans egen struktur
    Image.fromarray(np.dstack([ut, a[::-1, :, 3]]).clip(0, 255).astype(np.uint8)).save(H / 'krona.png', optimize=True)
    t = Image.open(H / 'almtrad.png'); t = t.crop((0, round(.66 * t.height), t.width, t.height)); t.crop(t.getchannel('A').getbbox()).save(H / 'stam.png', optimize=True)          # stammen under den första kronan vid dammen
@ark
def kronor():
    """två olika trädkronor närmast bussen vid dammen (27/12: den gamla kronan var mörk, strimmig och prickig i underkanten). Lite mörkare än i Flow, åt trädradens gröna, så att de ligger framför"""
    klipp('kronor-v2.jpeg', 24, ['krona', 'krona2'], 5, 900)
    for n, ton in (('krona', [.70, .80, .92]), ('krona2', [.74, .83, .74])):
        avgrona(n, ROSA); a = np.asarray(Image.open(H / f'{n}.png')).astype(float); f = nd.median_filter(a[..., :3], (15, 15, 1)); prick = nd.binary_dilation((a[..., :3].min(2) - f.min(2)) > 14, iterations=1); a[prick, :3] = f[prick]; a[..., :3] *= ton; Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(H / f'{n}.png', optimize=True)
@ark
def fika():
    """pannkakorna ställs på tallriken: samma bild i fönstret, i fikapausen och i återblicken"""
    klipp('fika-v1.jpeg', 24, ['_stapel', '_fat', 'lonnlov'], 4, 900); s, f = (Image.open(H / f'{n}.png') for n in ('_stapel', '_fat')); f = f.resize((round(1.34 * s.width), round(1.34 * s.width * f.height / f.width)), Image.LANCZOS)
    y = s.height - round(.60 * f.height); b = Image.new('RGBA', (f.width, y + f.height)); b.alpha_composite(f, (0, y)); x = (f.width - s.width) // 2
    sk = Image.new('RGBA', b.size); m = Image.new('L', b.size); m.paste(s.getchannel('A'), (x + 8, 14)); m = m.filter(ImageFilter.GaussianBlur(9)).point(lambda v: v * .3); sk.paste((120, 84, 52), (0, 0), m); fa = np.asarray(b.getchannel('A')); q = np.asarray(sk).copy(); q[..., 3] = np.minimum(q[..., 3], fa); b.alpha_composite(Image.fromarray(q)); b.alpha_composite(s, (x, 0))
    b.save(H / 'pannkaka.png', optimize=True); print('pannkaka', b.size); [(H / f'{n}.png').unlink() for n in ('_stapel', '_fat')]
@ark
def pannhus():
    """huset där pannkakorna syns före fikapausen: husradens rosa hus, med det öppna fönstret i stället för det nedre fönstret. Körs efter husrad, lonnar och fika"""
    q = 2674 / 1500; A = lambda v: round(v * q); x0 = 256; hus = Image.open(H / 'husrad.png').convert('RGBA').crop((A(x0), 0, A(628), 1056))
    form = [(258, 8), (620, 1), (627, 5), (610, 50), (609, 584), (470, 584), (470, 588), (286, 588), (286, 583), (277, 583), (277, 52), (258, 16)]          # husets egen kant, läst i bilden: grannhusen utanför tas bort
    m = Image.new('L', hus.size); ImageDraw.Draw(m).polygon([(A(x) - A(x0), A(y)) for x, y in form], fill=255); m = m.filter(ImageFilter.GaussianBlur(1.2)); hus.putalpha(Image.fromarray(np.minimum(np.asarray(m), np.asarray(hus)[..., 3])))
    b = A(166); w = Image.open(H / 'fonster.png').convert('RGBA'); w = w.resize((b, round(b * w.height / w.width)), Image.LANCZOS); wx, wy = A(436) - A(x0), A(300); hus.alpha_composite(w, (wx, wy))
    p = Image.open(H / 'pannkaka.png'); pb = round(.52 * b); p = p.resize((pb, round(pb * p.height / p.width)), Image.LANCZOS); hus.alpha_composite(p, (wx + (b - pb) // 2, wy + round(.935 * w.height) - p.height)); hus.save(H / 'pannhus.png', optimize=True); print('pannhus', hus.size)
def glad_min(a):
    """kafémannens glada min (28/12, mustaschen pekade nedåt och dolde munnen): kort mustasch med spetsarna uppåt, ett öppet leende under och ögonbrynen högre. Talen är px i hans ruta"""
    a = a.copy(); r = np.random.default_rng(130); y, x = np.mgrid[:a.shape[0], :a.shape[1]]; ruta = lambda x0, y0, x1, y1: (x >= x0) & (x < x1) & (y >= y0) & (y < y1)
    bryn = ruta(312, 388, 404, 430) | ruta(526, 388, 618, 430); mork = nd.gaussian_filter((bryn & (a[..., :3].sum(2) < 480)).astype(float), .7); gammalt = a.copy()
    # huden tillbaka: jämn färg ur huden runt om, med samma korn
    bort = nd.binary_dilation((bryn | ruta(378, 514, 556, 590)) & (a[..., :3].sum(2) < 610), iterations=5) & ~(ruta(370, 480, 556, 519) & (a[..., 0] > 190)); hud = ruta(300, 380, 630, 610) & ~bort & (a[..., 1] > 185) & (a[..., 1] < 212)
    v = nd.gaussian_filter(hud.astype(float), 16) + 1e-6; jamn = np.stack([nd.gaussian_filter(a[..., k] * hud, 16) / v for k in range(3)], 2) + nd.gaussian_filter(r.normal(0, 1, a.shape[:2]), .8)[..., None] * 3
    v = nd.gaussian_filter(bort.astype(float), 1.2)[..., None]; a[..., :3] = a[..., :3] * (1 - v) + jamn * v
    v = np.roll(mork, -11, axis=0)[..., None]; a[..., :3] = a[..., :3] * (1 - v) + np.roll(gammalt[..., :3], -11, axis=0) * v
    def bez(p, n=24):
        ut = []
        for p0, p1, p2, p3 in zip(p[::3], p[1::3], p[2::3], p[3::3]): t = np.linspace(0, 1, n)[:, None]; ut += list((1 - t) ** 3 * np.array(p0) + 3 * (1 - t) ** 2 * t * np.array(p1) + 3 * (1 - t) * t * t * np.array(p2) + t ** 3 * np.array(p3))
        return ut
    def mala(p, farg, korn=1.1, inom=None):
        b = Image.new('L', (a.shape[1] * 4, a.shape[0] * 4)); ImageDraw.Draw(b).polygon([(q[0] * 4, q[1] * 4) for q in p], fill=255); m = nd.gaussian_filter(np.asarray(b.resize((a.shape[1], a.shape[0]), Image.LANCZOS)) / 255., .9)
        m = np.clip((m + korn * .11 * nd.gaussian_filter(r.normal(0, 1, m.shape), .9) * 3 * (m > .02) * (m < .98) - .5) * 2.2 + .5, 0, 1); m = m if inom is None else m * inom; ljus = nd.gaussian_filter(r.normal(0, 1, m.shape), 1.)[..., None] * 9
        a[..., :3] = np.clip(a[..., :3] * (1 - m[..., None]) + (np.array(farg) + ljus) * m[..., None], 0, 255); return m
    c = 466
    mun = mala(bez([(c - 60, 550), (c - 30, 565), (c + 30, 565), (c + 60, 550), (c + 56, 588), (c + 28, 610), (c, 610), (c - 28, 610), (c - 56, 588), (c - 60, 550)]), (160, 62, 56))
    mala(bez([(c - 44, 602), (c - 26, 581), (c + 26, 581), (c + 44, 602), (c + 24, 622), (c - 24, 622), (c - 44, 602)]), (240, 142, 134), .5, mun)
    halva = [(0, 522), (10, 514), (28, 516), (40, 522), (49, 526), (54, 518), (58, 510), (64, 503), (74, 508), (71, 518), (66, 536), (52, 543), (38, 543), (26, 544), (10, 543), (0, 534)]
    for s in (-1, 1): mala(bez([(c + s * q[0], q[1]) for q in halva]), (88, 62, 54))
    return a
@ark
def kafeman():
    """kafémannen som säljer pannkakorna (Sanna 28/12): kafékvinnans bild (126) med annat huvud, samma kropp på samma ställe, så att hennes arm och blinkning passar. Läggs i hennes ruta, 779 × 1556, med förklädets nederkant och handen på samma ställe"""
    J = Image.open(O / 'kafeman-v1.jpeg').convert('RGB'); J.resize((2400, 1792), Image.LANCZOS).save(O / '_man.png'); klipp('_man.png', 22, ['kafeman', '_arm'], 3); [f.unlink() for f in (O / '_man.png', H / '_arm.png')]
    m = Image.open(H / 'kafeman.png').convert('RGBA'); b = Image.new('RGBA', (779, 1556)); b.alpha_composite(m.crop((0, 0, min(779, m.width), m.height)), (0, 1556 - m.height));     a = np.asarray(b).astype(float); y, x = np.mgrid[:a.shape[0], :a.shape[1]]          # samma glans i ögonen som kvinnan
    for ox in (372, 571): v = np.clip(1.6 * (1 - np.hypot((x - ox) / 6, (y - 461) / 7.5)) + .3, 0, 1)[..., None]; a[..., :3] = a[..., :3] * (1 - v) + np.array((247, 243, 240)) * v
    a = glad_min(a)
    Image.fromarray(a.astype('uint8')).save(H / 'kafeman.png', optimize=True); print('kafeman', m.size)
@ark
def kiosk():
    """pannkakskiosken (Sanna 28/12): tomt fönster, mannen och pannkakorna läggs in av koden (washington.rs, `kiosken`)"""
    klipp('kiosk-v1.jpeg', 22, ['kiosk'], 5)
@ark
def skolbuss():
    """fikapausens skolbuss (Sanna 28/12), och barnen i fönstren för sig i samma ruta (RUTOR: fönstren, andelar av bussen)"""
    klipp('skolbuss-v2.jpeg', 24, ['skolbuss'], 5, 10 ** 9)
    klipp('skolbuss-barn-v1.jpeg', 24, ['skolbuss-barn'], 5, 10 ** 9); bas = Image.open(H / 'skolbuss.png'); q = np.asarray(Image.open(H / 'skolbuss-barn.png').convert('RGBA').resize(bas.size, Image.LANCZOS)).astype(float); ut = np.zeros_like(q)
    for a, _, b, _ in json.loads((H / 'matt.json').read_text())['RUTOR']:          # bara barnet: rutans ljusblå glas blir genomskinligt, från kanten och in
        x0, x1, y0, y1 = round(a * bas.width) + 3, round(b * bas.width) - 3, 92, 185; r = q[y0:y1, x0:x1]; glas = np.median(r[4:10, 4:10, :3], axis=(0, 1)); d = np.linalg.norm(r[..., :3] - glas, axis=2)
        m, _ = nd.label(d < 26); kant = set(m[2]) | set(m[:60, 2]) | set(m[:60, -3]); al = np.pad(~np.isin(m, list(kant - {0})), 4, mode='edge'); al = nd.gaussian_filter(nd.binary_opening(al, np.ones((7, 7)))[4:-4, 4:-4].astype(float), .8); n, _ = nd.label(al > .4); al[n != np.bincount(n[n > 0]).argmax()] = 0
        ut[y0:y1, x0:x1, :3] = r[..., :3]; ut[y0:y1, x0:x1, 3] = al * 255
    Image.fromarray(ut.clip(0, 255).astype(np.uint8)).save(H / 'skolbuss-barn.png')
@ark
def raket(): klipp('raket-v1.jpeg', 24, ['raket'], 5, 300)
if __name__ == '__main__': [ARK[a]() for a in sys.argv[1:] or ARK]
