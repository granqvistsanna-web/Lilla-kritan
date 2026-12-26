"""Gör ett dockark ur förlagan (python3 dockor/ark_ur_forlaga.py [djur …] -> dockor/<djur>/original/ark-forlaga.png och ark-forlaga.json).
Varje del på förlagan är redan ett eget klistermärke. Delen klipps längs sin vita kant och, där två delar sitter ihop, längs polygonen här.
Det som ligger dolt (kroppen under benen, halsen under huvudet) fylls med färgen bredvid och får en egen linje. De bortre benen är de närmre, mörkare."""
import json, sys
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
# allt i procent av förlagan. 'snitt': delen är förlagans yta innanför polygonen; 'hel': en hel form (rundade hörn) som fylls där förlagan inte har någon yta
D = json.loads((H / 'ark-forlaga-snitt.json').read_text())
def instangd(J):
    """det som den vita kanten stänger in helt"""
    lab, _ = nd.label(J.min(2) < 232); return nd.binary_opening((lab > 0) & ~np.isin(lab, np.unique(np.r_[lab[0], lab[-1], lab[:, 0], lab[:, -1]])), iterations=2)
def spline(P, b, h, s=0):
    """en sluten mjuk kurva genom punkterna (procent av förlagan)"""
    from scipy.interpolate import splprep, splev
    p = np.array(P) * [b / 100, h / 100]; p = np.r_[p, p[:1]]; tck, _ = splprep(p.T, s=s, per=True); xs, ys = splev(np.linspace(0, 1, 900), tck)
    im = Image.new('L', (b * 2, h * 2)); ImageDraw.Draw(im).polygon([(x * 2, y * 2) for x, y in zip(xs, ys)], fill=1); return np.asarray(im)[::2, ::2] > 0
def kropp(d, J, linje, h, b):
    """kroppen: en hel, mjuk kurva (kurva) med en enda linje runt om. Färgen tas ur förlagans rena yta (kalla) och fortsätter mjukt dit där något annat låg i vägen; magens ljusa päls (ljus) och skuggan under (under) målas"""
    def rita(P): im = Image.new('L', (b * 2, h * 2)); ImageDraw.Draw(im).polygon([(x * 2, y * 2) for x, y in P], fill=1); return np.asarray(im)[::2, ::2] > 0
    pc = lambda P: [(x * b / 100, y * h / 100) for x, y in P]
    full = spline(d['kurva'], b, h, 60); inne = nd.distance_transform_edt(full); rng = np.random.default_rng(4); brus = lambda *s: (lambda v: v / v.std())(nd.gaussian_filter(rng.normal(0, 1, (h, b)), s * 2 if len(s) == 1 else s))
    vit = nd.binary_opening(J.min(2) > 243, iterations=2); kalla = rita(pc(d['kalla'])) & (inne > 12) & (nd.distance_transform_edt(~vit) > 17); fyll = np.zeros_like(J); tackt = np.zeros((h, b, 1))
    for s in (16, 40, 100, 260):          # nära källan dess egen ton, längre bort allt jämnare
        v = nd.gaussian_filter(kalla.astype(float), s)[..., None]; f = nd.gaussian_filter(J * kalla[..., None], (s, s, 0)) / np.maximum(v, 1e-6); w = (1 - tackt) * np.clip(v / .25, 0, 1) if s < 260 else 1 - tackt; fyll += f * w; tackt += w
    fyll += (brus(1.1) * 1.7 + brus(1.2, 9) * .9)[..., None]
    w = np.clip((nd.distance_transform_edt(kalla) + 5 * brus(5)) / 46, 0, 1); w = (w * w * (3 - 2 * w) * kalla)[..., None]; rgb = fyll * (1 - w) + J * w
    # skuggan under: så långt in från linjen, mest där kanten vetter nedåt
    gy = nd.gaussian_filter(-nd.sobel(nd.gaussian_filter(full.astype(float), 14), 0), 10); gy = np.clip(gy / gy.max(), 0, 1)
    farg, styrka = d['under']; a = styrka * gy * np.clip(1 - (inne + 5 * brus(1.4, 6)) / 74, 0, 1)
    if 'ljus' in d:
        L = rita(pc(d['ljus']['form'])); sd = nd.gaussian_filter(nd.distance_transform_edt(L) - nd.distance_transform_edt(~L), 12) + 3 * brus(2, 7) + 2 * brus(1); l = (np.clip(sd / 24 + .5, 0, 1) * .92)[..., None]; rgb = rgb * (1 - l) + np.array(d['ljus']['farg']) * l
    rgb = rgb * (1 - a[..., None]) + np.array(farg) * a[..., None]
    tj = nd.gaussian_filter(rng.normal(0, 1, (h, b)), 24); bred = 5.4 + 1.3 * tj / tj.std() * .6          # en linje som av en krita: lite tjockare och tunnare, aldrig bruten
    l = (np.clip((bred - inne) / 1.4 + .5, 0, 1) * full * (1 - .16 * np.clip(brus(.9), 0, 2)))[..., None]; return rgb * (1 - l) + np.array(linje) * l, full
