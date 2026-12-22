#!/usr/bin/env python3
"""Valen i profil (106, rekvisita/val-bla.md): tre delar utan ben, därför eget litet skript och inte djur_rund.py.

  python3 val_rigg.py                     cut/, val-rigg.json, prov.jpg
  python3 val_rigg.py --riggtest ut.mp4   13 s: upp ur vattnet, ligger still, dyker med stjärtfenan sist

Alla mått i SPEC är i arkens halva px (1376 x 768). Riggen har samma form som de andra djurens <namn>-rigg.json.
"""
import json, subprocess, sys
from multiprocessing import Pool
from pathlib import Path
import numpy as np
from PIL import Image, ImageChops, ImageDraw, ImageFilter
from scipy import ndimage
D = Path(__file__).resolve().parent; sys.path.insert(0, str(D.parents[2] / 'verktyg'))
import tunn_kant

K, OX, OY = 0.70, 8, 190                       # arkets halva px → riggens 1024
KANT, SKUGGA = 7, [7, 3, 6, 0.35]
# del: ark, ungefärlig mitt på arket, fästpunkt på arket, var fästpunkten hamnar på kroppen, vridning moturs
SPEC = {'body': ('kropp', (550, 380), (0, 0), (0, 0), 0),
        'stjart': ('fenor', (1140, 200), (1118, 272), (1206, 172), -17),
        'fena': ('fenor', (1235, 585), (1200, 480), (612, 490), 12)}
OGA, KIND, MUN = (335, 405, 19), (420, 432, 40), (288, 504, 314)
MUN_STIL = {'farg': '#1D3557', 'tjock': 5, 'djup': 34, 'lyft': 34, 'hak': 18}
P = lambda x, y: [round(OX + K * x), round(OY + K * y)]
hex_ = lambda s: tuple(int(s[i:i + 2], 16) for i in (1, 3, 5))


def klipp(ark, mitt):
    """delen (blå fyllning, utan arkets vita kant och orange botten) närmast mitt"""
    a = np.asarray(Image.open(D / f'dockark-{ark}.jpeg').convert('RGB')).copy(); i = a.astype(int)
    m = ndimage.binary_opening(ndimage.binary_closing(i[..., 2] - i[..., 0] > 8, iterations=3), iterations=2)
    lab, n = ndimage.label(m); st = ndimage.sum(m, lab, range(1, n + 1)); ids = [q + 1 for q in range(n) if st[q] > 20000]
    cm = ndimage.center_of_mass(m, lab, ids)
    k = ids[min(range(len(ids)), key=lambda q: np.hypot(cm[q][1] / 2 - mitt[0], cm[q][0] / 2 - mitt[1]))]
    m = ndimage.binary_fill_holes(lab == k)
    if ark == 'kropp':   # resten av den målade käklinjen: mörkblå px får kroppens blå (munnen görs i kod)
        z = np.zeros_like(m); z[1010:1100, 200:840] = True; z &= ndimage.binary_erosion(m, iterations=14)
        z &= ndimage.binary_dilation(i.sum(2) < 270, iterations=3) & (i.sum(2) < 420)
        a[z] = np.median(a[700:900, 500:1200].reshape(-1, 3), 0)
    return np.dstack([a, m * 255]).astype(np.uint8)


def bit(namn, k=K, ram=1024):
    """delen i riggens ruta med ny, jämn vit kant; med ram=None fristående i egen ruta (stor stjärtfena)"""
    ark, mitt, f, till, v = SPEC[namn]; im = Image.fromarray(klipp(ark, mitt)); s = k / 2
    if ram is None:
        im = im.crop(im.getchannel('A').getbbox()); im = im.resize((round(im.width * s), round(im.height * s)), Image.LANCZOS)
        ut = Image.new('RGBA', (im.width + 40, im.height + 40), (255, 255, 255, 0)); ut.paste(im, (20, 20), im)
    else:
        if namn == 'stjart': im.paste((0, 0, 0, 0), (0, 2 * 322, *im.size))   # fästets nedre del sticker annars ut bakom kroppen
        # utpunkt → arkpunkt: skala, vrid moturs kring fästpunkten
        c, q = np.cos(np.radians(v)), np.sin(np.radians(v)); tx, ty = OX + K * till[0], OY + K * till[1]
        A = np.array([[c, -q], [q, c]]) / s; b = np.array(f) * 2 - A @ [tx, ty]
        liten = im.filter(ImageFilter.GaussianBlur(0.5 / s))   # ingen flimmerkant när arket krymps
        liten.putalpha(im.getchannel('A'))
        ut = liten.transform((ram, ram), Image.AFFINE, (*A[0], b[0], *A[1], b[1]), resample=Image.BICUBIC)
    ut = np.asarray(ut).copy(); ut[ut[..., 3] == 0, :3] = 255   # annars blir skåran i stjärtfenan svart
    rgb, al = tunn_kant.ny_alfa(ut, KANT * k / K)
    return Image.fromarray(np.dstack([rgb, (al * 255).astype(np.uint8)]))


