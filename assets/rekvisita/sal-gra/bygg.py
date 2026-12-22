#!/usr/bin/env python3
"""Sälen i profil (avsnitt 106): dockark -> cut/, sal-rigg.json, prov.jpg, jamforelse.jpg. Mått och lager: rekvisita/sal-gra.md.
Eget skript, för verktyg/djur_rund.py kräver fyra ben och räknar grått som skugga.
  python3 assets/rekvisita/sal-gra/bygg.py                 riggen och prov.jpg
  bash verktyg/rendera-plats.sh python3 assets/rekvisita/sal-gra/bygg.py --film     riggtest.mp4 (14 s)
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from scipy import ndimage
M = Path(__file__).resolve().parent
sys.path.insert(0, str(M.parents[2] / 'verktyg'))
import tunn_kant

KANT, SKUGGA = 7, [7, 3, 6, 0.35]
F = 0.80; OX, OY = 512 - F * 696, 960 - F * 712          # förlagans px (1376 bred) -> riggens 1024, närmre fenan på y = 960
P = lambda x, y: (OX + F * x, OY + F * y)
# del: mitt på arket (andel), ruta i förlagan (x0, y0, bredd), vridpunkt i förlagan
DEL = {'body':     ((.36, .34), (290, 178, 858), None),
       'huvud':    ((.81, .27), (105, 60, 398), (430, 330)),
       'fena-1':   ((.20, .78), (233, 484, 200), (392, 510)),     # bortre framfenan, bakom kroppen
       'fena-2':   ((.48, .78), (553, 480, 220), (608, 520)),     # närmre framfenan, framför kroppen
       'bakfena':  ((.82, .73), (966, 455, 322), (1120, 528))}
LAGER = ['bakfena', 'fena-1', 'body', 'fena-2', 'huvud']
OGA, MUN, KIND = (.33, .43, .050), (.235, .70, .15), (.40, .66, .085)   # andel av huvudets ruta (radie och bredd av bredden)


def bitar():
    J = np.asarray(Image.open(M / 'dockark.jpeg').convert('RGB')).astype(int); H, W = J.shape[:2]
    lapp = ndimage.binary_erosion(J[..., 0] - J[..., 2] < 45, iterations=5)      # inte orange = klistermärke
    lab, n = ndimage.label(ndimage.binary_opening(lapp & (J.min(2) < 222), iterations=2))
    stl = ndimage.sum(lab > 0, lab, range(1, n + 1)); ids = [i + 1 for i in np.argsort(-stl)[:5]]
    cm = ndimage.center_of_mass(lab > 0, lab, ids); ut = {}
    for k, ((fx, fy), (x0, y0, b), _) in DEL.items():
        i = ids[min(range(5), key=lambda q: (cm[q][1] / W - fx) ** 2 + (cm[q][0] / H - fy) ** 2)]
        r = ndimage.find_objects(lab)[i - 1]; m = ndimage.binary_fill_holes(ndimage.binary_closing(np.pad(lab[r] == i, 8), iterations=6))[8:-8, 8:-8]
        m = ndimage.gaussian_filter(m.astype(float), 5) > .5                       # mjuk kontur utan hack
        if k == 'bakfena':                                                           # skaftet kortas och rundas, så att det göms bakom kroppen
            yy, xx = np.mgrid[:m.shape[0], :m.shape[1]]; w = m.shape[1]; cy = np.nonzero(m[:, int(.42 * w)])[0].mean()
            m &= (xx > .52 * w) | (((xx - .52 * w) / (.16 * w)) ** 2 + ((yy - cy + .02 * w) / (.09 * w)) ** 2 < 1)
        im = Image.fromarray(np.dstack([J[r], m * 255]).astype(np.uint8)); s = F * b / im.width
        im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS); d = Image.new('RGBA', (1024, 1024))
        d.paste(im, tuple(round(v) for v in P(x0, y0))); a = np.asarray(d).copy(); a[a[..., 3] == 0, :3] = 255
        ut[k] = a
    return ut


def kant(a, utan=None):
    rgb, al = tunn_kant.ny_alfa(a, KANT); lb, n = ndimage.label(al > .08)
    if n > 1: al = al * (lb == np.bincount(lb[lb > 0]).argmax())
    if utan is not None:
        inne = ndimage.gaussian_filter(ndimage.binary_erosion(tunn_kant.fyllning(a), iterations=3).astype(float), 1)
        v = np.clip(2 * ndimage.gaussian_filter(utan.astype(float), 2), 0, 1); al = al * (1 - v) + np.minimum(al, inne) * v
    return np.dstack([rgb, (al * 255).astype(np.uint8)])


def bygg():
    (M / 'cut').mkdir(exist_ok=True); B = bitar(); delar = {}
    for k, a in B.items():
        bakom = tunn_kant.fyllning(B['bakfena']) if k == 'body' else None        # bara kritlinjen mot bakfenorna, som i förlagan
        Image.fromarray(kant(a, bakom)).save(M / 'cut' / f'sal-{k}.png', optimize=True)
        if DEL[k][2]: delar[k] = {'fil': f'cut/sal-{k}.png', 'vridpunkt': [round(v) for v in P(*DEL[k][2])]}
    ys, xs = np.nonzero(B['huvud'][..., 3] > 128); x0, y0, w, h = xs.min(), ys.min(), np.ptp(xs), np.ptp(ys)
    q = lambda t: [round(x0 + t[0] * w), round(y0 + t[1] * h), round(t[2] * w)]
    R = {'storlek': 1024, 'skugga': SKUGGA, 'kropp': 'cut/sal-body.png', 'lager': LAGER, 'delar': delar, 'mark': 960,
         'oga': [q(OGA)], 'oga_hojd': 1.2, 'mun': q(MUN), 'mun_stil': {'farg': '#454D52', 'tjock': 5, 'djup': 9, 'lyft': 7},
         'kinder': [q(KIND)], 'kind_farg': '#E9A0A4'}
    json.dump(R, open(M / 'sal-rigg.json', 'w'), indent=1)


class Sal:
    """rita(läge) -> 1024 RGBA. Läget: huvud (grader, + = nosen ner), ned/fram (huvudets flytt i px), fena-1, fena-2, bakfena (grader, moturs),
    luta (hela sälen), sjunk (px ner, så att magen når isen när fenan viks undan), platt (0-1, kroppen sjunker ihop), andas, bl (1 öppet, 0 blundar), blick (px), gl (ler mer)."""
    def __init__(s):
        s.R = json.load(open(M / 'sal-rigg.json')); s.vp = {k: v['vridpunkt'] for k, v in s.R['delar'].items()}
        s.B = {k: Image.open(M / 'cut' / f'sal-{k}.png').convert('RGBA') for k in LAGER}

    def rita(s, st):
        g = lambda k, d=0: st.get(k, d); ut = Image.new('RGBA', (1024, 1024))
        for k in LAGER:
            im = s.B[k]
            if k == 'huvud':
                im = im.copy(); s.ansikte(im, st)
                im = im.rotate(g('huvud'), center=s.vp[k], resample=Image.BICUBIC, translate=(-g('fram'), g('ned')))
            elif k != 'body' and g(k): im = im.rotate(g(k), center=s.vp[k], resample=Image.BICUBIC)
            if k != LAGER[0]:
                o, dx, dy, sty = SKUGGA; a = im.getchannel('A').filter(ImageFilter.GaussianBlur(o)).transform(im.size, Image.AFFINE, (1, 0, -dx, 0, 1, -dy))
                a = ImageChops.multiply(a, ut.getchannel('A')).point(lambda v: v * sty); sh = Image.new('RGBA', im.size, (30, 40, 55, 0)); sh.putalpha(a); ut.alpha_composite(sh)
            ut.alpha_composite(im)
        sy = 1 + g('andas') - .06 * g('platt')
        if sy != 1: ut = ut.transform(ut.size, Image.AFFINE, (1, 0, 0, 0, 1 / sy, 960 - 960 / sy), resample=Image.BICUBIC)
        return ut.rotate(g('luta'), center=(512, 930), resample=Image.BICUBIC, translate=(0, g('sjunk'))) if g('luta') or g('sjunk') else ut

    def ansikte(s, im, st):
        Z = 3; lag = Image.new('RGBA', (1024 * Z,) * 2); d = ImageDraw.Draw(lag); R = s.R; h = lambda c: tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))
        for x, y, r in R['kinder']:
            k = Image.new('RGBA', (1024, 1024), (*h(R['kind_farg']), 0)); ImageDraw.Draw(k).ellipse([x - r, y - .75 * r, x + r, y + .75 * r], fill=(*h(R['kind_farg']), 150))
            im.alpha_composite(k.filter(ImageFilter.GaussianBlur(r * .3)))
        def linje(p, f, w):
            d.line([(a * Z, b * Z) for a, b in p], fill=f, width=w * Z, joint='curve')
            for a, b in (p[0], p[-1]): d.ellipse([(a - w / 2) * Z, (b - w / 2) * Z, (a + w / 2) * Z, (b + w / 2) * Z], fill=f)
        bl = st.get('bl', 1); m = (43, 37, 35, 255); u = np.linspace(-1, 1, 24)
        for x, y, r in R['oga']:
            x += st.get('blick', 0); ry = r * R['oga_hojd'] * bl
            if bl < .2: linje([(x + v * r * 1.15, y + r * .45 * (1 - v * v)) for v in u], m, 5)      # blundar: mjuk båge
            else:
                d.ellipse([(x - r) * Z, (y - ry) * Z, (x + r) * Z, (y + ry) * Z], fill=m)
                if bl > .5: d.ellipse([(x - r * .62) * Z, (y - r * .8) * Z, (x + r * .06) * Z, (y - r * .12) * Z], fill=(255, 255, 255, 225))
        x, y, w = R['mun']; ms = R['mun_stil']; le = ms['djup'] + 6 * st.get('gl', 0)
        linje([(x + v * w / 2, y + le * (1 - v * v) - ms['lyft'] * v) for v in u], (*h(ms['farg']), 255), ms['tjock'])
        im.alpha_composite(lag.resize((1024, 1024), Image.LANCZOS))


ISBLA = (190, 219, 232, 255)
LAGEN = [{}, {'luta': -2, 'sjunk': 34, 'fena-1': -14, 'fena-2': 22, 'bakfena': 10, 'huvud': -5, 'gl': 1}, {'huvud': 9, 'ned': 10, 'gl': 1},
         {'huvud': 6, 'ned': 168, 'fram': -6, 'platt': 1, 'sjunk': 14, 'bl': 0, 'fena-2': 10}]
T, FPS = 14, 25
mjuk = lambda u: (lambda v: v * v * (3 - 2 * v))(min(1, max(0, u)))
fonster = lambda t, a, b, r: mjuk((t - a) / r) * (1 - mjuk((t - b + r) / r))


def lage(t):
    """0-3 vila (andas, blinkar, tittar), 3 poppar, 4-7 glider på magen åt vänster, 7,6-9 nickar, 9,5- lägger sig och blundar."""
    glid, nick, sov = fonster(t, 3.9, 7.3, .7), np.sin(np.pi * min(1, max(0, (t - 7.8) / 1.1))) ** 2, mjuk((t - 9.5) / 1.6)
    titt = fonster(t, .4, 2.6, .6); vagg = np.sin(t * 2 * np.pi / 2.8); blink = max(fonster(t, a, a + .22, .09) for a in (1.5, 7.45, 9.2))
    st = {'andas': .012 * vagg * (1 - glid), 'huvud': -4 * titt - 5 * glid + 12 * nick + 6 * sov, 'ned': 10 * nick + 168 * sov, 'fram': -6 * sov, 'platt': sov,
          'fena-1': -14 * glid, 'fena-2': 22 * glid + 10 * sov, 'bakfena': 5 * np.sin(t * 2 * np.pi / 2.4) * (1 - glid) * (1 - .6 * sov) + 10 * glid, 'luta': -2 * glid, 'sjunk': 34 * glid + 14 * sov,
          'blick': -5 * titt, 'gl': max(fonster(t, 3, 7.4, .3), nick), 'bl': (1 - blink) * (1 - mjuk((t - 10.7) / .5))}
    return st, 1 + .08 * np.sin(np.pi * min(1, max(0, (t - 3) / .45))), 440 * (1 - mjuk((t - 4) / 3))       # läge, storlek, plats i x


def ruta(i):
    t = i / FPS; st, sk, x = lage(t); W, H, N = 1280, 720, 760
    f = Image.new('RGBA', (W, H), ISBLA); d = ImageDraw.Draw(f); d.rectangle([0, 430, W, H], fill=(238, 247, 250, 255))
    for a, b, c in ((90, 520, 120), (700, 480, 90), (1010, 600, 150), (380, 680, 110)): d.line([a, b, a + c, b - 6], fill=(205, 228, 237, 255), width=5)
    g = Image.new('RGBA', (W, H)); ImageDraw.Draw(g).ellipse([x + 150, 630, x + 700, 690], fill=(110, 150, 175, 90)); f.alpha_composite(g.filter(ImageFilter.GaussianBlur(9)))
    n = round(N * sk); im = SAL.rita(st).resize((n, n), Image.LANCZOS); y = 690 - round(n * 960 / 1024)
    lag = Image.new('RGBA', (W, H)); lag.paste(im, (round(x + 40 - (n - N) / 2), y)); f.alpha_composite(lag)
    return f.convert('RGB').tobytes()


def film():
    import subprocess; from multiprocessing import get_context
    ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1280x720', '-r', str(FPS), '-i', '-', '-c:v', 'libx264',
                           '-pix_fmt', 'yuv420p', '-crf', '18', str(M / 'riggtest.mp4')], stdin=subprocess.PIPE)
    with get_context('fork').Pool(4) as p:
        for b in p.imap(ruta, range(T * FPS), 4): ff.stdin.write(b)
    ff.stdin.close(); assert ff.wait() == 0


if __name__ == '__main__' and '--film' in sys.argv:
    SAL = Sal(); film()
elif __name__ == '__main__':
    bygg(); s = Sal(); prov = Image.new('RGB', (2048, 1360), ISBLA[:3])
    for i, st in enumerate(LAGEN):
        b = Image.new('RGBA', (1024, 1024), ISBLA); b.alpha_composite(s.rita(st)); prov.paste(b.crop((0, 344, 1024, 1024)).convert('RGB'), (i % 2 * 1024, i // 2 * 680))
    prov.save(M / 'prov.jpg', quality=90)
    f = Image.open(M / 'sal-forlaga.jpg').convert('RGB').resize((1376, 768)); b = Image.new('RGBA', (1024, 1024), (255, 194, 125, 255)); b.alpha_composite(s.rita({}))
    j = Image.new('RGB', (2752, 768), (255, 194, 125)); j.paste(f, (0, 0)); j.paste(b.resize((1280, 1280), Image.LANCZOS).crop((0, 512, 1280, 1280)).convert('RGB'), (1424, 0)); j.save(M / 'jamforelse.jpg', quality=88)
    print((M / 'sal-rigg.json').read_text())
