# Hela öron (Sanna 2026-11-30, "polish ears"). Kör i premium/ efter tilda_delar.py.
# Öronen var avskurna vid huvudets kant, med en smal rot: när de spetsades syntes snittet som en krok, och roten låg ovanpå
# krämen inne i örat. Nu är örat en hel rund skiva som fortsätter in bakom huvudet, och krämen är hel, som i tilda-faceless.png.
# - Skivan: en oval anpassad till örats ytterkant (bara den del som syns utanför huvudet), + rot 80 px mot kroppens mitt.
# - Krämen: en oval anpassad till krämens synliga kant; det dolda fylls med krämens egen krita (punktspegling).
# - Kanten: tunn_kant.py 10 i cut/ och 6,5 i cut-tunn/, som resten av riggen. Vridpunkterna i uttryck.html är desamma.
import sys
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage
sys.path.insert(0, str(Path(__file__).resolve().parents[5] / 'verktyg')); import tunn_kant

fa = np.asarray(Image.open('tilda-faceless.png').convert('RGBA')).astype(float)
bo = np.asarray(Image.open('cut/v1/tilda-body.png').convert('RGBA'))
rgb, Bf = fa[..., :3], tunn_kant.fyllning(bo)
yy, xx = np.mgrid[:1024, :1024]
by, bx = np.nonzero(Bf); mitt = np.array([bx.mean(), by.mean()])
BORT = ndimage.binary_dilation(Bf, iterations=10)         # huvudet och dess mörka kontur
r = rgb[620:684, 300:364]; r = np.concatenate([r, r[::-1]]); r = np.concatenate([r, r[:, ::-1]], 1)
gra = np.tile(r, (9, 9, 1))[:1024, :1024]

def oval(m):
    """(A, mitt) för ovalen genom kantpunkterna i m: 1 = på kanten."""
    ys, xs = np.nonzero(m); s = 100.; ox, oy = xs.mean(), ys.mean(); x, y = (xs - ox) / s, (ys - oy) / s
    M = np.c_[x * x, x * y, y * y, x, y]; a, b, c, d, e = np.linalg.lstsq(M, np.ones(len(x)), rcond=None)[0]
    cx, cy = np.linalg.solve([[2 * a, b], [b, 2 * c]], [-d, -e]); k = 1 + a * cx * cx + b * cx * cy + c * cy * cy
    X, Y = (xx - ox) / s - cx, (yy - oy) / s - cy
    return np.sqrt(np.maximum((a * X * X + b * X * Y + c * Y * Y) / k, 0)), np.array([ox + cx * s, oy + cy * s])

for n, sida in [('ear-l', xx < 512), ('ear-r', xx >= 512)]:
    vit = (rgb.min(2) > 238) & (np.ptp(rgb, 2) < 14)
    syns = ~vit & (fa[..., 3] > 128) & sida & (yy < 340) & ~BORT
    syns = ndimage.binary_opening(syns, iterations=2)
    lab, k = ndimage.label(syns); syns = lab == 1 + np.argmax(ndimage.sum(syns, lab, range(1, k + 1)))
    syns = ndimage.binary_fill_holes(syns)
    kant = syns & ~ndimage.binary_erosion(syns) & ~ndimage.binary_dilation(BORT, iterations=3)
    E, c = oval(kant)
    kram = syns & (rgb.min(2) > 190) & (rgb[..., 0] - rgb[..., 2] > 12)
    kram = ndimage.binary_fill_holes(ndimage.binary_closing(ndimage.binary_opening(kram, iterations=2), iterations=3))
    lab, k = ndimage.label(kram); kram = lab == 1 + np.argmax(ndimage.sum(kram, lab, range(1, k + 1)))
    kk = kram & ~ndimage.binary_erosion(kram) & ~ndimage.binary_dilation(BORT, iterations=4)
    K, kc = oval(kk)
    R = np.sqrt((E < 1).sum() / np.pi); kR = np.sqrt((K < 1).sum() / np.pi)
    u = mitt - c; u /= np.linalg.norm(u)
    t = np.clip((xx - c[0]) * u[0] + (yy - c[1]) * u[1], 0, R + 50)
    rot = np.hypot(xx - c[0] - t * u[0], yy - c[1] - t * u[1]) <= 46
    skiva = syns | (E < 1)
    brus = np.random.default_rng(3).normal(0, 1, (1024, 1024)); brus = ndimage.gaussian_filter(brus, 1.2); brus /= brus.std()
    ut = gra.copy()
    kon = np.clip((E * R - (R - 7) + brus) / 2, 0, 1) * (skiva & ~rot)          # den mörka konturen fortsätter runt skivan
    ut = ut * (1 - kon[..., None]) + np.array([118., 106., 112.]) * kon[..., None]
    sx, sy = np.clip(2 * kc[0] - xx, 0, 1023), np.clip(2 * kc[1] - yy, 0, 1023)   # krämens krita, punktspeglad
    spegel = np.stack([ndimage.map_coordinates(rgb[..., i], [sy, sx], order=1) for i in range(3)], 2)
    medel = np.median(rgb[ndimage.binary_erosion(kram, iterations=6)], 0)
    ok = ndimage.map_coordinates(kram.astype(float), [sy, sx], order=1) > 0.99
    spegel = np.where(ok[..., None], spegel, medel)
    kf = np.clip((kR - K * kR + 0.8 * brus) / 3 + 0.5, 0, 1)[..., None]
    ut = ut * (1 - kf) + spegel * kf
    w = np.clip(ndimage.distance_transform_edt(ndimage.binary_erosion(syns, iterations=1)) / 4, 0, 1)   # konstens egna pixlar där de finns,
    nara_kant = np.clip((E * R - (R - 9)) / 3, 0, 1) * ~ndimage.binary_dilation(BORT, iterations=5)      # mjuk skarv mot det nya
    w = np.where(syns, np.maximum(w, nara_kant), 0)[..., None]
    ut = ut * (1 - w) + rgb * w
    img = np.dstack([ut.clip(0, 255), (skiva | rot) * 255]).astype(np.uint8)
    for mapp, b in [('cut', 10), ('cut-tunn', 6.5)]:
        fil = f'{mapp}/tilda-{n}.png'; Image.fromarray(img).save(fil); tunn_kant.kor(fil, b)
    print(n, 'mitt', c.round(), 'r', R.round(1), 'kräm', kc.round(), kR.round(1))