def bygg():
    (D / 'cut').mkdir(exist_ok=True)
    for n in SPEC: bit(n).save(D / f'cut/val-{n}.png', optimize=True)
    bit('stjart', 2, None).save(D / 'cut/val-stjart-stor.png', optimize=True)   # stjärtfenan ensam i bild, arkets fulla storlek
    R = {'storlek': 1024, 'skugga': SKUGGA, 'kropp': 'cut/val-body.png', 'lager': ['stjart', 'body', 'fena'], 'ansikte_pa': 'body',
         'delar': {n: {'fil': f'cut/val-{n}.png', 'vridpunkt': P(*SPEC[n][3])} for n in ('stjart', 'fena')},
         'stjart_stor': 'cut/val-stjart-stor.png', 'blashal': P(400, 118), 'vattenlinje': P(0, 560)[1],
         'oga': [[*P(*OGA[:2]), round(OGA[2] * K)]], 'oga_hojd': 1.3, 'kinder': [[*P(*KIND[:2]), round(KIND[2] * K)]], 'kind_farg': '#EE8C95',
         'mun': [*P(*MUN[:2]), round(MUN[2] * K)], 'mun_stil': MUN_STIL}
    json.dump(R, open(D / 'val-rigg.json', 'w'), indent=1); return R


class Val:
    def __init__(s):
        s.R = json.load(open(D / 'val-rigg.json')); s.B = {'body': Image.open(D / s.R['kropp'])}
        s.B |= {k: Image.open(D / v['fil']) for k, v in s.R['delar'].items()}

    def rita(s, stjart=0, fena=0, blick=0, bl=1, gl=0):
        ut = Image.new('RGBA', (1024, 1024)); vr = {'stjart': stjart, 'fena': fena}
        for k in s.R['lager']:
            im = s.B[k]
            if vr.get(k): im = im.rotate(vr[k], center=tuple(s.R['delar'][k]['vridpunkt']), resample=Image.BICUBIC)
            r, dx, dy, st = s.R['skugga']
            a = ImageChops.offset(im.getchannel('A').filter(ImageFilter.GaussianBlur(r)), dx, dy)
            a = ImageChops.multiply(a, ut.getchannel('A')).point(lambda v: v * st)
            sh = Image.new('RGBA', im.size, (15, 28, 55, 0)); sh.putalpha(a); ut.alpha_composite(sh); ut.alpha_composite(im)
            if k == 'body': ut.alpha_composite(s.ansikte(blick, bl, gl))
        return ut

    def ansikte(s, blick, bl, gl):
        F = 3; R = s.R; Y = 384; ut = Image.new('RGBA', (512 * F, 256 * F)); d = ImageDraw.Draw(ut)   # bara ansiktets ruta (0, Y, 512, Y + 256)
        e = lambda *v: [(q - Y * (i % 2)) * F for i, q in enumerate(v)]
        for x, y, r in R['kinder']: d.ellipse(e(x - r * .8, y - r * .62, x + r * .8, y + r * .62), fill=(*hex_(R['kind_farg']), 235))
        for x, y, r in R['oga']:
            x += blick; ry = max(1.5, r * R['oga_hojd'] * bl); d.ellipse(e(x - r, y - ry, x + r, y + ry), fill=(24, 24, 32, 255))
            if bl > .5: d.ellipse(e(x - r * .67, y - r * .75, x - r * .03, y - r * .11), fill=(255, 255, 255, 235))
        m = R['mun_stil']; mx, my, w = R['mun']; f = (*hex_(m['farg']), 255)
        a, b, c = np.array([(mx - w / 2, my - 3 + m['lyft'] / 2), (mx, my + m['djup'] + gl * 8), (mx + w / 2, my - 3 - m['lyft'] / 2 - gl * 5)])
        kur = [(1 - u) ** 2 * a + 2 * u * (1 - u) * b + u * u * c for u in np.linspace(0, 1, 40)]
        hak = [kur[-1] + [u * m['hak'] / 2, m['hak'] * (.05 * u - .24 * u * u)] for u in np.linspace(-1, 1, 12)]
        for pk in (kur, hak):
            for p in np.concatenate([np.linspace(p, q, 8) for p, q in zip(pk, pk[1:])]): t = m['tjock'] / 2; d.ellipse(e(p[0] - t, p[1] - t, p[0] + t, p[1] + t), fill=f)
        hel = Image.new('RGBA', (1024, 1024)); hel.paste(ut.resize((512, 256), Image.LANCZOS), (0, Y)); return hel


