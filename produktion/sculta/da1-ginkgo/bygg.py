# DA-1 ginkgo (2026-12-20, v4 efter Sanna "the leaf tree looks just to video game", "less stiff 3d assets"):
# en mjuk, målad ginkgo som i en bilderbok: stam som svänger lite, grenar som syns mellan lövmassorna, och sju
# oregelbundna, tillplattade lövmassor i våningar (ginkgon växer i våningar). Massorna är lofter med mjukt ojämn kontur och
# en mjukt naggad kant (som solfjäderbladens rundade kanter på avstånd), inga perfekta kulor och inga enskilda blad.
# Gulgrönt, ljusare upptill. Z upp, m. Ca 6,5 m högt.
# python3 bygg.py && npx -y sculta-3d eval --strict --scene --out ginkgo.glb --render ginkgo.png --view quad ginkgo.sculta
import math, random
r = random.Random(29)
L = ["# genererad av bygg.py"]
STAM = 'mat("stam", color=(0.70,0.55,0.42), roughness=1)'
vag = [(0, 0, 0), (0.08, 0.02, 1.6), (-0.06, -0.02, 3.2), (0.05, 0.03, 4.8)]
L.append('stam = revolve([(0,0),(0.5,0),(0.36,0.1),(0.26,0.4),(0.22,2.0),(0.17,3.6),(0.11,4.8),(0,4.8)], segs=32) | deform("curve", path=bezier(%s), axis=z) | %s | unwrap()' % (vag, STAM))

def massa(namn, x, y, z, rx, ry, rz, ton, farg):
    """oregelbunden tillplattad lövmassa: loft längs z, kontur med mjuka bucklor och en naggad kant runt mitten"""
    a, b, c, d = (r.uniform(0, 6.28) for _ in range(4))
    nag = r.randint(9, 13)
    sek = []
    M = 18
    for j in range(M + 1):
        u = -1 + 2 * j / M
        k = math.sqrt(max(1 - u * u, 0)) ** 0.9
        k = max(k, 0.05)
        kant = max(0.0, 1 - abs(u + 0.15) * 2.2)          # naggningen syns mest strax under mitten
        pts = []
        for i in range(36):
            v = 2 * math.pi * i / 36
            w = 1 + 0.08 * math.cos(2 * v + a) + 0.06 * math.cos(3 * v + b + u) + 0.05 * kant * math.cos(nag * v + c) + 0.04 * math.cos(v + d) * u
            pts.append("(%.3f,%.3f)" % (rx * k * w * math.cos(v), ry * k * w * math.sin(v)))
        zz = rz * u * (1.0 if u > 0 else 0.75)            # platt undersida, rundad ovansida
        sek.append("(%.3f,[%s])" % (zz, ", ".join(pts)))
    return '%s = loft([%s]) | smooth(80) | move(%.3f,%.3f,%.3f) | mat("krona_%d", color=%s, roughness=1) | unwrap()' % (namn, ", ".join(sek), x, y, z, ton, farg)

toner = [(0.58, 0.73, 0.38), (0.64, 0.78, 0.42), (0.71, 0.83, 0.47)]
# lövmassor: (vinkel, ut, z, rx, rz, ton) i tre våningar + topp
massor = [(20, 1.05, 3.75, 1.15, 0.5, 0), (150, 1.0, 3.9, 1.1, 0.48, 0), (265, 0.95, 3.7, 1.05, 0.46, 0),
          (85, 0.8, 4.55, 1.0, 0.5, 1), (215, 0.85, 4.7, 0.95, 0.48, 1), (330, 0.7, 4.85, 0.9, 0.46, 1),
          (40, 0.15, 5.55, 0.95, 0.6, 2)]
grenar = []
for k, (v, ut, z, rx, rz, ton) in enumerate(massor):
    x, y = ut * math.cos(math.radians(v)), ut * math.sin(math.radians(v))
    L.append(massa("massa%d" % k, x, y, z, rx * r.uniform(0.95, 1.1), rx * r.uniform(0.8, 0.95), rz, ton, toner[ton]))
    if ut > 0.3:
        z0 = z - 1.1
        grenar.append("tube([(0,0,%.2f),(%.3f,%.3f,%.3f),(%.3f,%.3f,%.3f)], r=0.075)" % (z0, x * 0.55, y * 0.55, z0 + 0.65, x * 0.9, y * 0.9, z - 0.15))
L.insert(2, "grenar = %s%s | %s | unwrap()" % (grenar[0], "".join(" | add(%s)" % g for g in grenar[1:]), STAM))
open("ginkgo.sculta", "w").write("\n".join(L) + "\n")
