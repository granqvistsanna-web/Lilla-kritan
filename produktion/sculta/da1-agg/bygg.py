# DA-1 ägget (2026-12-20): ett dinoägg, krämvitt med lila prickar som hjältens (#B389C9). Z upp, m. 0,45 m högt (dinon är 1,0).
# Prickarna är en egen del (kan bytas färg). python3 bygg.py && npx -y sculta-3d eval --strict --scene --out agg.glb --render agg.png --view quad agg.sculta
import math, random
r = random.Random(5)
H = 0.45
prof = [(0, 0)]
for j in range(1, 24):
    t = j / 24
    # äggform: bredast en bit under mitten, spetsigare upptill
    rr = 0.34 * math.sqrt(t * (1 - t)) * (1.0 - 0.16 * t)
    prof.append((round(rr, 4), round(H * t, 4)))
prof.append((0, H))
L = ["# genererad av bygg.py",
     'agg = revolve(%s, segs=48) | mat("agg", color=(0.97,0.92,0.82), roughness=1) | unwrap()' % prof]
pr = []
for i in range(9):
    t = r.uniform(0.25, 0.8)
    rr = 0.34 * math.sqrt(t * (1 - t)) * (1.0 - 0.16 * t)
    v = 2 * math.pi * i / 9 + r.uniform(-0.3, 0.3)
    pr.append((rr * 0.9 * math.cos(v), rr * 0.9 * math.sin(v), H * t, r.uniform(0.032, 0.042)))
kedja = "sphere(%.3f, segs=16) | scale(1,1,0.9) | move(%.4f,%.4f,%.4f)" % (pr[0][3], pr[0][0], pr[0][1], pr[0][2])
kedja += "".join(" | add(sphere(%.3f, segs=16) | move(%.4f,%.4f,%.4f))" % (s, x, y, z) for x, y, z, s in pr[1:])
L.append('prickar = %s | mat("prickar", color=(0.70,0.54,0.79), roughness=1) | unwrap()' % kedja)
open("agg.sculta", "w").write("\n".join(L) + "\n")
