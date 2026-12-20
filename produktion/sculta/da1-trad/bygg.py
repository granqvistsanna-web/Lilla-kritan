# DA-1 lövträd (101 utkast 4, 2026-12-20): rund lövkrona av klungor på en stam med rotfot. Z upp, m.
# Mamman (skala 2,57) äter ur kronans nederkant: kronan börjar ca 3,6 m upp.
import math, random
r = random.Random(101)
L = ["# genererad av bygg.py"]
prof = [(0.0,0.0),(0.78,0.0),(0.6,0.12),(0.45,0.4),(0.4,1.2),(0.36,2.4),(0.32,3.4),(0.27,4.3),(0.0,4.3)]
L.append("stam = revolve(%s, segs=40) | mat(\"stam\", color=(0.60,0.47,0.36), roughness=1) | unwrap()" % [(round(a,3),round(b,3)) for a,b in prof])
# två grenar in i kronan
L.append("gren = tube([(0,0,2.9),(0.35,0.1,3.5),(0.8,0.15,4.1),(1.05,0.2,4.6)], r=0.13) | add(tube([(0,0,3.2),(-0.4,-0.1,3.8),(-0.85,-0.2,4.4)], r=0.11)) | mat(\"stam\", color=(0.60,0.47,0.36), roughness=1) | unwrap()")
toner = [("krona_mork",(0.20,0.47,0.40)),("krona",(0.25,0.57,0.48)),("krona_ljus",(0.36,0.66,0.53))]
klot = []
# en ring nederst, en i mitten, en topp: mörkast nederst
for lag,(z,rr,n,rad,ton) in enumerate([(4.15,1.55,7,0.85,0),(5.0,1.35,6,0.95,1),(5.75,0.7,4,0.85,2)]):
    for i in range(n):
        a = 2*math.pi*i/n + r.uniform(-0.25,0.25) + lag*0.4
        klot.append((rr*math.cos(a), rr*math.sin(a)*0.85, z+r.uniform(-0.15,0.15), rad*r.uniform(0.85,1.1), ton))
klot.append((0,0,6.15,0.9,2)); klot.append((0,0,4.9,1.5,1))
for k,(x,y,z,rad,ton) in enumerate(klot):
    n,c = toner[ton]
    L.append("klunga%d = sphere(%.3f, segs=28) | scale(1,1,0.82) | move(%.3f,%.3f,%.3f) | mat(\"%s\", color=%s, roughness=1) | unwrap()" % (k,rad,x,y,z,n,c))
open("trad.sculta","w").write("\n".join(L)+"\n")
