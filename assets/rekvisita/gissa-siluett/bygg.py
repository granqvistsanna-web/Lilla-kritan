#!/usr/bin/env python3
"""Klipper Flow-bilderna (original/<sak>.jpeg, violett botten) till lager i cut/ och skriver siluett.json.

  python3 bygg.py            # alla
  python3 bygg.py ko bil     # bara några (siluett.json uppdateras för dem)
  python3 bygg.py --oversikt # bara oversikt.jpg

Måtten per sak står i matt.json, i originalbildens px: lem = [namn, roll, [vridpunkt], [[polygon]]] (klipps ur kroppen, får en
rot upp till vridpunkten bakom kroppen), hjul = [x, y, r], eker = ekerhjul bakom ramen. Den vita kanten räknas i koden och är lika tjock på allt.
Kritsiluetterna i siluett/ ritas av verktyg/kritsiluett.py (skill: kritsiluett).
"""
import json, multiprocessing, sys
from pathlib import Path
import cv2, numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
HAR = Path(__file__).resolve().parent
sys.path.insert(0, str(HAR.parents[2] / 'verktyg')); sys.dont_write_bytecode = True
from kritsiluett import kritsiluett, farg_for   # utseendet är låst där (skill: kritsiluett)
KANT = 0.016   # vit kant, andel av sakens storlek (medel av bredd och höjd)
ORDNING = 'ko gris far hast hona anka katt hund groda mus bi uggla traktor bil buss tag bat flygplan cykel orm flodhast valross helikopter brandbil raket grashoppa'.split()

def klipp(f, rand=3.5):
    """violett botten -> (rgb, alfa). Kantens färg tas rand px in, så inget violett blir kvar."""
    a = np.asarray(Image.open(f).convert('RGB')).astype(np.float32)
    K = np.median(np.concatenate([a[:15].reshape(-1, 3), a[-15:].reshape(-1, 3)]), 0)
    d = np.linalg.norm(a - K, axis=-1)
    gron = K[1] > K[2]   # grön botten för lila djur (flodhästen)
    spill = (a[..., 1] - a[..., [0, 2]].max(-1) > 25 if gron else (a[..., 2] - a[..., 1] > 55) & (a[..., 0] - a[..., 1] > 15)) & (d < 130)   # bottnens färg i smala glipor
    bg = nd.binary_opening(d < 45); bg |= spill & nd.binary_dilation(bg, iterations=10); l, n = nd.label(bg)
    bg = np.isin(l, 1 + np.flatnonzero(nd.sum(bg, l, range(1, n + 1)) > 150))
    al = np.where(nd.binary_dilation(bg, iterations=4), np.clip((d - 28) / 67, 0, 1), 1.); al[bg] = 0
    m = al > .5; l, n = nd.label(m); s = nd.sum(m, l, range(1, n + 1))
    al *= nd.binary_dilation(np.isin(l, 1 + np.flatnonzero(s > .0008 * s.max())), iterations=2)
    inne = nd.distance_transform_edt(al > .5) > rand
    a = fyll(a, inne, (~inne) & (al > 0))
    med = np.dstack([cv2.medianBlur(a[..., i].clip(0, 255).astype(np.uint8), 11) for i in range(3)]).astype(np.float32)
    x = a - med; lila = (al > 0) & (x[..., 2] > 14) & (x[..., 1] < 4) & (a[..., 2] - a[..., 1] > -60)   # violetta stänk från botten: blåare och mindre gröna än omgivningen
    lila |= (al > 0) & (a[..., 2] > a[..., 0] - 4) & (a[..., 2] - a[..., 1] > 22) & (a[..., 0] - a[..., 1] > 8)
    if gron: lila = (al > 0) & (a[..., 1] > a[..., [0, 2]].max(-1) + 4)
    lila = nd.binary_dilation(lila, iterations=1) & (al > 0)
    return fyll(a, (al > .5) & ~lila, lila), al

def fyll(rgb, kalla, mal):
    """färgen i mal tas från närmaste pixel i kalla"""
    iy, ix = nd.distance_transform_edt(~kalla, return_indices=True)[1]
    ut = rgb.copy(); ut[mal] = rgb[iy[mal], ix[mal]]; return ut

def poly(form, pts, mjuk=0):
    im = Image.new('L', form[::-1]); ImageDraw.Draw(im).polygon([tuple(p) for p in pts], fill=255)
    return np.asarray(im) / 255.

