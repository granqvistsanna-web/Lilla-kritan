#!/usr/bin/env python3
"""Djurdocka av lösa bitar i valfri ställning (hänger, sitter, hoppar), för djur som inte passar djur_rund.py
(som kräver fyra ben att stå på). Gjord för djungeln i avsnitt 107: apan, sengångaren, papegojan, grodan.

  python3 verktyg/djur_lager.py <mapp> <namn>      cut/, <namn>-rigg.json, prov.jpg, jamforelse.jpg

<mapp>/lager-spec.json:
  "ark": "dockark.jpeg",                klistermärken med vit kant på ljusblå botten
  "bitar": {"body": [fx, fy], ...},     bitens ungefärliga mitt på arket (andel)
  "egna": {"huvud": "huvud-fram.jpeg"}  bitar som ligger ensamma på en egen bild
  "lager": ["svans", ..., "huvud"],     bakifrån och fram
  "delar": {"body": {"bit": "body", "hojd": px, "fast": [fx, fy], "plats": [x, y], "vrid": grader moturs, "spegla": false, "mork": 1, "smal": 1}}
        fast = vridpunkten i bitens ruta, plats = var den hamnar i riggens 1024; "bit" utelämnas om den heter som delen
  "kopplad": {"nabb-under": "huvud"},   följer en annan dels vridning
  "sjalvkant": {"huvud": ["ora"]}       delar vars vita kant tas bort där de ligger på andra delar (bara kritlinjen)
  "ren_kant": ["huvud"]                 delar med fina spetsar: teckningen lämnas helt orörd och kanten läggs utanför
  "tona": {"ben": [0.1, 0.4]}           delens överkant tonas in i kroppen (andel av höjden: osynlig till, hel från), för sömlösa ben
  "iris": {"farg": "#F5BE46", "r": 1.7} färgad ring runt ögat (ugglan), r i ögats radie. Ögat förblir runt och ett ögonlock ("lock": färg) går ner över det
  "bakom_gren": ["svans"]               delar som hänger bakom grenen eller lianen (först i "lager")
  "ansikte": {"pa": "huvud", "oga": [fx, fy, r], "kind": [fx, fy, r], "mun": [fx, fy, bredd], "mun_lyft": 0}   (oga och kind får vara listor av flera) andel av delens ruta, r och bredd av bredden
  "poser": [{}, {"huvud": 8, "bl": 0}]  proven i prov.jpg: grader per del, bl 0 = blundar, "dolj": [delar], "visa": [delar], "flytta": {del: [dx, dy]}
  "prov_lian": x / "prov_gren": y       ritar en lian eller gren bakom djuret i provbilderna (scenen har sin egen)
"""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).parent))
import tunn_kant

N, KANT, SKUGGA, BOTTEN = 1024, 7, [7, 3, 6, 0.35], (196, 226, 205, 255)


def bitar(ark, platser):
    """Bottnen = allt som inte är vitt och hänger ihop med arkets kant. Den vita kanten stänger in varje bit."""
    J = np.asarray(Image.open(ark).convert('RGB')).astype(int); H, W = J.shape[:2]
    lab, _ = ndimage.label(J.min(2) < 232); ram = np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])
    inne = ndimage.binary_opening((lab > 0) & ~np.isin(lab, ram), iterations=2)
    inne = ndimage.binary_fill_holes(ndimage.binary_closing(inne, iterations=4)); lab, n = ndimage.label(inne)
    stl = ndimage.sum(inne, lab, range(1, n + 1)); ids = [i + 1 for i in np.argsort(-stl)[:len(platser)]]
    assert len(ids) == len(platser), f'{len(ids)} bitar på arket, {len(platser)} i specen'
    cm = ndimage.center_of_mass(inne, lab, ids); ut, tagna = {}, set()
    for k, (fx, fy) in platser.items():
        q = min(range(len(ids)), key=lambda q: (cm[q][1] / W - fx) ** 2 + (cm[q][0] / H - fy) ** 2)
        assert q not in tagna, f'{k}: samma bit som en annan del'
        tagna.add(q); r = ndimage.find_objects(lab)[ids[q] - 1]
        ut[k] = Image.fromarray(np.dstack([J[r], (lab[r] == ids[q]) * 255]).astype(np.uint8))
    return ut


def lagg(im, d):
    if d.get('spegla'): im = im.transpose(Image.FLIP_LEFT_RIGHT)
    s = d['hojd'] / im.height; im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
    if 'smal' in d: im = im.resize((round(im.width * d['smal']), im.height), Image.LANCZOS)
    x, y = d['plats']; ut = Image.new('RGBA', (N, N)); ut.paste(im, (round(x - d['fast'][0] * im.width), round(y - d['fast'][1] * im.height)))
    if d.get('vrid'): ut = ut.rotate(d['vrid'], center=(x, y), resample=Image.BICUBIC)
    a = np.asarray(ut).copy(); a[..., :3] = np.clip(a[..., :3] * np.array(d.get('mork', 1)), 0, 255).astype(np.uint8); a[a[..., 3] == 0, :3] = 255
    return a


