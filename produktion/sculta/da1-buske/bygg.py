# DA-1 bärbuske (2026-12-20, Sanna "create 3d bush"): den stora bärbusken i 101 rad 05, som de små äter ur och mamma står bakom.
# Samma mjuka bilderboksstil som ginkgon: oregelbundna, tillplattade lövmassor (loft med mjukt ojämn kontur och naggad kant)
# som bildar en låg kulle, ljusare upptill, och klasar av röda bär på utsidan. Inga enskilda blad. Z upp, m. Ca 1,6 m hög, 2,6 m bred.
# python3 bygg.py && npx -y sculta-3d eval --strict --scene --out buske.glb --render buske.png --view quad buske.sculta
import math, random
r = random.Random(11)
L = ["# genererad av bygg.py"]

def massa(namn, x, y, z, rx, ry, rz, ton, farg):
    a, b, c, d = (r.uniform(0, 6.28) for _ in range(4))
    nag = r.randint(9, 13)
    sek = []
    M = 16
    for j in range(M + 1):
        u = -1 + 2 * j / M
        k = max(math.sqrt(max(1 - u * u, 0)) ** 0.85, 0.05)
        kant = max(0.0, 1 - abs(u + 0.1) * 2.0)
        pts = []
        for i in range(36):
            v = 2 * math.pi * i / 36
            w = 1 + 0.09 * math.cos(2 * v + a) + 0.06 * math.cos(3 * v + b + u) + 0.05 * kant * math.cos(nag * v + c) + 0.04 * math.cos(v + d) * u
            pts.append("(%.3f,%.3f)" % (rx * k * w * math.cos(v), ry * k * w * math.sin(v)))
        zz = rz * u * (1.0 if u > 0 else 0.7)
        sek.append("(%.3f,[%s])" % (zz, ", ".join(pts)))
    L.append('%s = loft([%s]) | smooth(80) | move(%.3f,%.3f,%.3f) | mat("buske_%d", color=%s, roughness=1) | unwrap()' % (namn, ", ".join(sek), x, y, z, ton, farg))

toner = [(0.46, 0.68, 0.42), (0.54, 0.75, 0.46), (0.63, 0.82, 0.51)]
# (x, y, z mitt, rx, ry, rz, ton): nedre ring av massor, en mellanvåning och en topp, så att busken blir en rund kulle
massor = [(-0.85, 0.05, 0.45, 0.62, 0.55, 0.45, 0), (0.85, -0.05, 0.45, 0.62, 0.55, 0.45, 0), (0.0, -0.45, 0.42, 0.7, 0.5, 0.42, 0),
          (0.05, 0.5, 0.45, 0.7, 0.5, 0.42, 0), (-0.45, -0.2, 0.85, 0.6, 0.55, 0.42, 1), (0.5, 0.15, 0.88, 0.6, 0.55, 0.42, 1),
          (-0.3, 0.4, 0.9, 0.55, 0.5, 0.4, 1), (0.05, -0.05, 1.22, 0.6, 0.55, 0.38, 2)]
klot = []
for k, (x, y, z, rx, ry, rz, ton) in enumerate(massor):
    rx *= r.uniform(0.95, 1.08)
    z -= 0.15                                   # nedersta massorna når marken
    massa("massa%d" % k, x, y, z, rx, ry, rz, ton, toner[ton])
    klot.append((x, y, z, rx, ry, rz))

# bären: klasar om 3–5 bär på massornas ovan- och utsida (inte inne i en annan massa)
def inne(p, utom):
    for i, (x, y, z, rx, ry, rz) in enumerate(klot):
        if i == utom: continue
        if ((p[0] - x) / rx) ** 2 + ((p[1] - y) / ry) ** 2 + ((p[2] - z) / rz) ** 2 < 0.9: return True
    return False
bar = []
for f in range(30):
    for _ in range(40):
        i = r.randrange(len(klot)); x, y, z, rx, ry, rz = klot[i]
        th, ph = r.uniform(0, 6.28), r.uniform(0.2, 1.55)
        p = (x + 0.97 * rx * math.sin(ph) * math.cos(th), y + 0.97 * ry * math.sin(ph) * math.sin(th), z + 0.97 * rz * math.cos(ph))
        if p[2] > 0.12 and not inne(p, i): break
    for _ in range(r.randint(3, 5)):
        bar.append((p[0] + r.uniform(-0.06, 0.06), p[1] + r.uniform(-0.06, 0.06), p[2] + r.uniform(-0.03, 0.05), r.uniform(0.032, 0.045)))
s = " | ".join(["sphere(%.3f, segs=12, rings=8) | move(%.3f,%.3f,%.3f)" % (bar[0][3], *bar[0][:3])] + ["add(sphere(%.3f, segs=12, rings=8) | move(%.3f,%.3f,%.3f))" % (q[3], *q[:3]) for q in bar[1:]])
L.append('bar = %s | mat("bar", color=(0.86,0.24,0.27), roughness=1) | unwrap()' % s)
open("buske.sculta", "w").write("\n".join(L) + "\n")
print(len(bar), "bär")
