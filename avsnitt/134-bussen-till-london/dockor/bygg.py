#!/usr/bin/env python3
"""Londons två dockor (134): python3 dockor/bygg.py [korp pelikan]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är Tokyos (129) och havets (120), som i 132.
Ingen vit kant inne i djuret (Sanna 27/12): delarna klipps utan vit kant (cut/<djur>-<del>.png), och varje dels vita siluett (cut/<djur>-kant-<del>.png) ritas längst bak bakom hela djuret.
Måtten i P() är lästa i förlagan i 830 px bredd, och i D_() i arket i 830 px bredd."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('T', H.parents[1] / '129-bussen-till-tokyo/dockor/bygg.py'); T = importlib.util.module_from_spec(sp); sp.loader.exec_module(T); T.H = T.B.H = H; d = T.d
T.ARK = {'korp': 'ark-v1.jpeg', 'pelikan': 'ark-v1.jpeg'}; q = 690 / 830
def hjalp(k, mitt):
    X = T.karta(k, (mitt[0] * q, mitt[1] * q)); P = lambda x, y: X(x * q, y * q)
    return P, lambda x, y, rx, ry, px, py, s=1., **e: d(x * q, y * q, (rx * q, ry * q), P(px, py), k * s, **e)
def korp():
    P, D_ = hjalp(1.72, (412, 240)); ben = lambda x, y, **e: D_(561, 325, 561, 325, x, y, .84, bit='ben', **e)
    D = {'ben-bort': ben(390, 345, mork=.84), 'ben': ben(439, 349), 'kropp': D_(515, 157, 515, 157, 402, 237), 'huvud': D_(231, 118, 247, 190, 318, 188), 'vinge': D_(200, 340, 125, 315, 385, 180, .935)}
    T.PUNKTER['korp'] = dict(fot=P(410, 442), nabb=P(130, 163), hoft=P(414, 347))
    return D, dict(lager=list(D), kant=4, sjalvkant={'ben-bort': ['kropp'], 'ben': ['kropp'], 'kropp': ['huvud', 'vinge'], 'huvud': ['kropp'], 'vinge': ['kropp']}, ansikte=dict(pa='huvud', oga=[.59, .36, .07], kind=[.70, .60, .07]), poser=[{}, {'huvud': -30, 'vinge': 4}, {'huvud': 13, 'vinge': -16, 'bl': 0}])
ARK = T.ark; k0 = 2400 / 830
def ark(namn):
    """pelikanens påse tas ur arket v2, där den har näbbens vinkel, och bara det orange: näbben hör till huvudet"""
    J = ARK(namn)
    if namn != 'pelikan': return J
    x = np.mgrid[:J.shape[0], :J.shape[1]]; J = J.copy(); J[(x[0] > 225 * k0) & (x[1] < 300 * k0) & ((x[1] < 205 * k0) | (x[0] > 312 * k0))] = J[4, 4]          # v1:s egen påse bort
    r = np.s_[round(286 * k0):round(430 * k0), round(384 * k0):round(636 * k0)]; v = J[r].astype(int); rosa = (v[..., 0] > 236) & (v[..., 0] - v[..., 2] > 12) & (v[..., 2] > 196); J[r] = np.where(rosa[..., None], (v - [3, 17, 17]).clip(0), v)          # vingen en aning rosare: den var så ljus att klippningen tog den för vit kant
    J = np.concatenate([J, np.tile(J[4:5, 4:5], (round(200 * k0), J.shape[1], 1))])          # påsen ur v2 på en egen remsa nederst, så att den inte rör halsen
    V = T.stor(H / 'pelikan/original/ark-v2.jpeg').astype(int); r = np.s_[round(200 * k0):round(392 * k0), round(34 * k0):round(290 * k0)]; c = V[r]; o = (c[..., 0] > 200) & (c[..., 1] > 135) & (c[..., 1] < 205) & (c[..., 2] < 150)
    o = nd.binary_opening(o, iterations=4); lab, n = nd.label(o); o = nd.binary_fill_holes(lab == 1 + np.argmax(nd.sum(o, lab, range(1, n + 1)))); o = nd.binary_dilation(o, iterations=7); vit = nd.binary_dilation(o, iterations=14)          # med den mörka linjen runt om, och en ny vit kant
    y0, x0 = r[0].start + PASE_NER, r[1].start; q_ = J[y0:y0 + o.shape[0], x0:x0 + o.shape[1]]; q_[vit] = 255; q_[o] = c[o]; Image.fromarray(J).save(H / namn / 'dockark.png'); return J
T.ark = T.B.ark = ark; PASE_NER = round(250 * k0)
def pelikan():
    P, D_ = hjalp(1.72, (415, 235)); ben = lambda x, y, **e: D_(743, 380, 741, 272, x, y, .72, bit='ben', **e)
    D = {'ben-bort': ben(484, 306, mork=.84), 'ben': ben(527, 324), 'kropp': D_(600, 130, 600, 130, 495, 263), 'pase': D_(160, 574, 170, 534, 251, 156, .92), 'huvud': D_(300, 250, 308, 245, 394, 250), 'vinge': D_(450, 350, 430, 330, 469, 232)}
    T.PUNKTER['pelikan'] = dict(fot=P(500, 440), nabb=P(133, 214), hoft=P(505, 318))
    return D, dict(lager=list(D), kant=4, sjalvkant={'ben-bort': ['kropp'], 'ben': ['kropp'], 'kropp': ['huvud', 'vinge', 'pase'], 'pase': ['huvud', 'kropp'], 'huvud': ['kropp', 'pase'], 'vinge': ['kropp']}, kopplad={'pase': 'huvud'}, ansikte=dict(pa='huvud', oga=[.65, .175, .038], kind=[.74, .275, .045]), poser=[{}, {'huvud': -30, 'vinge': 6}, {'huvud': 10, 'vinge': -8, 'bl': 0}])
def halsen():
    """halsens runda nederdel ligger på kroppen i samma färg: linjen inne i kroppen målas om i halsens egen färg (siluetten är alltid hel, också när halsen böjs), och bara långt inne i kroppen tonas kanten bort"""
    f = H / 'pelikan/cut/pelikan-huvud.png'; a = np.asarray(Image.open(f).convert('RGBA')).astype(float); b = np.asarray(Image.open(H / 'pelikan/cut/pelikan-kropp.png').convert('RGBA'))[..., 3] > 128
    m = a[..., 3] > 128; dj = nd.distance_transform_edt(m); kant = m & (dj < 3); nara = lambda e, r: nd.gaussian_filter(nd.binary_dilation(kant & nd.binary_erosion(b, iterations=e), iterations=r).astype(float), 5)
    v = (dj > 13).astype(float); w = nd.gaussian_filter(v, 9) + 1e-6; farg = np.stack([nd.gaussian_filter(a[..., i] * v, 9) / w for i in range(3)], -1)
    n = (nara(4, 14) * np.clip((15 - dj) / 5, 0, 1))[..., None]; a[..., :3] = a[..., :3] * (1 - n) + farg * n
    a[..., 3] *= 1 - nara(34, 16) * (1 - np.clip((dj - 2) / 18, 0, 1)); Image.fromarray(a.clip(0, 255).astype(np.uint8)).save(f, optimize=True)
def springor(N, delar):
    """vita rester och svarta prickar i springorna mellan fjädrarna får linjens färg bredvid"""
    for d in delar:
        f = H / N / f'cut/{N}-{d}.png'; a = np.asarray(Image.open(f).convert('RGBA')).copy(); v = a[..., :3].astype(int); inne = a[..., 3] > 40
        m = inne & (((v.min(2) > 186) & (v.max(2) - v.min(2) < 13)) | (v.max(2) < 60)); m = nd.binary_dilation(m, iterations=2) & inne; _, (y, x) = nd.distance_transform_edt(m | (a[..., 3] < 200), return_indices=True); a[m, :3] = a[y, x, :3][m]; print(d, int(m.sum()), 'px'); Image.fromarray(a).save(f, optimize=True)
def rita(N, poser, ut, O=260):
    """dockan i filmens poser (delens vridning och glid, och hela kroppens): poser = [{del: (grader, dx, dy), 'hel': grader}]"""
    R = json.loads((H / N / f'{N}-rigg.json').read_text()); pk = json.loads((H / N / 'punkter.json').read_text()); fot, hoft = pk['fot'], pk['hoft']; S = 1024 + 2 * O; W = Image.new('RGB', (S * len(poser), S), '#6f9f8a')
    f = lambda im, g, c, dx, dy: im.rotate(-g, center=(c[0] + O, c[1] + O), translate=(dx, dy), resample=Image.BICUBIC)
    for i, v in enumerate(poser):
        a = Image.new('RGBA', (S, S))
        for kant in (True, False):
            for k in R['lager']:
                im = Image.new('RGBA', a.size); im.paste(Image.open(H / N / f"cut/{N}-{'kant-' if kant else ''}{k}.png").convert('RGBA'), (O, O))
                if k == 'pase' and 'pase' in v: im = skala(im, R['delar'][k]['vridpunkt'], v['pase'], O)
                n = 'huvud' if k == 'pase' else k; g, dx, dy = v.get(n, (0, 0, 0)); im = f(im, g, R['delar'][n]['vridpunkt'], dx, dy); a.alpha_composite(im)
                if not kant and k == R['ansikte_pa']:
                    lag = Image.new('RGBA', a.size); G = ImageDraw.Draw(lag); (x, y, r) = R['oga'][0][:3]; x += O; y += O
                    if N == 'korp': G.ellipse([x - 1.32 * r, y - 1.42 * r, x + 1.32 * r, y + 1.42 * r], fill='#C3D0E2')
                    G.ellipse([x - r, y - 1.12 * r, x + r, y + 1.12 * r], fill='#2B2523'); G.ellipse([x - .67 * r, y - .72 * r, x - .03 * r, y - .08 * r], fill='white'); a.alpha_composite(f(lag, g, R['delar'][n]['vridpunkt'], dx, dy))
        a = f(a, v.get('hel', 0), hoft, 0, 0); W.paste(a, (i * S, 0), a); G = ImageDraw.Draw(W); G.line([i * S, O + fot[1], (i + 1) * S, O + fot[1]], fill='#46685a', width=3)
    W = W.resize((round(W.width * .5), round(W.height * .5)), Image.LANCZOS); W.save(ut, quality=92); print(ut.name, W.size)
def skala(im, c, v, O, nabb=-31):
    """påsen tänjs längs och ut från näbben (som lo_docka i stopp/src/london.rs)"""
    t = np.radians(nabb); R_ = np.array([[np.cos(t), -np.sin(t)], [np.sin(t), np.cos(t)]]); M = np.linalg.inv(R_ @ np.diag([1 + v[0], 1 + v[1]]) @ R_.T); c = np.array(c) + O; u = c - M @ c
    return im.transform(im.size, Image.AFFINE, (M[0, 0], M[0, 1], u[0], M[1, 0], M[1, 1], u[1]), Image.BICUBIC)
globals_ = {n: globals()[n] for n in ('korp', 'pelikan')}
if __name__ == '__main__':
    for n in sys.argv[1:] or globals_:
        setattr(T, n, globals()[n]); T.bygg(n); n == 'pelikan' and (halsen(), springor(n, ['vinge', 'kropp']))
        rita(n, [{}, {'huvud': (-30, 0, 0), 'vinge': (5, 0, 0)}, {'huvud': (12, 0, 0), 'vinge': (-10, 0, 0)}], H / n / 'prov.jpg', 0)          # filmens poser: kanten följer sin del, också påsens