def kant_ren(a, utan):
    """Vit kant utan att röra teckningen, för delar med fina spetsar (apans tofs) som tunn_kant.ny_alfa förstör."""
    Z = 3; f = np.asarray(Image.fromarray(a[..., 3]).resize((a.shape[1] * Z, a.shape[0] * Z), Image.BICUBIC)) > 127
    al = np.asarray(Image.fromarray(((ndimage.distance_transform_edt(~f) <= KANT * Z) * 255).astype(np.uint8)).resize((a.shape[1], a.shape[0]), Image.BOX)) / 255
    if utan is not None: v = np.clip(2 * ndimage.gaussian_filter(utan.astype(float), 2), 0, 1); al = al * (1 - v) + np.minimum(al, a[..., 3] / 255) * v
    v = a[..., 3:] / 255; return np.dstack([a[..., :3] * v + 255 * (1 - v), al * 255]).astype(np.uint8)


def kant(a, utan=None, gor=None):
    """Bara rutan runt delen räknas (mycket snabbare än hela 1024)."""
    ys, xs = np.nonzero(a[..., 3]); r = np.s_[max(0, ys.min() - 32):ys.max() + 33, max(0, xs.min() - 32):xs.max() + 33]
    ut = np.zeros_like(a); ut[..., :3] = 255; ut[r] = (gor or kant_)(a[r].copy(), None if utan is None else utan[r]); return ut


def kant_(a, utan):
    rgb, al = tunn_kant.ny_alfa(a, KANT); lb, n = ndimage.label(al > .08)
    if n > 1: al = al * (lb == np.bincount(lb[lb > 0]).argmax())
    if utan is not None:
        inne = ndimage.gaussian_filter(ndimage.binary_erosion(tunn_kant.fyllning(a), iterations=1).astype(float), 1)
        v = np.clip(2 * ndimage.gaussian_filter(utan.astype(float), 2), 0, 1); al = al * (1 - v) + np.minimum(al, inne) * v
    return np.dstack([rgb, (al * 255).astype(np.uint8)])


def bygg(m, namn):
    S = json.load(open(m / 'lager-spec.json')); (m / 'cut').mkdir(exist_ok=True); b = bitar(m / S['ark'], S['bitar'])
    for k, f in S.get('egna', {}).items(): b[k] = bitar(m / f, {k: [.5, .5]})[k]
    A = {k: lagg(b[d.get('bit', k)], d) for k, d in S['delar'].items()}
    for k, a in A.items():
        pa = S.get('sjalvkant', {}).get(k, []); utan = np.any([tunn_kant.fyllning(A[q]) for q in ([pa] if isinstance(pa, str) else pa)], axis=0) if pa else None
        ut = kant(a, utan, kant_ren if k in S.get('ren_kant', []) else None)
        if k in S.get('tona', {}):
            ys = np.nonzero(a[..., 3])[0]; y0, h = ys.min(), np.ptp(ys); u, v = S['tona'][k]
            t = np.clip((np.arange(N) - y0 - u * h) / ((v - u) * h), 0, 1); ut[..., 3] = (ut[..., 3] * (t * t * (3 - 2 * t))[:, None]).astype(np.uint8)
        Image.fromarray(ut).save(m / 'cut' / f'{namn}-{k}.png', optimize=True)
        al = a[[0, -1]][..., 3].any() or a[:, [0, -1]][..., 3].any()
        if al: print('OBS: går utanför riggens ruta:', k)
    f = S['ansikte']; ys, xs = np.nonzero(A[f['pa']][..., 3] > 128); x0, y0, w, h = xs.min(), ys.min(), np.ptp(xs), np.ptp(ys)
    q = lambda t: [round(x0 + t[0] * w), round(y0 + t[1] * h), round(t[2] * w)]
    fl = lambda v: [q(t) for t in (v if isinstance(v[0], list) else [v])]
    R = {'storlek': N, 'skugga': SKUGGA, 'lager': S['lager'], 'kopplad': S.get('kopplad', {}), 'ansikte_pa': f['pa'],
         'delar': {k: {'fil': f'cut/{namn}-{k}.png', 'vridpunkt': d['plats']} for k, d in S['delar'].items()},
         'oga': fl(f['oga']), 'oga_hojd': 1.2, 'kinder': fl(f['kind']) if 'kind' in f else [], 'kind_farg': f.get('kind_farg', '#EE8C95'),
         'dolda': S.get('dolda', []), 'bakom_gren': S.get('bakom_gren', [])}
    if 'mun' in f: R |= {'mun': q(f['mun']), 'mun_stil': {'farg': f.get('mun_farg', '#4A3328'), 'tjock': 5, 'djup': 10, 'lyft': f.get('mun_lyft', 7)}}
    if 'iris' in S: R['iris'] = S['iris']
    json.dump(R, open(m / f'{namn}-rigg.json', 'w'), indent=1)
    return S


