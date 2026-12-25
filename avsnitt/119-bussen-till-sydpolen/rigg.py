#!/usr/bin/env python3
"""Sydpolens dockor: verktyg/djur_lager.py med svagare vita kanter (Sanna 2026-12-25: "make white lines less noticleble").
  python3 avsnitt/119-bussen-till-sydpolen/rigg.py [djur …]     cut/, rigg.json, prov.jpg
Extra nycklar i lager-spec.json: "N" riggens ruta, "ring" grå ring runt ögat (späckhuggaren), "tackt" del utan inre kant alls."""
import sys, json
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage
ROT = Path(__file__).resolve().parents[2]; sys.path.insert(0, str(ROT / 'verktyg'))
import djur_lager as L
RK = ROT / 'assets/rekvisita'
DJUR = {'albatross': 'albatross', 'sjoelefant': 'sjoelefant', 'spackhuggare': 'spackhuggare', 'pingvin': 'pingvin-docka'}
YTTRE, INRE = 4, .22                                  # vit kant utåt i px (förr 7), styrkan där delarna ligger på varandra (förr 1)


def bitar(ark, platser):
    """Som djur_lager.bitar, men biten mäts mot bottnens färg: gräddvita magar får inga hål. Den målade vita kanten skalas bort."""
    J = np.asarray(Image.open(ark).convert('RGB')).astype(float); H, W = J.shape[:2]; bg = np.median(np.r_[J[:12].reshape(-1, 3), J[-12:].reshape(-1, 3)], 0)
    m = ndimage.binary_fill_holes(ndimage.binary_opening((np.abs(J - bg).max(2) > 34) | (J.min(2) > 238), iterations=3)); lab, n = ndimage.label(m); ut = {}
    obj = ndimage.find_objects(lab); cm = {i + 1: ((s[1].start + s[1].stop) / 2 / W, (s[0].start + s[0].stop) / 2 / H) for i, s in enumerate(obj) if (lab[s] == i + 1).sum() > 8000}
    for k, (fx, fy) in platser.items():
        i = min(cm, key=lambda i: (cm[i][0] - fx) ** 2 + (cm[i][1] - fy) ** 2); s = obj[i - 1]; d = np.pad(lab[s] == i, 2); a = np.pad(J[s], ((2, 2), (2, 2), (0, 0)), mode='edge')
        # kanten: vitt som hänger ihop med bitens ytterkant och ligger högst 40 px in
        djup = ndimage.distance_transform_edt(d); vit = d & (a.min(2) > 226) & (np.ptp(a, axis=2) < 26) & (djup < 40)
        l2, _ = ndimage.label(vit | (djup < 8)); ram = l2[0, 0]; inne = d & (l2 != ram)
        inne = ndimage.binary_opening(ndimage.binary_fill_holes(inne), iterations=3); l3, c = ndimage.label(inne)
        inne = ndimage.binary_erosion(l3 == 1 + np.argmax(ndimage.sum(inne, l3, range(1, c + 1))), iterations=1)
        ys, xs = np.nonzero(inne); r = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
        _, (iy, ix) = ndimage.distance_transform_edt(~inne, return_indices=True); a = a[iy, ix]
        al = np.clip(ndimage.gaussian_filter(inne.astype(float), 1.2) * 2 - .5, 0, 1)
        ut[k] = Image.fromarray(np.dstack([a, al * 255])[r].clip(0, 255).astype(np.uint8))
    return ut


def bygg(m, namn):
    S = json.load(open(m / 'lager-spec.json')); L.N = N = S.get('N', 1024); (m / 'cut').mkdir(exist_ok=True); b = bitar(m / S['ark'], S['bitar'])
    for k, f in S.get('egna', {}).items(): b[k] = bitar(m / f, {k: [.5, .5]})[k]
    A = {k: L.lagg(b[d.get('bit', k)], d) for k, d in S['delar'].items()}; dolda = S.get('dolda', []); under = np.zeros((N, N))
    for k in S['lager']:
        a = A[k].astype(float); al = a[..., 3] / 255; yttre = np.clip(YTTRE + .5 - ndimage.distance_transform_edt(al < .5), 0, 1)
        pa = np.clip(ndimage.gaussian_filter(ndimage.binary_dilation(under > .5, iterations=2).astype(float), 1.5), 0, 1)
        kant = np.maximum(al, yttre * (1 - pa * (1 - (0 if k in S.get('tackt', []) else INRE)))); kant[al > .99] = 1
        rgb = (a[..., :3] * al[..., None] + 255 * np.clip(kant - al, 0, 1)[..., None]) / np.maximum(kant, 1e-3)[..., None]
        if k in S.get('tona_hals', {}):                  # halsens nederkant tonas in i kroppen: [x, y] i rutan där halsen börjar, riktning i grader nedåt, bredd i px
            x, y, v, br = S['tona_hals'][k]; yy, xx = np.mgrid[:N, :N]; ned = (xx - x) * np.cos(np.radians(v)) + (yy - y) * np.sin(np.radians(v))
            t = np.clip((ndimage.distance_transform_edt(al > .5) - 16) / br, 0, 1); hals = np.clip(ned / 25, 0, 1); kant *= 1 - hals * (1 - t * t * (3 - 2 * t))
        Image.fromarray(np.dstack([rgb, kant * 255]).clip(0, 255).astype(np.uint8)).save(m / 'cut' / f'{namn}-{k}.png', optimize=True)
        if al[[0, -1]].any() or al[:, [0, -1]].any(): print('OBS: utanför rutan:', namn, k)
        if k not in dolda: under = np.maximum(under, al)
    f = S['ansikte']; ys, xs = np.nonzero(A[f['pa']][..., 3] > 128); x0, y0, w, h = xs.min(), ys.min(), np.ptp(xs), np.ptp(ys)
    q = lambda t: [round(x0 + t[0] * w), round(y0 + t[1] * h), round(t[2] * w)]
    R = {'storlek': N, 'skugga': L.SKUGGA, 'lager': S['lager'], 'kopplad': S.get('kopplad', {}), 'ansikte_pa': f['pa'],
         'delar': {k: {'fil': f'cut/{namn}-{k}.png', 'vridpunkt': d['plats']} for k, d in S['delar'].items()},
         'oga': [q(f['oga'])], 'oga_hojd': 1.2, 'kinder': [q(f['kind'])] if 'kind' in f else [], 'kind_farg': f.get('kind_farg', '#EE8C95'), 'dolda': dolda}
    if 'mun' in f: R |= {'mun': q(f['mun']), 'mun_stil': {'farg': f.get('mun_farg', '#4A3328'), 'tjock': 5, 'djup': 10, 'lyft': f.get('mun_lyft', 7)}}
    for e in ('ring', 'nos', 'gap'): 
        if e in S: R[e] = S[e]
    json.dump(R, open(m / f'{namn}-rigg.json', 'w'), indent=1); return S


