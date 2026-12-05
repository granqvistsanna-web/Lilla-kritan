# Allies armar, ben och svans med lång rot i egen grön krita (som Alfons alfons_arm.py, alfons_ben.py och alfons_rot.py).
#   armar: ritade runda stumpar i ett stycke (konstens armar är kilar längs kroppens sida), plus -fram (kant och kontur tonade
#          mot roten, så att armen växer ur magen när den ligger framför kroppen). Vridpunkten 12 px innanför kroppens kant.
#   ben:   konstens ben under kroppen + en rak kapsel 80 px upp under kroppen med benets hela bredd.
#   svans: konstens svanspixlar utanför kroppen + kapsel 80 px in mot kroppens mitt, kontur längs sidorna.
# Kör allie_delar.py först. Skriver om cut/allie-{arm-l,arm-r,leg-l,leg-r,tail}.png och vridpunkterna. Kör tunn_kant efteråt.
#   python3 skript/allie_rot.py <premium-mapp>
import json, sys
import numpy as np
from PIL import Image
from scipy import ndimage
mapp = sys.argv[1]
sys.path.insert(0, '/Users/sannagranqvist/Documents/Lilla-kritan/verktyg'); import tunn_kant
rf = f'{mapp}/allie-rigg.json'; rigg = json.load(open(rf))
B = np.asarray(Image.open(f'{mapp}/cut/allie-body.png').convert('RGBA'))[..., 3] > 128
fl = np.asarray(Image.open(f'{mapp}/cut/allie-faceless.png').convert('RGBA'))
rgb = fl[..., :3].astype(int)
vit = (rgb.min(-1) > 225) & (np.ptp(rgb, -1) < 22)
farg = (fl[..., 3] > 128) & ~vit
Bf = B & ~vit                                    # kroppens färg utan den vita kanten
yy, xx = np.mgrid[:1024, :1024]
x0, y0 = json.load(open(f'{mapp}/skript/ruta.json'))['krita']
r = fl[y0:y0 + 96, x0:x0 + 96, :3].astype(float); r = np.clip(r, np.percentile(r, 3, (0, 1)), np.percentile(r, 97, (0, 1)));   # ljusa/mörka prickar blir annars romber i speglingen
r = np.concatenate([r, r[::-1]], 0); r = np.concatenate([r, r[:, ::-1]], 1)
krita = np.roll(np.tile(r, (7, 7, 1)), (48, 48), (0, 1))[:1024, :1024]   # skarvarnas hörn (en liten prick) hamnar inte mitt i svansroten
KONTUR = np.array([98., 123., 74.])
by, bx = np.nonzero(B); mitt = np.array([bx.mean(), by.mean()])

def storsta(m):
    lab, n = ndimage.label(m)
    return lab == 1 + np.argmax(ndimage.sum(m, lab, range(1, n + 1)))

def spara(namn, behall, rot):
    # glipor och skåror mellan konstens del och roten (konstens kontur och vita kant) fylls med krita
    hel = ndimage.binary_fill_holes(ndimage.binary_closing(np.pad(behall | rot, 30), iterations=12))[30:-30, 30:-30]
    rot = (rot | (hel & ndimage.binary_dilation(rot, iterations=30))) & ~behall
    kant = rot & (ndimage.distance_transform_edt(rot | behall) <= 6)
    ut = np.zeros((1024, 1024, 4), np.uint8); ut[..., :3] = krita
    ut[kant, :3] = KONTUR; ut[behall, :3] = fl[behall, :3]; ut[rot | behall, 3] = 255
    Image.fromarray(ut).save(f'{mapp}/cut/allie-{namn}.png')

