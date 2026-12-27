#!/usr/bin/env python3
"""Köpenhamns två dockor (126): python3 dockor/bygg.py [mas svan …]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, punkter.json, prov.jpg. Klippningen och bygget är havets (120, dockor/bygg.py) och Paris (124).
Måtten är i 690-rutor (bilden nedskalad till 690 brett)."""
import sys, json, importlib.util
from pathlib import Path
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage as nd
H = Path(__file__).resolve().parent
sp = importlib.util.spec_from_file_location('P', H.parents[1] / '124-bussen-till-paris/dockor/bygg.py'); P = importlib.util.module_from_spec(sp); sp.loader.exec_module(P)
B, d, karta, stor = P.B, P.d, P.karta, P.stor; B.H = H; Q = 2400 / 690; PUNKTER = {}

# ---- måsen: klippt direkt ur förlagan, där delarna ligger fritt ovanpå varandra. Det som huvudet och vingen täcker av kroppen fylls i, och benet får en bit till uppåt under magen ----
MAS_FLYTT = {'huvud': (-300, 0), 'vinge': (-300, 850), 'kropp': (250, 60), 'ben': (-700, 380)}          # så ligger de på arket (px)
def mas_ark():
    J = stor(H / 'mas/original/forlaga-v2.jpeg').astype(int); mx, mn = J.max(2), J.min(2); b = np.median(J[:40, :40].reshape(-1, 3), 0)
    f = nd.binary_opening(~((mn > 236) & (mx - mn < 14)) & (np.abs(J - b).max(2) >= 16), iterations=3); lab, _ = nd.label(f); vid = lambda x, y: lab == lab[y, x]
    huvud, vinge, ben = vid(800, 300), vid(1400, 600), vid(1242, 1100); k0 = vid(1300, 930); k0 = nd.binary_opening(k0, iterations=9); l2, _ = nd.label(k0); k0 = (l2 == l2[930, 1300]) | (l2 == l2[740, 1980])          # magen och stjärten
    topp = [(716, 566), (722, 470), (770, 385), (860, 322), (960, 298), (1044, 299), (1145, 326), (1300, 372), (1500, 420), (1700, 505), (1868, 660), (1960, 690)]
    pol = Image.new('L', J.shape[1::-1]); ImageDraw.Draw(pol).polygon(topp + [(1960, 780), (1800, 758), (1722, 770), (1600, 815), (1300, 900), (1000, 800), (900, 610), (760, 600)], fill=1); kropp = nd.binary_fill_holes(k0 | (np.asarray(pol) > 0))
    K = J.copy(); inre = nd.binary_erosion(k0, iterations=14); _, (yy, xx) = nd.distance_transform_edt(~inre, return_indices=True); dolt = kropp & ~k0 | nd.binary_erosion(kropp, iterations=26) & ~nd.binary_erosion(k0, iterations=7); K[dolt] = np.stack([nd.gaussian_filter(K[yy, xx][..., c].astype(float), 9) for c in range(3)], -1)[dolt]
    I = Image.fromarray(K.astype(np.uint8)); kant = tuple(int(v) for v in np.median(J[600:760, 712:718][mn[600:760, 712:718] < 215], 0)); ImageDraw.Draw(I).line(topp, fill=kant, width=12, joint='curve'); K = np.asarray(I).astype(int)
    L = J.copy(); y0 = np.nonzero(ben.any(1))[0][0] + 22; ben = ben.copy(); L[y0 - 120:y0] = J[y0]; ben[y0 - 120:y0] = ben[y0]; ben[:y0 - 120] = False
    A = np.full((1792, 2400, 3), (70, 120, 230), np.uint8)
    for n, m, src in (('huvud', huvud, J), ('vinge', vinge, J), ('kropp', kropp, K), ('ben', ben, L)):
        m = nd.binary_fill_holes(nd.binary_closing(m, iterations=5)); ys, xs = np.nonzero(m); dx, dy = MAS_FLYTT[n]; A[ys + dy, xs + dx] = src[ys, xs]
    A = P.gradde(A); Image.fromarray(A).save(H / 'mas/dockark.png'); return A
def mas():
    k = 1.55; X = karta(k, (350, 195))
    def bit(n, mitt, fast, plats=None, **q):
        dx, dy = (v / Q for v in MAS_FLYTT[n.removesuffix('-bort')]); p = plats or fast; return d(mitt[0] / Q + dx, mitt[1] / Q + dy, (fast[0] / Q + dx, fast[1] / Q + dy), X(p[0] / Q, p[1] / Q), k, bit=n.removesuffix('-bort'), **q)
    D = {'ben-bort': bit('ben-bort', (1165, 1090), (1242, 940), (1102, 930), mork=.84), 'ben': bit('ben', (1165, 1090), (1242, 940)), 'kropp': bit('kropp', (1300, 640), (1300, 640)), 'huvud': bit('huvud', (690, 310), (800, 340)), 'vinge': bit('vinge', (1440, 576), (1120, 480))}
    PUNKTER['mas'] = dict(fot=X(1175 / Q, 1262 / Q), hoft=X(1242 / Q, 940 / Q))
    return D, dict(lager=list(D), kant=4, sjalvkant={'ben-bort': ['kropp', 'ben'], 'ben': ['kropp', 'ben-bort'], 'kropp': ['ben', 'ben-bort', 'huvud', 'vinge'], 'huvud': ['kropp', 'vinge'], 'vinge': ['kropp', 'huvud']},
        ansikte=dict(pa='huvud', oga=[.5, .36, .062], kind=[.62, .62, .075]), poser=[{}, {'huvud': -15, 'ben': -18, 'ben-bort': 18}, {'huvud': -42, 'bl': 0}])
B.ark = lambda n: globals()[n + '_ark']()
_et = B.etiketter; B.etiketter = lambda J, n: _et(np.minimum(J, 220), n) if J[4, 4, 2] == 230 else _et(J, n)          # måsens ark har blå botten: allt som inte är blått är bitar
if __name__ == '__main__':
    for n in sys.argv[1:] or ('mas', 'svan'): setattr(B, n, globals()[n]); B.bygg(n); (H / n / 'punkter.json').write_text(json.dumps({a: [round(v, 1) for v in p] if isinstance(p[0], float) else p for a, p in PUNKTER[n].items()}) + '\n')
