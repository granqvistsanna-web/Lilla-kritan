# DA-1 barrträd (2026-12-20, v2 efter Sanna "work more on trees"): ett förhistoriskt barrträd för variation i mellanplanet.
# Fem mjuka, rundade våningar med vågig fåll (sedda uppifrån som en blomma), på en rak stam, med ojämn handritad fåll,
# rund topp, mörkast nederst. Stam med rotfot. Z upp, m. Ca 7 m högt (högre än kottepalmen).
# python3 bygg.py && npx -y sculta-3d eval --strict --scene --out barrtrad.glb --render barrtrad.png --view quad barrtrad.sculta
import math, random
r = random.Random(11)
L = ["# genererad av bygg.py"]
L.append('stam = revolve([(0,0),(0.6,0),(0.42,0.1),(0.32,0.45),(0.27,1.6),(0.21,3.2),(0,3.2)], segs=32) | mat("stam", color=(0.72,0.56,0.42), roughness=1) | unwrap()')
toner = [(0.27, 0.54, 0.45), (0.31, 0.59, 0.47), (0.35, 0.64, 0.50), (0.40, 0.69, 0.53), (0.45, 0.73, 0.56)]
# våning: (bas-z, höjd, radie, antal vågor i fållen)
vaningar = [(1.25, 1.9, 1.95, 9), (2.35, 1.75, 1.6, 8), (3.35, 1.6, 1.28, 7), (4.25, 1.45, 0.95, 6), (5.05, 0.95, 0.7, 5)]
N = 40
for i, (z0, h, rad, vagor) in enumerate(vaningar):
    fas, fas2, bucka = r.uniform(0, 6.28), r.uniform(0, 6.28), r.uniform(0, 6.28)
    amp0 = r.uniform(0.08, 0.15)
    sek = []
    # (s, radiefaktor): undersida in mot stammen, fållen, sedan en mjuk kupolig kon upp till en rund topp
    # mjukt kupig: f = (1 - s^2.2)^0.6 · (1 - 0.3 s), tät mot toppen så att den blir rund
    prof = [(0.0, 0.35), (0.06, 1.0)] + [(0.06 + 0.94 * u, (1 - u ** 2.2) ** 0.6 * (1 - 0.3 * u) * 0.97) for u in [j / 16 for j in range(1, 16)]] + [(0.995, 0.06)]
    for s, f in prof:
        amp = amp0 * max(0.0, 1 - s * 1.5)           # vågorna syns mest i fållen
        pts = []
        for k in range(N):
            v = 2 * math.pi * k / N
            # två vågor ovanpå varandra och en mjuk buckla åt ett håll: ojämn, handritad fåll
            w = 1 + amp * (math.cos(vagor * v + fas) * 0.7 + 0.45 * math.cos((vagor + 3) * v + fas2)) + 0.06 * math.cos(v - bucka) * (1 - s)
            pts.append("(%.3f,%.3f)" % (rad * f * w * math.cos(v), rad * f * w * math.sin(v) * 0.92))
        sek.append("(%.3f,[%s])" % (h * s - 0.08 * (1 - s) ** 6, ", ".join(pts)))
    # rak, inte sned (Sanna: "gran looks still to sne"): ingen lutning, bara en liten skevhet i en lattice så att våningen inte är perfekt
    b = rad * 1.2; j = lambda: r.uniform(-0.06, 0.06) * rad
    hs = h + 0.1
    kors = [(-b + j(), -b + j(), -0.1), (b + j(), -b + j(), -0.1), (-b + j(), b + j(), -0.1), (b + j(), b + j(), -0.1),
            (-b * 0.9 + j(), -b * 0.9 + j(), hs), (b * 0.9 + j(), -b * 0.9 + j(), hs), (-b * 0.9 + j(), b * 0.9 + j(), hs), (b * 0.9 + j(), b * 0.9 + j(), hs)]
    kors = [(round(x, 3), round(y, 3), round(z, 3)) for x, y, z in kors]
    L.append('vaning%d = loft([%s]) | deform("lattice", corners=%s) | rot(0,0,%.1f) | move(0,0,%.2f) | smooth(70) | mat("barr%d", color=%s, roughness=1) | unwrap()'
             % (i, ", ".join(sek), kors, r.uniform(0, 360), z0, i, toner[i]))
open("barrtrad.sculta", "w").write("\n".join(L) + "\n")