def gor(namn):
    S = D[namn]; J = np.asarray(Image.open(H / namn / 'original' / S['forlaga']).convert('RGB')).astype(float); h, b = J.shape[:2]
    yta = (J.min(2) < 236) & (J[..., 2] - J[..., 0] < 14); yta = nd.binary_fill_holes(nd.binary_opening(yta, iterations=2))
    P = lambda poly: np.asarray(ImageDraw.Draw(im := Image.new('L', (b, h))).polygon([(x * b / 100, y * h / 100) for x, y in poly], fill=1) or im) > 0
    mjuk = lambda m, s: nd.gaussian_filter(m.astype(float), s) > .5
    ut, x, rad = [], 40, {}
    for k, d in S['delar'].items():
        if 'kurva' in d: rgb, m = kropp(d, J, S['linje'], h, b)
        else: m = (instangd(J) if d.get('fri') else yta) & P(d['snitt'])
        if 'kurva' not in d: lab, n = nd.label(nd.binary_opening(m, iterations=2)); m = lab == 1 + np.argmax(nd.sum(m, lab, range(1, n + 1)))
        if 'kurva' in d: pass
        elif 'hel' in d:
            m = nd.binary_fill_holes(m); H_ = spline(d['hel'], b, h); nara = nd.binary_dilation(H_, iterations=16); ihop = m | H_
            full = ihop | (nd.binary_closing(np.pad(ihop, 40), nd.generate_binary_structure(2, 1), iterations=22)[40:-40, 40:-40] & nara); full = np.where(nara, mjuk(full, 3), m)          # rundar skarvarna, resten är förlagans egen form
            inne = nd.distance_transform_edt(full); vit = nd.binary_opening(J.min(2) > 243, iterations=2); kalla = nd.binary_erosion(m, iterations=9) & P(d.get('farg', d['snitt'])) & (nd.distance_transform_edt(~vit) > 8); fyll = np.zeros_like(J); tackt = np.zeros((h, b, 1)); rng = np.random.default_rng(4)
            for s in (14, 40, 120, 300):
                v = nd.gaussian_filter(kalla.astype(float), s)[..., None]; f = nd.gaussian_filter(J * kalla[..., None], (s, s, 0)) / np.maximum(v, 1e-6); w = (1 - tackt) * np.clip(v / .2, 0, 1) if s < 300 else 1 - tackt; fyll += f * w; tackt += w
            brus = nd.gaussian_filter(rng.normal(0, 1, (h, b)), 1.1); fyll += (brus / brus.std() * 2)[..., None]
            ny = nd.binary_opening(full & ~nd.binary_erosion(m, iterations=2), iterations=3) | (full & nara & nd.binary_dilation(nd.binary_opening(J.min(2) > d.get('vitt', 243), iterations=1), iterations=4)); till = nd.distance_transform_edt(~ny) if ny.any() else np.full((h, b), 999.)          # det som var dolt, och hur långt dit
            w = np.clip((till - 6) / 26, 0, 1); w = np.where(inne < 11, np.clip((till - 7) / 5, 0, 1), w); w = np.where(m, w * w * (3 - 2 * w), 0)[..., None]; rgb = fyll * (1 - w) + J * w
            l = (np.clip((5 - inne) / 1.4 + .5, 0, 1) * np.clip((13 - till) / 6, 0, 1) * full)[..., None]; rgb = rgb * (1 - l) + np.array(d.get('linje', S['linje'])) * l
            _, (yy, xx) = nd.distance_transform_edt(~nd.binary_erosion(full, iterations=1), return_indices=True); rgb = rgb[yy, xx]; m = full
        else:
            _, (yy, xx) = nd.distance_transform_edt(~nd.binary_erosion(m, iterations=1), return_indices=True); rgb = J[yy, xx]; m = mjuk(m, 1.5)
        ys, xs = np.nonzero(m); r = np.s_[ys.min():ys.max() + 1, xs.min():xs.max() + 1]
        rad[k] = [round(xs.min() / b * 100, 2), round(ys.min() / h * 100, 2), round((np.ptp(xs) + 1) / b * 100, 2), round((np.ptp(ys) + 1) / h * 100, 2)]; ut.append((k, rgb[r], m[r]))
    B = sum(m.shape[1] + 60 for _, _, m in ut) + 40; HO = max(m.shape[0] for _, _, m in ut) + 80; A = np.zeros((HO, B, 3)) + (176, 208, 238); mitt = {}
    for k, rgb, m in ut:
        y = 40; q = np.zeros((HO, B), bool); q[y:y + m.shape[0], x:x + m.shape[1]] = m; A[nd.binary_dilation(q, iterations=12)] = 255; A[q] = np.minimum(rgb[m], [255, 255, 230])          # det krämvita får inte räknas som vit kant
        cy, cx = nd.center_of_mass(q); mitt[k] = [round(cx / B, 4), round(cy / HO, 4)]; x += m.shape[1] + 60
    Image.fromarray(A.clip(0, 255).astype('uint8')).save(H / namn / 'original/ark-forlaga.png', optimize=True); (H / namn / 'original/ark-forlaga.json').write_text(json.dumps({'mitt': mitt, 'ruta': rad}, default=float)); print(namn, 'klar')
for n in sys.argv[1:] or D: gor(n)