def kantad(rgb, al, r, skygga=None, form=None):
    """lägger vit kant (r px) runt al; skygga: där får ingen kant ligga (annan del av figuren)"""
    v = np.clip(r + .5 - nd.distance_transform_edt((al if form is None else form) < .5), 0, 1)
    if skygga is not None: v = np.where(al > 0, np.maximum(v * (skygga < .5), 0), v * (1 - skygga))
    A = al + v * (1 - al); w = np.where(A > 0, al / np.maximum(A, 1e-6), 0)[..., None]
    return np.dstack([rgb * w + 255 * (1 - w), A * 255]).clip(0, 255).astype(np.uint8)

def spara(namn, x): Image.fromarray(x).save(HAR / 'cut' / f'{namn}.png', optimize=True); return f'gissa-siluett/cut/{namn}.png'

def banor(al):
    """siluettens konturer som svg-path (yttre och hål), för kritans linje"""
    m = cv2.GaussianBlur((al > .5).astype(np.float32), (0, 0), 2) > .5
    ut = []
    for c in cv2.findContours(m.astype(np.uint8), cv2.RETR_CCOMP, cv2.CHAIN_APPROX_NONE)[0]:
        if cv2.contourArea(c) < 120: continue
        p = c[:, 0][::6]; ut.append((cv2.contourArea(c), 'M' + ' L'.join(f'{x} {y}' for x, y in p) + 'Z'))
    return [d for _, d in sorted(ut, reverse=True)]

def ekerhjul(rgb, al, x, y, R):
    """ett helt hjul ur en ren tårtbit (45 grader runt ekern rakt åt höger), upprepad 8 gånger: ramen försvinner"""
    yy, xx = np.mgrid[:al.shape[0], :al.shape[1]].astype(np.float32); av = np.hypot(xx - x, yy - y)
    t = np.arctan2(yy - y, xx - x); t -= np.round(t / (np.pi / 4)) * (np.pi / 4)
    q = lambda a: cv2.remap(a.astype(np.float32), (x + av * np.cos(t)).astype(np.float32), (y + av * np.sin(t)).astype(np.float32), cv2.INTER_LINEAR)
    return q(rgb), q(al) * np.clip(R + 1.5 - av, 0, 1)

