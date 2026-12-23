"""Kritskuggor och kritljus i älgens delar (Sannas val "soft", 2026-12-23), i vaxstreck som följer formen: skugga nere till
höger, ljus uppe till vänster, aldrig på den vita kanten. Kör: python3 skript/kritskugga.py (cut-tunn/ -> cut-krita/)."""
import numpy as np
from pathlib import Path
from PIL import Image
from scipy.ndimage import gaussian_filter, gaussian_filter1d, map_coordinates, binary_erosion, distance_transform_edt
H = Path(__file__).parent.parent; IN, UT = H / 'cut-tunn', H / 'cut-krita'; N = 1024
yy, xx = np.mgrid[0:N, 0:N].astype(float)
ss = lambda a, b, x: (lambda k: k * k * (3 - 2 * k))(np.clip((x - a) / (b - a), 0, 1))
def norm(n): return np.argsort(np.argsort(n.ravel())).reshape(n.shape) / n.size
def streck_runt(cx, cy, rx, ry, fro):      # långa streck längs kroppens rundning
    r = np.random.default_rng(fro); n = gaussian_filter1d(gaussian_filter1d(r.random((1400, 700)), 30, 0, mode='wrap'), 1.7, 1)
    n = norm(n); a = (np.arctan2((yy - cy) / ry, (xx - cx) / rx) / (2 * np.pi) % 1) * 1399; d = np.hypot((xx - cx) / rx, (yy - cy) / ry) * 320
    return map_coordinates(n, [a, np.clip(d, 0, 699)], order=1)
def streck_rakt(vinkel, fro):              # sneda raka streck för små delar
    r = np.random.default_rng(fro); n = norm(gaussian_filter1d(gaussian_filter1d(r.random((1500, 1500)), 26, 1), 1.7, 0)); v = np.radians(vinkel)
    x, y = xx - 512, yy - 512; return map_coordinates(n, [750 - x * np.sin(v) + y * np.cos(v), 750 + x * np.cos(v) + y * np.sin(v)], order=1)
papper = norm(gaussian_filter(np.random.default_rng(3).random((N, N)), 1.1))
def mala(namn, ut, k):
    im = np.asarray(Image.open(IN / f'{namn}.png').convert('RGBA')).astype(float); rgb, al = im[..., :3], im[..., 3]
    vit = (rgb.min(-1) > 236); farg = gaussian_filter(binary_erosion((al > 200) & ~vit, iterations=3).astype(float), 1.2)
    if 'body' in namn:
        cx, cy, rx, ry = 508, 527, 262, 296; nx, ny = (xx - cx) / rx, (yy - cy) / ry; s = streck_runt(cx, cy, rx, ry, 5); r = np.hypot(nx, ny); l = 0.55 * nx + 0.83 * ny
        sk, lj = ss(0.42, 1.0, l * r ** 0.6), ss(0.45, 0.92, -(0.62 * nx + 0.78 * ny)) * (1 - ss(0.86, 0.97, r))
    else:
        ys, xs = np.nonzero(al > 200); inne = distance_transform_edt((al > 200) & ~vit); m = max(inne.max(), 1)
        cx, cy, rx, ry = xs.mean(), ys.mean(), np.ptp(xs) / 2, np.ptp(ys) / 2; nx, ny = (xx - cx) / rx, (yy - cy) / ry
        s = streck_rakt(-38, 7); l = 0.55 * nx + 0.83 * ny; sk, lj = ss(0.05, 0.85, l), ss(0.15, 0.8, -l) * 0.8
        if 'arm' in namn or 'leg' in namn: lj = lj * 0; sk = ss(0.0, 0.9, -ny) * 0.9 * ('fram' not in namn and 'klapp' not in namn)   # skugga där armen/benet går in under kroppen
    t = 0.72 * s + 0.28 * papper                                                        # bruten kant: streck x pappersknotter
    tack = lambda z: ss(-0.10, 0.10, z * 1.02 - t) * (z > 0.01)
    S_, L_ = tack(sk * 0.85) * farg * k[0], tack(lj * 0.75) * farg * k[1]
    pl = ss(150, 205, rgb.mean(-1))[..., None]; morkt = rgb * (np.array([0.70, 0.62, 0.60]) * (1 - pl) + np.array([0.90, 0.77, 0.62]) * pl);   # varm skugga på de ljusa ytorna, aldrig grå
    ljus = 255 - (255 - rgb) * np.array([0.66, 0.74, 0.80])
    rgb = rgb * (1 - S_[..., None]) + morkt * S_[..., None]; rgb = rgb * (1 - L_[..., None]) + ljus * L_[..., None]
    Image.fromarray(np.dstack([rgb, al]).clip(0, 255).astype('uint8')).save(ut / f'{namn}.png')
def jobb(namn): mala(namn, UT, (0.42, 0.38))   # skuggans och ljusets styrka: Sannas val "soft" (0.78, 0.72 var för starkt)
if __name__ == '__main__':
    from multiprocessing import Pool
    UT.mkdir(exist_ok=True)
    with Pool(4) as p: p.map(jobb, [f.stem for f in IN.glob('*.png')])
