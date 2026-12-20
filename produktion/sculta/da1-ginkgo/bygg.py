# DA-1 ginkgo (2026-12-20): ett ginkgoträd för variation. Rak stam, en mjuk oregelbunden krona av puffar i gulgrönt
# och en frans av små solfjäderblad (ginkgobladets form med skåran) runt kanten. Z upp, m. Ca 6 m högt.
# python3 bygg.py && npx -y sculta-3d eval --strict --scene --out ginkgo.glb --render ginkgo.png --view quad ginkgo.sculta
import math, random
r = random.Random(23)
L = ["# genererad av bygg.py"]
STAM = 'mat("stam", color=(0.70,0.55,0.42), roughness=1)'
L.append('stam = revolve([(0,0),(0.5,0),(0.36,0.1),(0.26,0.4),(0.22,2.0),(0.17,3.6),(0.12,4.6),(0,4.6)], segs=32) | %s | unwrap()' % STAM)
L.append('grenar = tube([(0,0,2.6),(0.5,0.1,3.3),(0.8,0.15,3.8)], r=0.09) | add(tube([(0,0,3.0),(-0.55,-0.15,3.7),(-0.75,-0.2,4.0)], r=0.08)) | add(tube([(0,0,3.4),(0.1,0.55,4.1),(0.1,0.7,4.3)], r=0.07)) | %s | unwrap()' % STAM)

def solfjader(rad):
    """ginkgoblad i planet: solfjäder 110° med en mjuk skåra i mitten och en kort stjälk mot origo"""
    pts = [(0.0, 0.0)]
    for i in range(15):
        v = math.radians(-55 + 110 * i / 14)
        skara = 1 - 0.22 * math.exp(-((v) / 0.12) ** 2)
        rr = rad * skara * (1 + 0.04 * math.sin(i * 1.7))
        pts.append((rr * math.sin(v), 0.25 * rad + rr * math.cos(v)))
    return [(round(x, 3), round(y, 3)) for x, y in pts]

# kronan: mjuka, lite tillplattade puffar i ginkgons gulgröna (som trädets klungor men oregelbundet och smalare upptill)
toner = [(0.56, 0.72, 0.36), (0.64, 0.78, 0.40), (0.72, 0.84, 0.46)]
puffar = [(0.0, 0.0, 4.2, 1.25, 1), (0.9, 0.3, 3.8, 0.85, 0), (-0.85, -0.2, 3.9, 0.8, 0), (0.2, -0.8, 3.7, 0.75, 0), (-0.2, 0.8, 3.8, 0.8, 0),
          (0.55, -0.1, 4.9, 0.85, 1), (-0.5, 0.25, 5.0, 0.8, 1), (0.05, 0.1, 5.6, 0.7, 2)]
for k, (x, y, z, rad, ton) in enumerate(puffar):
    L.append('puff%d = sphere(%.3f, segs=28) | scale(1,1,0.82) | move(%.3f,%.3f,%.3f) | mat("krona_%d", color=%s, roughness=1) | unwrap()' % (k, rad, x, y, z, ton, toner[ton]))
# fransen: små solfjäderblad runt kronans kant, vända utåt, så att siluetten blir ginkgo
k = 0
for z, ring, n in [(3.7, 1.8, 10), (4.5, 1.6, 9), (5.3, 1.1, 7), (6.05, 0.5, 4)]:
    for i in range(n):
        a = 360.0 * i / n + r.uniform(-12, 12) + z * 37
        ar = math.radians(a)
        L.append('blad%d = extrude2d(%s, -0.05, 0.05) | subsurf(1) | rot(-90,0,0) | rot(%.1f,0,0) | rot(0,0,%.1f) | move(%.3f,%.3f,%.3f) | mat("blad_%d", color=%s, roughness=1) | unwrap()'
                 % (k, solfjader(r.uniform(0.5, 0.65)), -r.uniform(10, 35), a - 90, ring * math.cos(ar), ring * math.sin(ar), z + r.uniform(-0.15, 0.15), 2 - (z > 5) , toner[2 - (z > 5)]))
        k += 1
open("ginkgo.sculta", "w").write("\n".join(L) + "\n")
