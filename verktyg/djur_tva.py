#!/usr/bin/env python3
"""Fågel på två ben med lång hals (strutsen 2026-12-21, rekvisita/struts-tva.md). Anropas av djur_rund.py och
djur_rund_riggtest.py när rund-spec.json / <namn>-rigg.json har "tva_ben", så de fyrbenta djuren går som förut.

Dockarket är Sannas egen bild: hela strutsen ihopsatt som klistermärken plus ett löst ben. Delarna klipps ut på
färg: hals och huvud i en rosa bit (överst), det lösa benet (rosa, längst till vänster), kroppen (brun, med den
målade vingen) och stjärttofsen (vit med grå linje, till höger). Det som ligger dolt bakom en annan bit (halsens
nedre ände, kroppen under det närmre benet, tofsen bakom kroppen) fylls ut med närmaste färg. Benet delas i knät
och används till båda benen. Öga, kind och mun görs i kod.

  python3 verktyg/djur_rund.py <mapp> <namn>                     cut/, <namn>-rigg.json, prov.jpg
  python3 verktyg/djur_rund_riggtest.py <mapp> <namn> <ut.mp4>   riggtest 13 s

rund-spec.json (alla mått i dockarkets px):
  "tva_ben": true, "ark": "dockark.jpeg", "kant" (vit kant i riggens px), "skugga" som lejonet
  "hals": {"bas": [x, y], "led": y, "forlang": px}   vridpunkt inne i kroppen; halsen böjs mjukt upp till "led" (där
                                                     huvudet börjar), ovanför vrids huvudet helt; halsen förlängs nedåt
  "ben":  {"hoft": [x, y], "kna": [x, y], "bortre": [dx, dy], "narmre": [dx, dy], "mork": 0.88}   i det lösa benet;
                                                     flyttningen till de två benens platser i figuren
  "svans": {"vridpunkt": [x, y], "fro": [x, y], "flytt": [dx, dy]}   fro: en punkt i tofsens vita fyllning
  "oga": [[x, y, r]], "kinder": [[x, y, r]], "mun": [x, y, bredd] (bredd 0: ingen mun), "kind_farg", "frans": true
  "nabb": {"ruta": [x0, y0, x1, y1], "farg": "#EA9078"}   näbben färgas om (behåller ljus och linje)
Riggen: varje del har "foralder" (hals ← kropp, fot-N ← ben-N); halsen har dessutom "boj" (bas, langd): en
punkt d px ovanför basen vrids boj·mjuk(d / langd) kring basen, i halsens eget läge, innan halsen vrids.
"""
import json
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from scipy import ndimage

mjuk = lambda u: np.clip(u, 0, 1) ** 2 * (3 - 2 * np.clip(u, 0, 1))
def fonster(t, a, b, r=0.5): return mjuk((t - a) / r) * (1 - mjuk((t - (b - r)) / r))


def vrid_m(p, g):
    """vridning g grader moturs (som PIL) kring p, i bildens koordinater (y nedåt)."""
    c, s = np.cos(np.radians(g)), np.sin(np.radians(g)); x, y = p
    return np.array([[c, s, x - c * x - s * y], [-s, c, y + s * x - c * y], [0, 0, 1]])


def flytta(dx, dy): return np.array([[1, 0, dx], [0, 1, dy], [0, 0, 1.0]])


def disk(m, r):   # rund stängning (fyller inbuktningar upp till r px, inga hörn)
    p = int(r) + 2; m = np.pad(m, p); d = ndimage.distance_transform_edt(~m) <= r
    return (ndimage.distance_transform_edt(d) > r)[p:-p, p:-p] | m[p:-p, p:-p]


def nara(rgb, ok):   # färgen i varje px = närmaste ok-px (dolda delar fylls ut)
    _, (iy, ix) = ndimage.distance_transform_edt(~ok, return_indices=True); return rgb[iy, ix]