class Docka:
    def __init__(s, m, namn):
        s.R = json.load(open(m / f'{namn}-rigg.json')); s.B = {k: Image.open(m / d['fil']).convert('RGBA') for k, d in s.R['delar'].items()}

    def rita(s, st, gren=None):
        """gren: bild i riggens ruta som läggs mellan delarna i bakom_gren och resten"""
        ut = Image.new('RGBA', (N, N)); bak = s.R.get('bakom_gren', []); D = s.R['delar']; dolda = (set(s.R['dolda']) | set(st.get('dolj', []))) - set(st.get('visa', []))
        for k in s.R['lager']:
            if gren is not None and k not in bak: ut.alpha_composite(gren); gren = None
            if k in dolda: continue
            im = s.B[k]
            if k == s.R['ansikte_pa']: im = im.copy(); s.ansikte(im, st)
            if st.get(k): im = im.rotate(st[k], center=D[k]['vridpunkt'], resample=Image.BICUBIC)
            f = s.R['kopplad'].get(k)
            if f and st.get(f): im = im.rotate(st[f], center=D[f]['vridpunkt'], resample=Image.BICUBIC)
            if k in st.get('flytta', {}): fx, fy = st['flytta'][k]; im = im.transform(im.size, Image.AFFINE, (1, 0, -fx, 0, 1, -fy), resample=Image.BICUBIC)
            o, dx, dy, sty = SKUGGA; a = im.getchannel('A').filter(ImageFilter.GaussianBlur(o)).transform(im.size, Image.AFFINE, (1, 0, -dx, 0, 1, -dy))
            a = ImageChops.multiply(a, ut.getchannel('A')).point(lambda v: v * sty); sh = Image.new('RGBA', im.size, (45, 32, 25, 0)); sh.putalpha(a)
            ut.alpha_composite(sh); ut.alpha_composite(im)
        return ut

    def ansikte(s, im, st):
        Z = 3; lag = Image.new('RGBA', (N * Z,) * 2); d = ImageDraw.Draw(lag); R = s.R; h = lambda c: tuple(int(c[i:i + 2], 16) for i in (1, 3, 5))
        for x, y, r in R['kinder']:
            k = Image.new('RGBA', (N, N), (*h(R['kind_farg']), 0)); ImageDraw.Draw(k).ellipse([x - r, y - .75 * r, x + r, y + .75 * r], fill=(*h(R['kind_farg']), 150))
            im.alpha_composite(k.filter(ImageFilter.GaussianBlur(r * .3)))
        def linje(p, f, w):
            d.line([(a * Z, b * Z) for a, b in p], fill=f, width=w * Z, joint='curve')
            for a, b in (p[0], p[-1]): d.ellipse([(a - w / 2) * Z, (b - w / 2) * Z, (a + w / 2) * Z, (b + w / 2) * Z], fill=f)
        bl = st.get('bl', 1); m = (43, 37, 35, 255); u = np.linspace(-1, 1, 24)
        for x, y, r in R['oga']:
            x += st.get('blick', 0); ry = r * R['oga_hojd'] * bl
            if 'iris' in R:
                q = r * R['iris']['r']; E = lambda a, b_, rx, ry_: [(a - rx) * Z, (b_ - ry_) * Z, (a + rx) * Z, (b_ + ry_) * Z]
                d.ellipse(E(x, y, q, q), fill=(*h(R['iris']['farg']), 255)); d.ellipse(E(x, y, r, r * R['oga_hojd']), fill=m); d.ellipse(E(x - r * .28, y - r * .46, r * .34, r * .34), fill=(255, 255, 255, 225))
                kl = 2 * q * (1 - bl) - q        # lockets kant, -q öppet, q stängt
                if bl < 1:
                    p = [(x + v * np.sqrt(max(0, q * q - kl * kl)), y + kl + .12 * q * (1 - v * v) * (1 - abs(kl) / q)) for v in u]
                    v0 = np.arctan2(-kl, np.sqrt(max(0, q * q - kl * kl))); ov = [(x + q * np.cos(a), y - q * np.sin(a)) for a in np.linspace(v0, np.pi - v0, 40)]
                    d.polygon([(a * Z, c * Z) for a, c in p + ov], fill=(*h(R['iris'].get('lock', '#DCC9A3')), 255))
                    if bl > .06: linje(p, (110, 82, 50, 255), 4)
                d.ellipse(E(x, y, q, q), outline=(150, 105, 40, 255), width=4 * Z)
                if bl <= .06: linje([(x + q * np.sin(a), y + q * np.cos(a)) for a in np.linspace(-1.15, 1.15, 24)], (90, 64, 40, 255), 7)
                continue
            if bl < .2: linje([(x + v * r * 1.15, y + r * .45 * (1 - v * v)) for v in u], m, 5)
            else:
                d.ellipse([(x - r) * Z, (y - ry) * Z, (x + r) * Z, (y + ry) * Z], fill=m)
                if bl > .5: d.ellipse([(x - r * .62) * Z, (y - r * .8) * Z, (x + r * .06) * Z, (y - r * .12) * Z], fill=(255, 255, 255, 225))
        if 'mun' in R:
            x, y, w = R['mun']; ms = R['mun_stil']; le = ms['djup'] + 6 * st.get('gl', 0)
            linje([(x + v * w / 2, y + le * (1 - v * v) - ms['lyft'] * v) for v in u], (*h(ms['farg']), 255), ms['tjock'])
        im.alpha_composite(lag.resize((N, N), Image.LANCZOS))