ISVATTEN, HIMMEL = (176, 212, 226), (232, 243, 248)
def hav(im, y):
    """vattnet framför valen från y och neråt"""
    ut = Image.new('RGBA', im.size, (*HIMMEL, 255)); ut.alpha_composite(im); ImageDraw.Draw(ut).rectangle([0, y, *im.size], fill=(*ISVATTEN, 255)); return ut


mjuk = lambda u: float(np.clip(u, 0, 1) ** 2 * (3 - 2 * np.clip(u, 0, 1)))
def fonster(t, a, b, r=.5): return mjuk((t - a) / r) * (1 - mjuk((t - (b - r)) / r))


def lage(t):
    """valens läge vid tiden t: (rita-värden, dx, dy, lutning moturs). Vattenytan står still."""
    upp, dyk = mjuk((t - .6) / 2.2), mjuk((t - 8.0) / 2.0); ner = mjuk((t - 8.3) / 3.6)
    bob = 5 * np.sin(t * 2 * np.pi / 3.2)
    rita = dict(stjart=5 * np.sin(t * 2 * np.pi / 3.2 + 1) + 10 * fonster(t, 9.6, 12, .8), fena=-10 * fonster(t, 3.4, 5.4, .8) + 3 * np.sin(t * 2 * np.pi / 3.2),
                blick=-5 * fonster(t, 3.6, 5.6, .5), gl=fonster(t, 5.6, 8.4, .5), bl=1 - .95 * max(fonster(t, 3.1, 3.32, .09), fonster(t, 6.6, 6.82, .09)))
    return rita, -40 * dyk, 560 * (1 - upp) + bob + 760 * ner, -26 * (1 - upp) + 52 * dyk


def ruta(i):
    """en bildruta: valen i en 1280-ruta med luft runt om, vattnet framför"""
    global _v
    try: v = _v
    except NameError: v = _v = Val()
    t = i / 25; rv, dx, dy, lut = lage(t); x = np.arange(0, 1289, 8); y = v.R['vattenlinje'] + 150 + 5 * np.sin(x / 70 + t * 1.6)
    val = Image.new('RGBA', (1280, 1280)); val.paste(v.rita(**rv), (100, 150)); f = Image.new('RGBA', (1280, 1280), (*HIMMEL, 255))
    f.alpha_composite(val.rotate(lut, center=(570, 710), translate=(round(dx), round(dy)), resample=Image.BICUBIC))
    ImageDraw.Draw(f).polygon([(0, 1280), *zip(x.tolist(), y.tolist()), (1288, 1280)], fill=(*ISVATTEN, 255))
    return f.convert('RGB').resize((720, 720), Image.LANCZOS).tobytes()


def riggtest(ut):
    ff = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '720x720', '-r', '25', '-i', '-',
                           '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-crf', '18', str(ut)], stdin=subprocess.PIPE)
    with Pool(4) as p:
        for b in p.imap(ruta, range(13 * 25), 8): ff.stdin.write(b)
    ff.stdin.close(); assert ff.wait() == 0; print(ut)


if __name__ == '__main__' and '--riggtest' in sys.argv: riggtest(sys.argv[-1])
elif __name__ == '__main__':
    R = bygg(); v = Val(); hel = lambda im: hav(im, 1024)
    st = Image.new('RGBA', (1024, 1024)); s = Image.open(D / R['stjart_stor']); st.alpha_composite(s, (512 - s.width // 2, 560 - s.height // 2))
    bilder = [hel(v.rita()), hel(v.rita(stjart=9, fena=-14, blick=-4, gl=1)), hav(v.rita(bl=.05), R['vattenlinje']), hav(st, 800)]
    prov = Image.new('RGB', (1600, 1600)); [prov.paste(b.convert('RGB').resize((800, 800), Image.LANCZOS), (i % 2 * 800, i // 2 * 800)) for i, b in enumerate(bilder)]
    prov.save(D / 'prov.jpg', quality=90); print(json.dumps(R['delar']), s.size)
    for n in ('body', 'stjart', 'fena'): a = np.asarray(v.B[n])[..., 3]; assert a.any() and not (a[0].any() or a[-1].any() or a[:, 0].any() or a[:, -1].any()), f'{n} klipps av rutan'