# Benen
for n, (xa, xb) in [('leg-l', (300, 500)), ('leg-r', (520, 720))]:
    cx0 = (xa + xb) / 2
    topp = int(np.nonzero(Bf[:, int(cx0)])[0].max())      # kroppsfärgens nederkant mitt över benet
    ben = storsta(farg & ~B & (yy >= topp - 4) & (xx >= xa) & (xx <= xb) & (yy < topp + 140))
    if n == 'leg-r': ben &= ~((yy < 830) & (xx > 700))
    ben0 = ben.copy(); ben &= yy >= topp + 36   # konstens benkontur och vita kant mot kroppen bort; roten tar över där
    rad = np.nonzero(ben0[topp + 30])[0]; xl, xr = rad.min(), rad.max()
    cx, w = (xl + xr) / 2, (xr - xl) / 2 + 6   # lite bredare än benet, så att skåran mellan benet och kroppen täcks
    t0 = topp - 80
    rot = ((np.abs(xx - cx) <= w) & (yy >= t0 + w) & (yy <= topp + 40)) | (np.hypot(xx - cx, yy - (t0 + w)) <= w)
    spara(n, ben, rot)
    rigg['delar'][n] = {'fil': f'cut/allie-{n}.png', 'vridpunkt': [int(cx), topp - 10]}
    print(n, 'vridpunkt', int(cx), topp - 10, 'bredd', int(2 * w))

# Svansen
sv = storsta(farg & ~B & (xx > 640) & (yy > 640) & ~((yy > 830) & (xx < 725)))
kontakt = ndimage.binary_dilation(sv, iterations=14) & B
ky, kx = np.nonzero(kontakt); p = np.array([kx.mean(), ky.mean()])
u = mitt - p; u /= np.linalg.norm(u)
w = 0.5 * min(90, np.ptp(ky) + 10)
q = p + 80 * u
t = np.clip(((xx - p[0]) * u[0] + (yy - p[1]) * u[1]) / 80, 0, 1)
rot = np.hypot(xx - (p[0] + t * 80 * u[0]), yy - (p[1] + t * 80 * u[1])) <= w
rot &= B | ndimage.binary_dilation(sv, iterations=3)
# glipan mellan svansen och roten (konstens kontur och vita kant) fylls med krita, så att de blir en bit
hel = ndimage.binary_fill_holes(ndimage.binary_closing(np.pad(sv | rot, 30), iterations=16))[30:-30, 30:-30]
rot = (rot | (hel & ndimage.binary_dilation(rot, iterations=30))) & ~sv
spara('tail', sv, rot)
pv = p + 30 * u
rigg['delar']['tail'] = {'fil': 'cut/allie-tail.png', 'vridpunkt': [int(pv[0]), int(pv[1])]}
print('tail vridpunkt', pv.round(), 'rot bredd', int(2 * w))

# Armarna: runda stumpar
R0, R1, L, V = 30, 36, 78, 55   # tjockare än Alfons: konstens armar är 68 px breda
for n, sx in [('arm-l', -1), ('arm-r', 1)]:
    y = 560; rad = np.nonzero(Bf[y])[0]; px = (rad.min() + 12) if sx < 0 else (rad.max() - 12)
    p = np.array([px, y], float)
    rigg['delar'][n] = {'fil': f'cut/allie-{n}.png', 'vridpunkt': [int(p[0]), int(p[1])]}
    v = np.radians(V); u = np.array([sx * np.cos(v), np.sin(v)]); b = p + u * L
    for fram in (0, 1):
        a = p.copy() if fram else p - u * 45
        tt = np.clip(((xx - a[0]) * (b - a)[0] + (yy - a[1]) * (b - a)[1]) / ((b - a) @ (b - a)), 0, 1)
        tl = ((xx - p[0]) * u[0] + (yy - p[1]) * u[1]) / (L + R1)
        rd = R0 + (R1 - R0) * np.clip(tl * (L + R1) / L, 0, 1)
        dist = np.hypot(xx - (a[0] + tt * (b - a)[0]), yy - (a[1] + tt * (b - a)[1]))
        f = dist <= rd; kant = dist > rd - 6
        k = np.clip((tl - 0.04) / 0.14, 0, 1)[..., None] if fram else 1
        c = np.where(kant[..., None], krita * (1 - k) + KONTUR * k, krita)
        img = np.zeros((1024, 1024, 4), np.uint8); img[..., :3] = c.clip(0, 255); img[f, 3] = 255
        ut = f'{mapp}/cut/allie-{n}{"-fram" if fram else ""}.png'
        if fram:
            c2, al = tunn_kant.ny_alfa(img, 10)
            al = np.where((al > 0) & ~f, al * np.clip((tl - 0.28) / 0.12, 0, 1), al)
            img = np.dstack([c2, (al * 255).astype(np.uint8)])
        Image.fromarray(img).save(ut)
    print(n, 'vridpunkt', p)
json.dump(rigg, open(rf, 'w'), indent=2, ensure_ascii=False)
