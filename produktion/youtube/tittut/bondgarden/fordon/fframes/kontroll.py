#!/usr/bin/env python3
"""Inget går genom något: fordonens fotavtryck mot tornet, sandhögen, hinken, plankan och varandra, varje bildruta.
   SPAR=/tmp/spar.json <binären> timeline > /dev/null && python3 kontroll.py /tmp/spar.json
   Måtten är sandladan.js (GOM, klossarna, högen, hinken) och fordonens lådor ur GLB:erna (fronten mot +x). Skriver varje krock som
   ett tidsspann med största djup i cm; under 1 cm är beröring (knuffen bakom tornet), mer är fel. Slutar med 1 om något är över 1 cm."""
import json, math, sys
D = json.load(open(sys.argv[1])); FPS = D['fps']
NAMN = ['traktor', 'gravskopa', 'lastbil']
LADA = {'traktor': (-0.143, 0.125, 0.074), 'gravskopa': (-0.14, 0.231, 0.069), 'lastbil': (-0.176, 0.15, 0.068)}   # x bak, x fram, halv bredd
TORN, HOG, HINK = (-0.52, -0.3), (0.06, 0.14), (0.62, -0.26)

def rekt(cx, cz, x0, x1, w, h):   # hörnen på en låda vriden h runt y (lokalt +x → (cos h, −sin h))
    c, s = math.cos(h), math.sin(h)
    return [(cx + lx * c + lz * s, cz - lx * s + lz * c) for lx, lz in ((x0, -w), (x1, -w), (x1, w), (x0, w))]
def sat(a, b):   # hur djupt två konvexa månghörningar går in i varandra (0 = isär)
    djup = 9.
    for p in (a, b):
        for i in range(len(p)):
            ex, ez = p[(i + 1) % len(p)][0] - p[i][0], p[(i + 1) % len(p)][1] - p[i][1]; l = math.hypot(ex, ez); nx, nz = -ez / l, ex / l
            pa, pb = [x * nx + z * nz for x, z in a], [x * nx + z * nz for x, z in b]
            d = min(max(pa), max(pb)) - max(min(pa), min(pb))
            if d <= 0: return 0.
            djup = min(djup, d)
    return djup
def ellips(cx, cz, rx, rz, n=24): return [(cx + rx * math.cos(i * 2 * math.pi / n), cz + rz * math.sin(i * 2 * math.pi / n)) for i in range(n)]

SAKER = {
    'fyrkanten': rekt(TORN[0], TORN[1] - 0.07, -0.18, 0.18, 0.07, 0),
    'trekanten': rekt(TORN[0] - 0.27, TORN[1] + 0.06 - 0.07, -0.1, 0.1, 0.07, 0.25),
    'sandhögen': ellips(HOG[0], HOG[1], 0.36, 0.26),
    'hinken': rekt(HINK[0], HINK[1], -0.17, 0.17, 0.15, 0.25),
    'plankan': [(-5, -0.9), (5, -0.9), (5, -0.745), (-5, -0.745)],
    'lilla högen v': ellips(-1.6, -0.5, 0.09, 0.072), 'lilla högen h': ellips(1.65, -0.2, 0.08, 0.064),
}
CIRKEL = rekt(TORN[0] + 0.10, TORN[1] + 0.21, -0.1, 0.1, 0.07, 0)   # den gula cirkeln där den stannat (trilla: p_2)
fel = {}
n = len(D['fordon'][0])
for i in range(n):
    t = i / FPS
    lador = {}
    for namn, sp in zip(NAMN, D['fordon']):
        x, z, y, h = sp[i]
        if abs(x) < 1.4: lador[namn] = (rekt(x, z, *LADA[namn], h), y)   # längre ut än 1,4 m syns det inte i någon vy
    for namn, (lada, y) in lador.items():
        for sak, form in list(SAKER.items()) + ([('cirkeln', CIRKEL)] if t > D['trill'] + 2.5 else []):
            if namn == 'lastbil' and sak == 'hinken' and (y > 0.001 or abs(D['fordon'][2][i][1] - (HINK[1] - 0.03)) < 0.003): continue   # i hinken, och rakt in eller ut genom öppningen
            d = sat(lada, form)
            if d > 0: fel.setdefault((namn, sak), []).append((t, d))
    ns = list(lador)
    for a in range(len(ns)):
        for b in range(a + 1, len(ns)):
            d = sat(lador[ns[a]][0], lador[ns[b]][0])
            if d > 0: fel.setdefault((ns[a], ns[b]), []).append((t, d))
varst = 0.
for (a, b), tr in sorted(fel.items(), key=lambda kv: kv[1][0][0]):
    spann, start, forra, djup = [], tr[0][0], tr[0][0], 0.
    for t, d in tr + [(1e9, 0.)]:
        if t - forra > 0.2: spann.append((start, forra, djup)); start, djup = t, 0.
        forra, djup = t, max(djup, d)
    for s0, s1, d in spann: print(f'{a:10s} i {b:14s} {s0:7.2f}–{s1:7.2f} s  {d * 100:4.1f} cm'); varst = max(varst, d)
# och ingen vänder på stället: riktningen ändras bara när fordonet rullar (hopp, där fordonet flyttas gömt, räknas inte)
for namn, sp in zip(NAMN, D['fordon']):
    for i in range(1, n):
        dh = abs((sp[i][3] - sp[i - 1][3] + math.pi) % (2 * math.pi) - math.pi); d = math.hypot(sp[i][0] - sp[i - 1][0], sp[i][1] - sp[i - 1][1])
        if 0.12 < dh < 3.0 and d < 0.004 and abs(sp[i][0]) < 1.4: print(f'{namn:10s} vänder på stället {i / FPS:7.2f} s  {math.degrees(dh):3.0f}° på en bildruta'); varst = 1.
print('inget går genom något' if varst <= 0.01 else f'FEL: {varst * 100:.1f} cm')
sys.exit(varst > 0.01)
