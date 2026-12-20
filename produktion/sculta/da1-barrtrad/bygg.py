# DA-1 barrträd (2026-12-20): ett förhistoriskt barrträd för variation i mellanplanet. Fyra mjuka, hängande våningar med vågig
# kant som sitter förskjutna längs en stam som lutar lite (organiskt, inte en julgran), mörkast nederst, på en kort stam med rotfot. Z upp, m. Ca 7 m högt (högre än kottepalmen).
# python3 bygg.py && npx -y sculta-3d eval --strict --scene --out barrtrad.glb --render barrtrad.png --view quad barrtrad.sculta
import math, random
r = random.Random(11)
L = ["# genererad av bygg.py"]
L.append('stam = revolve([(0,0),(0.55,0),(0.4,0.1),(0.3,0.4),(0.26,1.6),(0.2,3.0),(0,3.0)], segs=32) | deform("bend", axis=z, angle=6) | mat("stam", color=(0.72,0.56,0.42), roughness=1) | unwrap()')
toner = [(0.18, 0.44, 0.38), (0.22, 0.50, 0.42), (0.27, 0.57, 0.46), (0.33, 0.63, 0.49)]
# våning: (bas-z, höjd, radie)
vaningar = [(1.3, 2.3, 1.85), (2.7, 2.0, 1.5), (3.9, 1.8, 1.12), (5.0, 1.9, 0.75)]
for i, (z0, h, rad) in enumerate(vaningar):
    prof = [(0, 0)]
    for j in range(13):
        s = j / 12
        # undersidan svagt uppåtböjd, sedan en mjuk konkav kon mot spetsen
        rr = rad * (1 - s) ** 1.5 * (1 + 0.28 * math.sin(s * math.pi))
        prof.append((round(max(rr, 0.0), 3), round(-0.25 * (1 - s) ** 3 + 0.25 + h * s ** 1.15, 3)))
    prof[-1] = (0, prof[-1][1])
    prof[0] = (0, 0.25)
    prof.insert(1, (round(rad * 0.75, 3), 0.12))
    dx, dy = 0.06 * i * i + r.uniform(-0.1, 0.1), r.uniform(-0.12, 0.12)   # stammen lutar åt +x uppåt
    L.append('vaning%d = revolve(%s, segs=40) | scale(1,%.2f,1) | rot(%.1f,%.1f,%.1f) | deform("bend", axis=z, angle=%.1f) | move(%.3f,%.3f,%.2f) | mat("barr%d", color=%s, roughness=1) | unwrap()'
             % (i, prof, r.uniform(0.82, 0.95), r.uniform(-6, 6), r.uniform(-6, 6), r.uniform(0, 90), 6 + 5 * i, dx, dy, z0, i, toner[i]))
open("barrtrad.sculta", "w").write("\n".join(L) + "\n")
