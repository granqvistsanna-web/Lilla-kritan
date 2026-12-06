# Armarna för valen och wapitin (ABC V och W, 2026-12-06), som Zebbes zebbe_arm.py: ritade runda stumpar i kroppens egen krita
# med en mörkare kontur, vridpunkten 12 px innanför kroppens kant, och -fram-kopior (kanten och konturen tonade mot roten).
#   python3 armar_uvw.py <premium-mapp> <namn> <kritbit x,y> <rot r> <spets r> <längd> <vinkel under vågrätt> [kontur r,g,b]
# Valen: fenor som smalnar mot spetsen (rot 30, spets 19). Wapitin: stumpar som Zebbes (rot 22, hand 29), utan klöv.
# Skriver cut/<namn>-arm-l/-r.png och -fram.png och nya vridpunkter i <namn>-rigg.json. Kör tunn_kant 10 på arm-l/-r efteråt.
import json, sys
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0, '/Users/sannagranqvist/Documents/Lilla-kritan/verktyg'); import tunn_kant, os
KANT, UT = float(os.environ.get('KANT', 10)), os.environ.get('UT', 'cut')   # cut-tunn: KANT=6.5 UT=cut-tunn (bara -fram skrivs om)
mapp, namn = sys.argv[1], sys.argv[2]
px, py = map(int, sys.argv[3].split(','))
R0, R1, LANG, VINK = map(float, sys.argv[4:8])
rj = f'{mapp}/{namn}-rigg.json'; rigg = json.load(open(rj))
kr = np.asarray(Image.open(f'{mapp}/cut/{namn}-body.png').convert('RGBA')).astype(float)
fyll = (kr[..., 3] > 128) & ~(kr[..., :3].min(2) > 228)
KONTUR = np.array([float(v) for v in sys.argv[8].split(',')]) if len(sys.argv) > 8 else None
s = 96; r = kr[py:py + s, px:px + s, :3]; r = np.concatenate([r, r[::-1]], 0); r = np.concatenate([r, r[:, ::-1]], 1)
krita = np.tile(r, (1024 // (2 * s) + 1, 1024 // (2 * s) + 1, 1))[:1024, :1024]
if KONTUR is None: KONTUR = krita.reshape(-1, 3).mean(0) * 0.82
yy, xx = np.mgrid[:1024, :1024]
for n, sx in [('arm-l', -1), ('arm-r', 1)]:
    gy = rigg['delar'][n]['vridpunkt'][1]
    rad = np.nonzero(fyll[gy])[0]; kantx = rad.min() if sx < 0 else rad.max()
    p = np.array([kantx - sx * 12, gy], float)
    if UT == 'cut': rigg['delar'][n]['vridpunkt'] = [int(p[0]), int(p[1])]
    v = np.radians(VINK); u = np.array([sx * np.cos(v), np.sin(v)])
    for fram in (False, True):
        a = p.copy() if fram else p - u * 45
        b = p + u * LANG
        t = np.clip(((xx - a[0]) * (b - a)[0] + (yy - a[1]) * (b - a)[1]) / ((b - a) @ (b - a)), 0, 1)
        tp = np.clip(((xx - p[0]) * (b - p)[0] + (yy - p[1]) * (b - p)[1]) / ((b - p) @ (b - p)), 0, 1)   # radien räknas från vridpunkten
        rr = R0 + (R1 - R0) * tp
        dist = np.hypot(xx - (a[0] + t * (b - a)[0]), yy - (a[1] + t * (b - a)[1]))
        f = dist <= rr
        rgb = krita.copy(); kant = dist > rr - 7
        if not fram:
            rgb[kant] = KONTUR
        else:
            tf = ((xx - p[0]) * u[0] + (yy - p[1]) * u[1]) / (LANG + R1)
            k = np.clip((tf - 0.04) / 0.14, 0, 1)
            rgb = np.where(kant[..., None], krita * (1 - k[..., None]) + KONTUR * k[..., None], rgb)
        img = np.zeros((1024, 1024, 4), np.uint8); img[..., :3] = rgb.clip(0, 255); img[f, 3] = 255
        fil = f'{mapp}/{UT if fram else "cut"}/{namn}-{n}{"-fram" if fram else ""}.png'
        if UT != 'cut' and not fram: continue
        Image.fromarray(img).save(fil)
        if fram:
            c, al = tunn_kant.ny_alfa(np.asarray(Image.open(fil).convert('RGBA')), KANT)
            al = np.where((al > 0) & ~f, al * np.clip((tf - 0.28) / 0.12, 0, 1), al)
            Image.fromarray(np.dstack([c, (al * 255).astype(np.uint8)])).save(fil)
    print(n, 'vridpunkt', rigg['delar'][n]['vridpunkt'])
json.dump(rigg, open(rj, 'w'), indent=2, ensure_ascii=False)