def gor(namn, s):
    rgb, al = klipp(HAR / 'original' / f'{namn}.jpeg', s.get('rand', 3.5)); H, W = al.shape
    for x0, y0, x1, y1 in s.get('glipor', []):   # smala glipor där botten lyser igenom: allt violett i rutan blir hål
        b = np.asarray(Image.open(HAR / 'original' / f'{namn}.jpeg').convert('RGB')).astype(float)[y0:y1, x0:x1]
        al[y0:y1, x0:x1] *= ~((b[..., 2] > b[..., 0] + 12) & (b[..., 2] > b[..., 1] + 45))
    ys, xs = np.nonzero(al > .5); r = KANT * ((np.ptp(xs) + np.ptp(ys)) / 2)
    delar, kropp, krgb = [], al.copy(), rgb.copy(); yy, xx = np.mgrid[:H, :W]; hjul = []; bakom = []; fram = []
    for x, y, R, *bas in s.get('hjul', []):          # [x, y, r] eller [x, y, r, r innanför däckets klossar]
        av = np.hypot(xx - x, yy - y); disk = np.clip(R + .5 - av, 0, 1); i = len(hjul) + 1
        if bas:
            disk = np.where((av < bas[0]) | (np.ptp(rgb, axis=-1) < 32), disk, 0); w = (disk > .3) & (av > bas[0] - 4)
            iy, ix = nd.distance_transform_edt(disk > .3, return_indices=True)[1]; w &= al > 0; ring = nd.binary_dilation(w, iterations=2) & (av > bas[0] - 4) & (av < R + 3)
            krgb[ring] = krgb[iy[ring], ix[ring]]; kropp[ring] = al[iy[ring], ix[ring]]   # klossarna bort ur karossen
        hjul.append({'fil': spara(f'{namn}-hjul-{i}', np.dstack([rgb, np.minimum(al, disk) * 255]).astype(np.uint8)), 'roll': 'hjul', 'vrid': [x, y], 'r': R})
    if s.get('eker'):          # [[x, y, r], …], det sista hjulet är förlagan; hjulen ligger bakom ramen, och ramen framför dem är det röda
        e = s['eker']; hr, ha = ekerhjul(rgb, al, *e[-1]); hjulform = np.zeros_like(al); inuti = hjulform > 0; rod = nd.binary_opening((rgb[..., 0] - rgb[..., 1] > 60) & (al > .5))
        av = np.hypot(xx - e[-1][0], yy - e[-1][1]); hr[av < 24] = np.median(hr[(av > 26) & (av < 30)], 0)   # navet utan ramens röda ände
        hrgb, hal = np.full_like(rgb, 255), np.zeros_like(al)
        for i, (x, y, R) in enumerate(e, 1):
            fl = (y - e[-1][1], x - e[-1][0]); r1 = nd.shift(hr, (*fl, 0), order=1, mode='nearest'); a1 = np.clip(nd.shift(ha, fl, order=1), 0, 1)
            skiva = np.hypot(xx - x, yy - y) < R; hjulform = np.maximum(hjulform, skiva); inuti = inuti | (np.hypot(xx - x, yy - y) < R - 8); hrgb[a1 > 0] = r1[a1 > 0]; hal = np.maximum(hal, a1)
            bakom.append({'fil': spara(f'{namn}-hjul-{i}', kantad(r1, a1, r, np.hypot(xx - x, yy - y) < R - 8, np.maximum(a1, skiva))), 'roll': 'hjul', 'vrid': [x, y], 'r': R})
        nara = nd.binary_dilation(hjulform > 0, iterations=4); l, n = nd.label((al > .1) & (~nara | rod)); st = nd.sum(l > 0, l, range(1, n + 1))
        kropp = np.where(np.isin(l, 1 + np.flatnonzero(st > 400)), al, 0)
        rgb = np.where(kropp[..., None] > .3, rgb, hrgb); al = np.maximum(kropp, hal); krgb = rgb.copy()   # hela cykeln = hjulen + ramen
    masker, tagen = [], np.zeros(al.shape, bool)
    for _, _, _, pts, *under in reversed(s.get('lem', [])):          # närmaste lemmen (sist i listan) väljer först
        inom = (al > .1) & (poly(al.shape, pts) > .5) & ~tagen
        if under: inom = nd.binary_fill_holes(nd.binary_closing(inom & (rgb[..., 2] > 112), iterations=4)) & (al > .1)   # den ljusblå vingen, inte kroppen
        l, n = nd.label(inom)
        m = l == 1 + np.argmax(nd.sum(l > 0, l, range(1, n + 1))); masker.insert(0, m); tagen |= m
    if masker:
        l, n = nd.label((al > .1) & ~tagen); st = nd.sum(l > 0, l, range(1, n + 1))
        for i in range(1, n + 1):
            if i == 1 + np.argmax(st): continue
            nara = nd.binary_dilation(l == i, iterations=3); k = max(range(len(masker)), key=lambda j: (nara & masker[j]).sum())
            if (nara & masker[k]).any(): masker[k] |= l == i
        kropp = np.where(np.any(masker, axis=0), 0, kropp)
        for (*_, under), m in zip([l for l in s['lem'] if len(l) > 4], [m for l, m in zip(s['lem'], masker) if len(l) > 4]):
            u = nd.binary_dilation(m, iterations=5) & (poly(al.shape, under) > .5); krgb = fyll(krgb, (kropp > .5) & ~u, u); kropp = np.where(u, 1, kropp)
    andra = np.any(masker or [np.zeros_like(al)], axis=0) * al   # lemmarna: där får ingen kant ligga
    for (ln, roll, vrid, _, *under), m in zip(s.get('lem', []), masker):
        P = m.astype(float); la = np.where(m, al, 0)
        if under:
            fram.append({'fil': spara(f'{namn}-{ln}', kantad(rgb, la, r, al * (P < .5))), 'roll': roll, 'vrid': vrid}); continue
        # rot: lemmens färg från snittet upp till vridpunkten, bara där kroppen täcker
        mm = la > .5; ly, lx = np.nonzero(mm); vx, vy = vrid
        n0 = np.argmin(np.hypot(lx - vx, ly - vy)); dx, dy = vx - lx[n0], vy - ly[n0]; rot = np.zeros_like(al)
        nar = la * (np.hypot(xx - lx[n0], yy - ly[n0]) < 2.2 * max(20, np.hypot(dx, dy)))   # bara lemmens övre del skjuts in, inte hoven eller tofsen
        for t in np.linspace(0, 1, 24): rot = np.maximum(rot, nd.shift(nar, (dy * t, dx * t), order=0))
        rot = np.where((al > .5) & (P < .5), rot, 0); lr = fyll(rgb, mm, (rot > 0) & ~mm); la = np.maximum(la, rot)
        lager = {'fil': spara(f'{namn}-{ln}', kantad(lr, la, r, andra * (P < .5))), 'roll': roll, 'vrid': vrid}
        bakom.append(lager)
    sk = inuti if s.get('eker') else None
    form = np.maximum(al, hjulform) if s.get('eker') else None   # ingen vit kant inne i ekerhjulen
    if s.get('eker'): andra = hjulform
    bild = kantad(krgb, kropp, r, andra * (kropp < .5)) if not s.get('hjul') else kantad(krgb, kropp, r, form=np.max([al] + [np.hypot(xx - q[0], yy - q[1]) < q[2] if len(q) > 3 else 0 * al for q in s['hjul']], axis=0))
    k = {'fil': spara(namn + ('-kropp' if s.get('lem') or s.get('hjul') or s.get('eker') else ''), bild), 'roll': 'kropp'}
    if s.get('lem') or s.get('hjul') or s.get('eker'): spara(namn, kantad(rgb, al, r, sk, form))
    Image.fromarray(kritsiluett(al, rgb, farg_for(namn, rgb, al))).save(HAR / 'siluett' / f'{namn}.png', optimize=True)
    # provet: lagren ihop ska ge samma bild som originalet
    lagd = Image.new('RGBA', (W, H))
    for d in bakom + [k] + hjul + fram: lagd.alpha_composite(Image.open(HAR.parent / d['fil']))
    a, b = (np.asarray(im).astype(float) for im in (lagd, Image.fromarray(kantad(rgb, al, r, sk, form))))
    fel = np.abs(a[..., :3] * a[..., 3:] / 255 - b[..., :3] * b[..., 3:] / 255).max(-1) > 60
    print(f'{namn}: {W}x{H}, kant {r:.1f} px, {1 + len(bakom) + len(hjul) + len(fram)} lager, {fel.sum()} px skiljer', flush=True)
    ut = dict(delar=bakom + [k] + hjul + fram, storlek=[W, H], hel=f'gissa-siluett/cut/{namn}.png', siluett=f'gissa-siluett/siluett/{namn}.png', kant=round(r, 1), kontur=banor(al))
    return {**ut, **{k: s[k] for k in ['ogon', 'ogonvita', 'mun', 'nasa', 'nas_farg', 'kinder', 'kind_farg', 'detaljer', 'propeller', 'oglock'] if k in s}, 'riktning': 1}