class Docka(L.Docka):
    def rita(s, st, gren=None):
        """st['langd'] = {del: k}: delen kortas till k av sin längd från vridpunkten (vingarna som fälls ut)"""
        L.N = s.R['storlek']; spar = dict(s.B)
        for k, v in st.get('langd', {}).items():
            px = s.R['delar'][k]['vridpunkt'][0]; s.B[k] = s.B[k].transform(s.B[k].size, Image.AFFINE, (1 / v, 0, px * (1 - 1 / v), 0, 1, 0), resample=Image.BICUBIC)
        if st.get('nos'):                             # nosens nedre del svänger st['nos'] px i sidled: rutan [x0, y0, x1, y1], fast upptill och mot kinden
            k = s.R['ansikte_pa']; x0, y0, x1, y1 = s.R['nos']; a = np.asarray(s.B[k]).astype(float); r = np.s_[y0:y1 + 40, x0 - 30:x1]; yy, xx = np.mgrid[r]
            w = np.clip((yy - y0) / (y1 - y0), 0, 1) ** 1.5 * np.clip((x1 - xx) / 45, 0, 1); a[..., :3] *= a[..., 3:] / 255; c = a.copy()
            for q in range(4): c[..., q][r] = ndimage.map_coordinates(a[..., q], [yy, xx - st['nos'] * w], order=1)
            c[..., :3] /= np.maximum(c[..., 3:] / 255, 1e-3); s.B[k] = Image.fromarray(c.clip(0, 255).astype(np.uint8))
        ut = super().rita(st, gren); s.B = spar; return ut

    def ansikte(s, im, st):
        if 'ring' in s.R:                             # svart huvud: ringen gör ögat synligt, och blundar den blir linjen ljus
            x, y, r = s.R['oga'][0]; x += st.get('blick', 0); Z = 3; n = L.N; lag = Image.new('RGBA', (n * Z,) * 2); d = ImageDraw.Draw(lag); f = s.R['ring']
            if st.get('bl', 1) < .2:
                u = np.linspace(-1, 1, 24); d.line([((x + v * r * 1.2) * Z, (y + r * .5 * (1 - v * v)) * Z) for v in u], fill=f, width=5 * Z, joint='curve'); im.alpha_composite(lag.resize((n, n), Image.LANCZOS)); return
            ry = r * 1.2 * st.get('bl', 1) + 4; d.ellipse([(x - r - 4) * Z, (y - ry) * Z, (x + r + 4) * Z, (y + ry) * Z], fill=f); im.alpha_composite(lag.resize((n, n), Image.LANCZOS))
        super().ansikte(im, st); g = st.get('gap', 0)
        if g > .05:                                   # litet runt O där leendet är, hudfärgen täcker leendet först
            x, y, r = s.R['gap']['plats']; n = L.N; Z = 3; hud = Image.new('RGBA', (n, n)); h = s.R['gap']['hud']
            ImageDraw.Draw(hud).ellipse([x - r * 1.9, y - r * 1.3, x + r * 2.9, y + r * 1.1], fill=h); a = np.asarray(hud).copy(); a[..., :3] = [int(h[i:i + 2], 16) for i in (1, 3, 5)]
            a[..., 3] = (ndimage.gaussian_filter(a[..., 3].astype(float), 4) * min(1, g * 4)).astype(np.uint8); im.alpha_composite(Image.fromarray(a))
            lag = Image.new('RGBA', (n * Z,) * 2); ImageDraw.Draw(lag).ellipse([(x - r * .8 * (.5 + .5 * g)) * Z, (y - r * g) * Z, (x + r * .8 * (.5 + .5 * g)) * Z, (y + r * g) * Z], fill='#6B3F3A', outline='#4A302A', width=4 * Z)
            im.alpha_composite(lag.resize((n, n), Image.LANCZOS))


def docka(namn): return Docka(RK / DJUR[namn], namn)


if __name__ == '__main__':
    for namn in sys.argv[1:] or DJUR:
        m = RK / DJUR[namn]; S = bygg(m, namn); D = docka(namn); N = S.get('N', 1024); P = S['poser']; ut = Image.new('RGB', (900 * len(P), 900), (176, 212, 232))
        for i, st in enumerate(P): v = D.rita(st).resize((900, 900), Image.LANCZOS); ut.paste(v, (900 * i, 0), v)
        ut.save(m / 'prov.jpg', quality=90)
