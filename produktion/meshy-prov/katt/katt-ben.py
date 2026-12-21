# Öron- och svansben för katten (Sanna 20/12: "Bones in ears and tail").
# Kör: node katt-diag.mjs diag.json (sidan måste serveras, t.ex. repo-node på 8813), sedan python3 katt-ben.py diag.json
# Räknar avståndet längs ytan (Dijkstra på den svetsade ytan) från öronens och svansens spetsar och skriver katt-ben.json.
import json, sys, heapq, numpy as np
d = json.load(open(sys.argv[1])); V = np.array(d['V']); I = np.array(d['index']).reshape(-1, 3); n = len(V)
key = {}; rep = np.zeros(n, int)
for i, p in enumerate(np.round(V, 4)): rep[i] = key.setdefault(tuple(p), i)   # svetsa sömmarna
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
for side, namn in [(1, 'oraV'), (-1, 'oraH')]:   # öronen: spetsen är högsta punkten på var sida
    c = np.where((V[:, 0] * side > 0.05) & (V[:, 1] > 0.9))[0]; D = dij(rep[c[np.argmax(V[c, 1])]], 0.2); D[V[:, 1] < 0.8] = np.inf
    ben.append(dict(namn=namn, foralder='Head', p=band(D, 0.10, 0.12), spets=band(D, 0, 0.02)))
    w = 1 - ss(0.08, 0.14, D)
    for i in np.where(w > 0.001)[0]: vikt[int(i)] = [namn, round(float(w[i]), 3), 'Head', round(float(1 - w[i]), 3)]
# svansen: övre änden bakom kroppen till höger (x > 0.18, z < -0.09), 32 cm till roten
c = np.where((V[:, 2] < -0.09) & (V[:, 1] > 0.3) & (V[:, 1] < 0.45) & (V[:, 0] > 0.18))[0]; D = dij(rep[c[np.argmax(V[c, 1])]], 0.5)
L, mid = [0.32, 0.22, 0.12, 0.04], [0.27, 0.17, 0.08, 0.02]
for k, dk in enumerate(L): ben.append(dict(namn=f'svans{k}', foralder='Hips' if k == 0 else f'svans{k-1}', p=band(D, dk - 0.01, dk + 0.01)))
ben[-1]['spets'] = band(D, 0, 0.015)
for i in np.where(D < 0.40)[0]:
    x = D[i]
    if x >= 0.32:
        if V[i, 2] > -0.04: continue   # bara baksidan blandas in i höften, inte låret
        w = 1 - ss(0.32, 0.40, x); vikt[int(i)] = ['svans0', round(float(w), 3), 'Hips', round(float(1 - w), 3)]
    elif x >= mid[0]: vikt[int(i)] = ['svans0', 1.0, 'Hips', 0.0]
    elif x < mid[3]: vikt[int(i)] = ['svans3', 1.0, 'Hips', 0.0]
    else:
        k = next(k for k in range(3) if mid[k + 1] <= x < mid[k]); f = (mid[k] - x) / (mid[k] - mid[k + 1])
        vikt[int(i)] = [f'svans{k}', round(1 - f, 3), f'svans{k+1}', round(f, 3)]
json.dump(dict(om='Öron- och svansben för katten, räknade längs ytan från spetsarna (katt-ben.py). p i bindrummet. vikter: hörn → [ben, vikt, ben, vikt].', ben=ben, vikter=vikt), open(sys.argv[2] if len(sys.argv) > 2 else 'katt-ben.json', 'w'))
print(len(vikt), 'hörn,', len(ben), 'ben')
