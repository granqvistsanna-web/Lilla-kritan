# Öron- och svansben för nallen, som katt-ben.py men för runda öron uppe i hörnen och en kort tofs till svans.
# Kör: node katt/katt-diag.mjs diag.json figur=nalle (sidan serverad på 8813), sedan python3 nalle/nalle-ben.py diag.json nalle/nalle-ben.json
import json, sys, heapq, numpy as np
d = json.load(open(sys.argv[1])); V = np.array(d['V']); I = np.array(d['index']).reshape(-1, 3); n = len(V)
key = {}; rep = np.zeros(n, int)
for i, p in enumerate(np.round(V, 4)): rep[i] = key.setdefault(tuple(p), i)
adj = {}
for tri in I:
    a, b, c = rep[tri]
    for u, v in ((a, b), (b, c), (c, a)):
        if u != v: w = float(np.linalg.norm(V[u] - V[v])); adj.setdefault(u, []).append((v, w)); adj.setdefault(v, []).append((u, w))
def dij(src, lim):
    D = {src: 0.0}; h = [(0, src)]
    while h:
        dd, u = heapq.heappop(h)
        if dd > D[u]: continue
        for v, w in adj.get(u, []):
            if dd + w < D.get(v, 9) and dd + w < lim: D[v] = dd + w; heapq.heappush(h, (D[v], v))
    return np.array([D.get(rep[i], np.inf) for i in range(n)])
ss = lambda e0, e1, x: (lambda t: t * t * (3 - 2 * t))(np.clip((x - e0) / (e1 - e0), 0, 1))
band = lambda D, a, b: V[(D >= a) & (D < b)].mean(0).round(4).tolist()
ben, vikt = [], {}
for side, namn in [(1, 'oraV'), (-1, 'oraH')]:   # örat: punkten längst ut snett uppåt i hörnet
    c = np.where((V[:, 0] * side > 0.1) & (V[:, 1] > 0.78))[0]; s = V[c, 0] * side + V[c, 1]
    D = dij(rep[c[np.argmax(s)]], 0.15); D[V[:, 1] < 0.76] = np.inf
    ben.append(dict(namn=namn, foralder='Head', p=band(D, 0.065, 0.08), spets=band(D, 0, 0.015)))
    w = 1 - ss(0.05, 0.09, D)
    for i in np.where(w > 0.001)[0]: vikt[int(i)] = [namn, round(float(w[i]), 3), 'Head', round(float(1 - w[i]), 3)]
# svansen: tofsen längst bak (minsta z) under 30 cm
c = np.where(V[:, 1] < 0.3)[0]; D = dij(rep[c[np.argmin(V[c, 2])]], 0.15)
L, mid = [0.06, 0.04, 0.025, 0.01], [0.05, 0.035, 0.018, 0.005]
for k, dk in enumerate(L): ben.append(dict(namn=f'svans{k}', foralder='Hips' if k == 0 else f'svans{k-1}', p=band(D, dk - 0.005, dk + 0.005)))
ben[-1]['spets'] = band(D, 0, 0.004)
for i in np.where(D < 0.09)[0]:
    x = D[i]
    if x >= 0.06: w = 1 - ss(0.06, 0.09, x); vikt[int(i)] = ['svans0', round(float(w), 3), 'Hips', round(float(1 - w), 3)]
    elif x >= mid[0]: vikt[int(i)] = ['svans0', 1.0, 'Hips', 0.0]
    elif x < mid[3]: vikt[int(i)] = ['svans3', 1.0, 'Hips', 0.0]
    else:
        k = next(k for k in range(3) if mid[k + 1] <= x < mid[k]); f = (mid[k] - x) / (mid[k] - mid[k + 1])
        vikt[int(i)] = [f'svans{k}', round(1 - f, 3), f'svans{k+1}', round(f, 3)]
json.dump(dict(om='Öron- och svansben för nallen (nalle-ben.py). p i bindrummet. vikter: hörn → [ben, vikt, ben, vikt].', ben=ben, vikter=vikt), open(sys.argv[2], 'w'))
print(len(vikt), 'hörn,', [(b['namn'], b['p']) for b in ben])