def oversikt():
    """per sak: siluetten, färgbilden"""
    J = json.load(open(HAR / 'siluett.json')); c, h, n = 290, 250, 3; b = 2 * c + 40
    A = Image.new('RGB', (n * b, -(-len(J) // n) * h), '#F6F1E6'); dr = ImageDraw.Draw(A)
    for i, (namn, s) in enumerate(J.items()):
        x0, y0 = i % n * b, i // n * h
        for q, f in enumerate([s['siluett'], None]):
            im = Image.open(HAR.parent / f) if f else Image.new('RGBA', tuple(s['storlek']))
            if not f:
                for d in s['delar']: im.alpha_composite(Image.open(HAR.parent / d['fil']))
                rita(im, s)
            im = im.crop(Image.open(HAR.parent / s['hel']).getbbox()); im.thumbnail((c - 36, h - 46), Image.LANCZOS)
            A.paste(im, (x0 + q * c + (c - im.width) // 2, y0 + 22 + (h - 28 - im.height) // 2), im)
        dr.text((x0 + 12, y0 + 6), namn, fill='#6E6A66', font_size=18)
    A.save(HAR / 'oversikt.jpg', quality=90)

def rita(im, s):
    """ansiktet, ungefär som filmen ritar det"""
    d = ImageDraw.Draw(im)
    for x, y, r in s.get('kinder', []): d.ellipse([x - r, y - r * .8, x + r, y + r * .8], fill=s.get('kind_farg', '#EE8C95'))
    for x, y, a, b in s.get('nasa', []): d.ellipse([x - a, y - b, x + a, y + b], fill=s.get('nas_farg', '#6B3A2E'))
    for x, y, r in s.get('ogon', []):
        if s.get('ogonvita'): d.ellipse([x - r * 1.7, y - r * 1.7, x + r * 1.7, y + r * 1.7], fill='white')
        d.ellipse([x - r * .85, y - r, x + r * .85, y + r], fill='#2A2421'); d.ellipse([x + r * .05, y - r * .65, x + r * .5, y - r * .2], fill='white')
    if s.get('mun'): x, y, b = s['mun']; d.arc([x - b / 2, y - b / 2, x + b / 2, y + b / 3], 20, 160, fill='#4A3A35', width=max(3, b // 9))

def en(n): return n, gor(n, json.load(open(HAR / 'matt.json'))[n])

if __name__ == '__main__':
    if '--oversikt' not in sys.argv:
        f = HAR / 'siluett.json'; J = json.load(open(f)) if f.exists() else {}
        with multiprocessing.get_context('fork').Pool(3) as p: J.update(p.map(en, sys.argv[1:] or list(json.load(open(HAR / 'matt.json')))))
        json.dump({n: J[n] for n in ORDNING if n in J}, open(f, 'w'), ensure_ascii=False, indent=1)
    oversikt()