# ---- riggtest: <mapp>/riggtest.py ger bild(t) -> RGB 1280x720 och anropar spela(bild, sekunder)
mjuk = lambda u: (lambda v: v * v * (3 - 2 * v))(min(1, max(0, u)))
fonster = lambda t, a, b, r: mjuk((t - a) / r) * (1 - mjuk((t - b + r) / r))
puls = lambda t, a, l: np.sin(np.pi * min(1, max(0, (t - a) / l))) ** 2
blink = lambda t, *n: 1 - max(fonster(t, a, a + .22, .09) for a in n)
_bild = None


def _ruta(t): return _bild(t).tobytes()


def spela(bild, T, fps=25):
    """python3 riggtest.py ut.mp4   eller   --ark ark.jpg [t t t …] (12 stillbilder)"""
    import subprocess; from multiprocessing import get_context
    global _bild; _bild = bild
    with get_context('fork').Pool(4) as p:
        if sys.argv[1] == '--ark':
            tider = [float(t) for t in sys.argv[3:]] or [T * (i + .5) / 12 for i in range(12)]
            a = Image.new('RGB', (4 * 480, -(-len(tider) // 4) * 270))
            for i, b in enumerate(p.imap(_ruta, tider)): a.paste(Image.frombytes('RGB', (1280, 720), b).resize((480, 270), Image.LANCZOS), (i % 4 * 480, i // 4 * 270))
            a.save(sys.argv[2], quality=90); return
        ff = subprocess.Popen(['ffmpeg', '-y', '-v', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1280x720', '-r', str(fps), '-i', '-', '-c:v', 'libx264',
                               '-pix_fmt', 'yuv420p', '-crf', '18', '-movflags', '+faststart', sys.argv[1]], stdin=subprocess.PIPE)
        for b in p.imap(_ruta, [i / fps for i in range(round(T * fps))], 4): ff.stdin.write(b)
        ff.stdin.close(); assert ff.wait() == 0


if __name__ == '__main__':
    m, namn = Path(sys.argv[1]), sys.argv[2]; S = bygg(m, namn); s = Docka(m, namn); P = S['poser']
    def visa(st):
        ut = Image.new('RGBA', (N, N)); d = ImageDraw.Draw(ut); x, y = S.get('prov_lian'), S.get('prov_gren')
        if x: d.rectangle([x - 11, 0, x + 11, N], fill='#7FA653', outline='#55743A', width=4)
        if y: d.rounded_rectangle([20, y - 26, N - 20, y + 26], 24, fill='#8A6140', outline='#5E3F2A', width=5)
        return s.rita(st, ut)
    prov = Image.new('RGB', (N * len(P), N), BOTTEN[:3])
    for i, st in enumerate(P): v = visa(st); prov.paste(v, (i * N, 0), v)
    prov.resize((prov.width // 2, N // 2), Image.LANCZOS).save(m / 'prov.jpg', quality=90)
    f = Image.open(m / f'{namn}-forlaga.jpg').convert('RGB'); f = f.resize((round(f.width * N / f.height), N)); j = Image.new('RGB', (f.width + N, N), BOTTEN[:3])
    v = visa(P[0]); j.paste(f, (0, 0)); j.paste(v, (f.width, 0), v); j.resize((j.width // 2, N // 2), Image.LANCZOS).save(m / 'jamforelse.jpg', quality=90)