def kor(mapp, namn, S):
    mapp = Path(mapp); (mapp / 'cut').mkdir(exist_ok=True)
    J = np.asarray(Image.open(mapp / S['ark']).convert('RGB')).astype(float); h, w = J.shape[:2]
    mn = J.min(2); yy, xx = np.mgrid[:h, :w]
    rosa = (J[..., 0] - J[..., 2] > 25) & (mn < 235) & (J[..., 0] > 170); brun = J.max(2) < 140
    lab, n = ndimage.label(ndimage.binary_opening(rosa, iterations=2)); st = ndimage.sum(rosa, lab, range(1, n + 1))
    ids = 1 + np.argsort(-st)[:4]; obj = {i: ndimage.find_objects(lab)[i - 1] for i in ids}
    hals_id = min(ids, key=lambda i: obj[i][0].start)                         # överst: hals och huvud
    ben_id = min([i for i in ids if i != hals_id], key=lambda i: obj[i][1].start)   # längst till vänster: det lösa benet
    narm_id = max([i for i in ids if i not in (hals_id, ben_id)], key=lambda i: obj[i][0].stop)   # längst ner: närmre benet
    fyll = lambda m: ndimage.binary_fill_holes(m)
    lb, k = ndimage.label(brun); kropp0 = lb == 1 + np.argmax(ndimage.sum(brun, lb, range(1, k + 1)))

    # kroppen: brunt + vingens vita fjädrar inuti; under benens klistermärken fylls den ut med en rund kant
    benark = ndimage.binary_dilation(np.isin(lab, [i for i in ids if i not in (hals_id, ben_id)]), iterations=24)
    hel = fyll(disk(kropp0, 60))
    inne = hel & ~benark & ndimage.binary_erosion(hel, iterations=10) & (mn > 190)   # vita fjädrar inne i kroppen
    kropp = hel & (ndimage.binary_dilation(fyll(kropp0 | inne), iterations=2) | benark)
    kropp = fyll(ndimage.binary_opening(kropp, iterations=2))
    dold = kropp & benark & ~brun
    vinge = kropp & ~benark & ~brun   # vita fjädrar och deras linje behålls som de är
    k_rgb = J.copy(); k_rgb[dold] = nara(J, kropp0 & ~benark)[dold]

    # hals och huvud: den rosa biten (med näbben); nedre änden förlängs bakom kroppen med en hel rad
    hm = fyll(ndimage.binary_closing(lab == hals_id, iterations=3)); ys = np.nonzero(hm.any(1))[0]; bh = hm.sum(1)
    y_ = max(y for y in ys if bh[y] >= 0.9 * np.median(bh[ys[len(ys) // 2]:ys.max()]))   # sista hela raden, före snittet mot kroppen
    h_rgb = J.copy(); xs = np.nonzero(hm[y_])[0]; ki = ndimage.binary_dilation(kropp, iterations=6)
    lut = np.nonzero(hm[y_ - 40])[0].mean() - xs.mean()   # halsens lutning: förlängningen följer den in i kroppen
    for y in range(y_, min(h, ys.max() + S['hals'].get('forlang', 60))):   # hela rader ner till kroppens kant och in bakom den
        dx = round(-lut * (y - y_) / 40); rad = np.zeros(w, bool); rad[xs.min() + dx:xs.max() + 1 + dx] = True
        hm[y] = rad & (ki[y] | hm[y]); h_rgb[y] = np.roll(J[y_], dx, 0)
    if 'nabb' in S:   # näbben färgas om som förlagans (korall); den är gulaktig (g > b) där huvudet är rosa
        x0_, y0_, x1_, y1_ = S['nabb']['ruta']; nm = np.zeros_like(hm); nm[y0_:y1_, x0_:x1_] = True
        nm &= hm & (J[..., 1] - J[..., 2] > 5); nm = ndimage.binary_fill_holes(ndimage.binary_closing(nm, iterations=2)) & hm
        lum = J.mean(2); h_rgb[nm] = (np.array([int(S['nabb']['farg'][i:i + 2], 16) for i in (1, 3, 5)]) * (lum[nm] / np.median(lum[nm]))[:, None]).clip(0, 255)

    # stjärttofsen: den ljusa ytan kring "fro", rundad och vidgad ut över sin grå linje (inte ut i arkets vita kant)
    lb, _ = ndimage.label(mn > 225); fx_, fy_ = S['svans']['fro']; sm = disk(lb == lb[fy_, fx_], 12)
    sm = ndimage.binary_fill_holes(sm | (ndimage.binary_dilation(sm, iterations=10) & (mn < 245)))
    sm = ndimage.binary_opening(sm, iterations=2)
    sm = sm | (ndimage.binary_dilation(sm, iterations=40) & kropp & (yy < np.nonzero(sm.any(1))[0].max()))   # in bakom kroppen
    s_rgb = J.copy(); s_rgb[sm & kropp] = 245

    # benet: delas i knät; låret slutar rakt i knät, underbenet börjar med en rund led (ingen vit kant ovanför knät)
    B0 = fyll(ndimage.binary_closing(lab == ben_id, iterations=3)); kx, ky = S['ben']['kna']
    bred = B0[int(ky)].sum(); led = np.hypot(xx - kx, yy - ky) < bred * 0.5
    lar, und = B0 & (yy < ky + 3), (B0 & (yy >= ky - 3)) | (led & ndimage.binary_dilation(B0, iterations=3))
    b_rgb = J.copy(); b_rgb[und & ~B0] = nara(J, B0)[und & ~B0]

    # ---- till riggen: hela bilden skalas med K, fötterna (närmre benet) på y = 960, figuren mitt i
    fig = kropp | hm | sm | (lab == narm_id)
    ys, xs = np.nonzero(fig); y0, y1 = ys.min(), ys.max(); x0, x1 = xs.min(), xs.max()
    K = min(900 / (y1 - y0), 960 / (x1 - x0)); OX, OY = 512 - K * (x0 + x1) / 2, 960 - K * y1
    P = lambda x, y: [round(OX + K * x), round(OY + K * y)]
    N = S.get('kant', 7) / K

    def bit(mask, rgb, flytt=(0, 0), mork=1.0, utan=None):
        al = ndimage.distance_transform_edt(~mask) <= N
        if utan is not None: al &= mask | ~utan
        al = ndimage.gaussian_filter(al.astype(float), 0.7); rgb = np.where(mask[..., None], rgb * mork, 255)
        im = Image.fromarray(np.dstack([rgb.clip(0, 255), al * 255]).astype(np.uint8))
        im = im.resize((round(w * K), round(h * K)), Image.LANCZOS)
        ut = Image.new('RGBA', (1024, 1024)); ut.paste(im, (round(OX + K * flytt[0]), round(OY + K * flytt[1])), im)
        return ut

    B, rigg = {}, {}
    B['body'] = bit(kropp, k_rgb)
    B['hals'] = bit(hm, h_rgb)
    bas = S['hals']['bas']; ledy = S['hals']['led']
    rigg['hals'] = {'fil': f'cut/{namn}-hals.png', 'vridpunkt': P(*bas), 'foralder': 'body',
                    'boj': {'bas': P(*bas), 'langd': round(K * (bas[1] - ledy))}}
    sf = S['svans'].get('flytt', [0, 0]); B['svans'] = bit(sm, s_rgb, sf)   # flytt: tofsen närmare kroppen (Sanna 21/12)
    rigg['svans'] = {'fil': f'cut/{namn}-svans.png', 'vridpunkt': P(*np.add(S['svans']['vridpunkt'], sf)), 'foralder': 'body'}
    ovan = (np.hypot(xx - kx, yy - ky) < bred * 0.5 + N + 3) & (yy < ky + 2)
    for nr, nyck in ((1, 'bortre'), (2, 'narmre')):
        d = S['ben'][nyck]; mork = S['ben'].get('mork', 0.88) if nr == 1 else 1; hx, hy = S['ben']['hoft']
        B[f'ben-{nr}'] = bit(lar, b_rgb, d, mork); B[f'fot-{nr}'] = bit(und, b_rgb, d, mork, ovan)
        rigg[f'ben-{nr}'] = {'fil': f'cut/{namn}-ben-{nr}.png', 'vridpunkt': P(hx + d[0], hy + d[1]), 'foralder': 'body'}
        rigg[f'fot-{nr}'] = {'fil': f'cut/{namn}-fot-{nr}.png', 'vridpunkt': P(kx + d[0], ky + d[1]), 'foralder': f'ben-{nr}'}

    for f in (mapp / 'cut').glob(f'{namn}-*.png'): f.unlink()
    for k_, im in B.items(): im.save(mapp / 'cut' / f'{namn}-{k_}.png', optimize=True)
    pk = lambda L: [[*P(x, y), round(r * K)] for x, y, r in L]
    R_ = {'storlek': 1024, 'tva_ben': True, **({'skugga': S['skugga']} if 'skugga' in S else {}), 'kropp': f'cut/{namn}-body.png',
          'lager': ['svans', 'ben-1', 'fot-1', 'hals', 'body', 'ben-2', 'fot-2'], 'ansikte_pa': 'hals', 'delar': rigg,
          'oga': pk(S['oga']), 'mun': pk([S['mun']])[0], 'kinder': pk(S.get('kinder', [])), 'kind_farg': S.get('kind_farg', '#F0A0A3'), 'frans': S.get('frans', False)}
    json.dump(R_, open(mapp / f'{namn}-rigg.json', 'w'), indent=1, ensure_ascii=False)

    # ---- prov: vila, gå (bortre benet lyft), nicka (halsen framåt och böjd, huvudet ner)
    f = Fagel(mapp, namn, 0); v = f.vilolage()
    lagen = [f.rita_lage(v), f.rita_lage({**v, 'ben-1': -8, 'fot-1': 38, 'ben-2': 4}),
             f.rita_lage({**v, 'hals': 10, 'boj': 14, 'gl': 1})]
    prov = Image.new('RGB', (3072, 1024), (205, 232, 168)); [prov.paste(p, (i * 1024, 0), p) for i, p in enumerate(lagen)]
    prov.resize((1536, 512)).save(mapp / 'prov.jpg', quality=88)
    print(json.dumps({'K': round(K, 3), **{k_: v_['vridpunkt'] for k_, v_ in rigg.items()}}))


class Fagel:
    """Riggtest och prov för fågeln: samma gränssnitt som Djur i djur_rund_riggtest.py (rita(t) → 1024-bild)."""
    def __init__(s, d, n, fas):
        s.d = Path(d); s.R = json.load(open(s.d / f'{n}-rigg.json')); s.fas = fas
        s.B = {k: Image.open(s.d / (s.R['kropp'] if k == 'body' else s.R['delar'][k]['fil'])).convert('RGBA') for k in s.R['lager']}
        s.vp = {k: v['vridpunkt'] for k, v in s.R['delar'].items()}

    def vilolage(s): return {'andas': 0, 'gung': 0, 'blick': 0, 'bl': 1, 'gl': 0}

    def lage(s, t):
        t = t + s.fas; st = s.vilolage()
        vila = fonster(t, -1, 3.4); ga = fonster(t, 3.0, 7.6); nick = fonster(t, 7.4, 10.6); slut = fonster(t, 10.4, 13.5)
        st['andas'] = 0.010 * np.sin(t * 2 * np.pi / 2.8)
        st['svans'] = 5 * np.sin(t * 2 * np.pi / 2.2)
        st['bl'] = 1 - max(fonster(t, 1.4, 1.62, 0.08), fonster(t, 6.0, 6.22, 0.08), fonster(t, 11.2, 11.42, 0.08))
        # vila: huvudet tittar åt ena hållet och det andra, blicken glider
        titt = 6 * np.sin(np.pi * np.clip(t / 3.2, 0, 1) * 2) * vila
        st['blick'] = 0.04 * np.sin(np.pi * np.clip((t - 0.3) / 2.8, 0, 1) * 2) * vila
        # gå på stället: benen lyfts i tur och ordning, knät böjs, kroppen gungar och halsen följer stegen
        f = max(0, t - 3.2) * 1.4; lyft = []
        for nr, p in ((1, 0), (2, 0.5)):
            u = (f + p) % 1; sw = np.sin(np.pi * u / 0.5) if u < 0.5 else 0
            lyft.append(sw * ga); st[f'ben-{nr}'] = -9 * sw * ga; st[f'fot-{nr}'] = 40 * sw * ga
        st['gung'] = -7 * max(lyft)
        st['hals'] = 3 * np.sin(2 * np.pi * f) * ga
        # nicka: halsen lutar fram två gånger och huvudet nickar, lugnt
        n_ = np.sin(np.pi * np.clip((t - 7.6) / 2.8, 0, 1) * 2) ** 2 * nick
        st['hals'] += 9 * n_
        # huvudet (övre delen av halsbiten) hålls nästan i våg, plus titt och nick
        st['boj'] = -st['hals'] * 0.8 + titt + 16 * n_
        st['gl'] = slut
        return st

    def matriser(s, st):
        """varje dels läge = förälderns läge · vridning kring delens vridpunkt (vridpunkterna i viloläget)."""
        M = {'body': flytta(0, st.get('gung', 0) * 0.5)}
        for k in ('hals', 'svans'): M[k] = M['body'] @ vrid_m(s.vp[k], st.get(k, 0))
        for nr in (1, 2):   # benen står kvar på marken när kroppen gungar
            M[f'ben-{nr}'] = vrid_m(s.vp[f'ben-{nr}'], st.get(f'ben-{nr}', 0))
            M[f'fot-{nr}'] = M[f'ben-{nr}'] @ vrid_m(s.vp[f'fot-{nr}'], st.get(f'fot-{nr}', 0))
        return M

    def boj_pkt(s, p, g):   # en punkt i halsens viloläge → böjd
        b = s.R['delar']['hals']['boj']; a = g * mjuk((b['bas'][1] - p[1]) / b['langd'])
        return (vrid_m(b['bas'], a) @ [p[0], p[1], 1])[:2]

    def boj(s, im, g):
        """halsen böjs: en punkt d px ovanför basen vrids g·mjuk(d/L) kring basen (huvudet ovanför L vrids helt)."""
        if abs(g) < 0.1: return im
        b = s.R['delar']['hals']['boj']; bx, by = b['bas']; L = b['langd']
        a = np.asarray(im, float); a = np.dstack([a[..., :3] * a[..., 3:] / 255, a[..., 3]])
        yy, xx = np.mgrid[:1024, :1024].astype(float); qx, qy = xx.copy(), yy.copy()
        for _ in range(4):   # baklänges: punkten q i viloläget som hamnar på (xx, yy)
            v = -np.radians(g * mjuk((by - qy) / L)); c, s_ = np.cos(v), np.sin(v)
            qx = bx + (xx - bx) * c + (yy - by) * s_; qy = by - (xx - bx) * s_ + (yy - by) * c
        ut = np.dstack([ndimage.map_coordinates(a[..., c_], [qy, qx], order=1) for c_ in range(4)])
        al = ut[..., 3:]; ut[..., :3] = np.where(al > 0, ut[..., :3] * 255 / np.maximum(al, 1e-3), 0)
        return Image.fromarray(ut.clip(0, 255).astype(np.uint8), 'RGBA')

    def rita_lage(s, st):
        M = s.matriser(st); ut = Image.new('RGBA', (1024, 1024))
        for k in s.R['lager']:
            im = s.boj(s.B[k], st.get('boj', 0)) if k == 'hals' else s.B[k]
            inv = np.linalg.inv(M[k]); im = im.transform((1024, 1024), Image.AFFINE, tuple(inv[:2].ravel()), resample=Image.BICUBIC)
            if s.R.get('skugga') and k != s.R['lager'][0] and not k.startswith('fot'):   # underbenet skuggar inte låret
                sk = s.R['skugga']; a = im.getchannel('A').filter(ImageFilter.GaussianBlur(sk[0])).transform(im.size, Image.AFFINE, (1, 0, -sk[1], 0, 1, -sk[2]))
                a = ImageChops.multiply(a, ut.getchannel('A')).point(lambda v: v * sk[3])
                sh = Image.new('RGBA', im.size, (70, 40, 15, 0)); sh.putalpha(a); ut.alpha_composite(sh)
            ut.alpha_composite(im)
            if k == s.R['ansikte_pa']:
                g = st.get('boj', 0); lag = Image.new('RGBA', (1024, 1024))
                s.ansikte(lag, st, lambda x, y: tuple((M[k] @ [*s.boj_pkt((x, y), g), 1])[:2])); ut.alpha_composite(lag)
        sy = 1 + st.get('andas', 0); h = round(1024 * sy); im = ut.resize((1024, h), Image.BICUBIC)
        out = Image.new('RGBA', (1024, 1024)); out.paste(im, (0, round(960 - 960 * sy)), im)
        return out

    def rita(s, t): return s.rita_lage(s.lage(t))

    def ansikte(s, ut, st, T):
        d = ImageDraw.Draw(ut, 'RGBA'); bx = st.get('blick', 0) * 1024 * 0.12; tr = lambda x, y: T(x + bx, y)
        kf = tuple(int(s.R['kind_farg'][i:i + 2], 16) for i in (1, 3, 5))
        for x, y, r in s.R['kinder']:   # stor mjuk kind som förlagans
            x, y = tr(x, y)
            k_ = Image.new('RGBA', (1024, 1024), (*kf, 0)); ImageDraw.Draw(k_).ellipse([x - r, y - r * 0.85, x + r, y + r * 0.85], fill=(*kf, 225))
            ut.alpha_composite(k_.filter(ImageFilter.GaussianBlur(r * 0.12)))
        g = np.arctan2(*(np.subtract(T(1, 0), T(0, 0))[::-1]))   # huvudets vridning, för fransarna
        for x, y, r in s.R['oga']:   # ovalt öga med vit glans framtill och tre fransar uppe bak (förlagan, Sanna 21/12)
            x, y = tr(x, y); bl = st.get('bl', 1); ry = max(1.5, r * 1.25 * bl)
            d.ellipse([x - r, y - ry, x + r, y + ry], fill=(43, 37, 35))
            if bl > 0.5:
                d.ellipse([x - r * 0.1, y - ry * 0.72, x + r * 0.8, y + ry * 0.62], fill=(255, 255, 255, 235))   # vit skära bak
                d.ellipse([x - r * 0.75, y - ry * 0.8, x + r * 0.42, y + ry * 0.7], fill=(43, 37, 35))
            if s.R.get('frans'):
                for v in (-75, -45, -15):   # från ögats bakre överkant, utåt
                    a_ = np.radians(v) + g; ox, oy = x + r * np.cos(a_), y + ry * np.sin(a_)
                    d.line([ox, oy, ox + r * 0.55 * np.cos(a_ - 0.15), oy + r * 0.55 * np.sin(a_ - 0.15)], fill=(43, 37, 35), width=max(2, round(r * 0.22)))
        mx, my, w = s.R['mun']
        if w < 1: return   # strutsen: ingen mun, näbbens linje är leendet
        le = 4 + st.get('gl', 0) * 4
        a, b, c = tr(mx - w / 2, my - 2), tr(mx, my + le), tr(mx + w / 2, my - 2)
        kur = [((1 - u) ** 2 * a[0] + 2 * u * (1 - u) * b[0] + u * u * c[0], (1 - u) ** 2 * a[1] + 2 * u * (1 - u) * b[1] + u * u * c[1]) for u in np.linspace(0, 1, 20)]
        d.line(kur, fill=(150, 80, 75), width=4, joint='curve')
