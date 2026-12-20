# DA-1 ägget (2026-12-20): ett dinoägg, krämvitt med lila prickar som hjältens (#B389C9). Z upp, m. 0,45 m högt (dinon är 1,0).
# Prickarna är en egen del (kan bytas färg). python3 bygg.py && npx -y sculta-3d eval --strict --scene --out agg.glb --render agg.png --view quad agg.sculta
import math, random
r = random.Random(5)
H = 0.45
prof = [(0, 0)]
for j in range(1, 32):
    t = 0.5 - 0.5 * math.cos(math.pi * j / 32)   # tätare mot ändarna, så att topp och botten blir runda
    # äggform: bredast en bit under mitten, spetsigare upptill
    rr = 0.34 * math.sqrt(t * (1 - t)) * (1.0 - 0.16 * t)
    prof.append((round(rr, 4), round(H * t, 4)))
prof.append((0, H))
L = ["# genererad av bygg.py",
     'agg = revolve(%s, segs=48) | mat("agg", color=(0.97,0.92,0.82), roughness=1) | unwrap()' % prof]
# prickarna (Sanna 20/12: "eggs dot look odd"): platta målade fläckar i stället för kulor. Varje fläck är ett tunt skal
# som följer äggets yta (ägget 1,2 % större, snittat med en kula vid ytan), olika stora, fler upptill, lite ovala.
pr = []
for i in range(16):
    t = r.uniform(0.3, 0.88) ** 0.8
    rr = 0.34 * math.sqrt(t * (1 - t)) * (1.0 - 0.16 * t)
    v = 2 * math.pi * i / 16 * 2.618 + r.uniform(-0.3, 0.3)
    pr.append((rr * math.cos(v), rr * math.sin(v), H * t, r.uniform(0.014, 0.034) * (1.25 if i % 5 == 0 else 1)))
L.append("_skal = revolve(%s, segs=48) | scale(1.012,1.012,1.006) | move(0,0,-0.0013)" % prof)
fl = " | add(".join(["_skal | intersect(sphere(%.4f, segs=20) | scale(1,1,1.25) | move(%.4f,%.4f,%.4f))" % (s_, x, y, z) for x, y, z, s_ in pr[:1]])
fl += "".join(" | add(_skal | intersect(sphere(%.4f, segs=20) | scale(1,1,1.25) | move(%.4f,%.4f,%.4f)))" % (s_, x, y, z) for x, y, z, s_ in pr[1:])
L.append('prickar = %s | mat("prickar", color=(0.70,0.54,0.79), roughness=1) | unwrap()' % fl)
open("agg.sculta", "w").write("\n".join(L) + "\n")
