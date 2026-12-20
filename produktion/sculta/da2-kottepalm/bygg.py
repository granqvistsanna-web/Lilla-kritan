# DA-2 kottepalm (2026-12-20, Stenar till frukten): kopia av ../da1-kottepalm/bygg.py med längre fruktstjälkar (UT), så att klasen hänger
# ut över trappans översta sten och stammen står fri från stenarna. Allt annat som DA-1-palmen.
# Förut: DA-1 kottepalm (2026-12-20, organisk v2 efter Sanna: "can shape kottepalm be a bit more organic"):
# stam som lutar och böjer sig lite, med rotfot och ojämna ringar; en ojämn fontän av långa breda blad med släta kanter,
# svagt skålade, olika långa, som hänger olika mycket; en ockra kotte i mitten. Z upp, m.
# Högre efter Sanna ("also make it taller"): stammen 3,3 m, bladen når ca 4,4 m; mamman (2,57) äter ur de nedersta, hängande bladen.
# Färger mot ängens bild (Sanna: "the coloring need work"): friskare, ljusare gröna och varmare stam, som TRAD-provet i 101.
# python3 bygg.py && npx -y sculta-3d eval --strict --scene --out kottepalm.glb --render kottepalm.png --view quad kottepalm.sculta
import math, random
r = random.Random(7)
L = ["# genererad av bygg.py",
     # skålat blad: ellips där kanterna lyfts (cup), så att bladet får en mjuk mittfåra
     "def ell(w,t,cup=0.0)=[(w*cos(2*pi*i/20), t*sin(2*pi*i/20) + cup*w*cos(2*pi*i/20)*cos(2*pi*i/20)) for i in range(20)]"]
H = 3.3
# stammens mittlinje: lutar åt +x och böjer tillbaka upptill
def mitt(s):
    return (0.45 * s * s - 0.08 * s, 0.08 * math.sin(s * 2.4), s * H)
# stammen: loft längs z, tvärsnitt cirkel med ojämna ringar och en bred rotfot, sedan krökt med deform curve
sek = []
for j in range(26):
    s = j / 25
    rad = 0.43 - 0.13 * s + 0.2 * max(0, 0.12 - s) / 0.12 * (1 - s) + 0.022 * math.cos(2 * math.pi * 4.3 * s + 0.6) * (0.4 + s) + r.uniform(-0.006, 0.006)
    ov = 1 + 0.06 * math.sin(s * 5.0)
    pts = ", ".join("(%.3f,%.3f)" % (rad * ov * math.cos(2 * math.pi * i / 28) * (1 + 0.03 * math.sin(3 * 2 * math.pi * i / 28 + s * 4)),
                                      rad / ov * math.sin(2 * math.pi * i / 28)) for i in range(28))
    sek.append("(%.3f,[%s])" % (s * H, pts))
vag = [mitt(i / 4) for i in range(5)]
STAM = 'mat("stam", color=(0.72,0.56,0.42), roughness=1)'
L.append('stam = loft([%s]) | deform("curve", path=bezier(%s), axis=z) | %s | unwrap()'
         % (", ".join(sek), [tuple(round(v, 3) for v in p) for p in vag], STAM))
tx, ty, tz = mitt(1.0)
# bladen: tre kransar, mörkast nederst. Varje blad: längd, lyft, hur mycket spetsen hänger, egen vridning och lutning
toner = {"mork": (0.33, 0.60, 0.47), "mellan": (0.42, 0.70, 0.52), "ljus": (0.56, 0.79, 0.56)}
kransar = [(8, 0.15, 0.75, -0.35, 0.9, 0.3, "mork", 0.3),   # krage: korta blad runt kronans bas, så att kotten och stammens topp inte lyser igenom (Sanna: "more green at base")
           (8, 0.55, 2.2, -0.35, 2.6, 0.33, "mork", 0.0),   # DA-2: spetsarna hänger mindre (−0,75 i DA-1), så att bladen inte når Rosies huvud på stenarna
           (7, 0.9, 1.7, 0.0, 2.2, 0.30, "mellan", 0.5),
           (4, 1.0, 0.65, 0.9, 1.25, 0.22, "ljus", 0.25)]
k = 0
for n, lyft, ut, slut, lang, bred, ton, fas in kransar:
    vinklar = [360.0 * (i + fas) / n + r.uniform(-14, 14) for i in range(n)]
    for a in vinklar:
        f = r.uniform(0.82, 1.15)          # olika långa
        h = r.uniform(0.75, 1.3)           # olika mycket hängande spets
        sida = r.uniform(-0.18, 0.18)      # spetsen svänger lite åt sidan
        b = [(0.0, 0.0, 0.0), (sida * 0.3, ut * 0.35 * f, lyft * f * 1.05), (sida * 0.7, ut * 0.75 * f, (lyft * 0.9 + slut * h) * 0.5 * f),
             (sida, ut * f, slut * h * f)]
        cup = r.uniform(0.25, 0.45)
        prof = [(0, 0.07), (0.2, 0.62), (0.5, 1.0), (0.75, 0.85), (0.92, 0.42), (1.0, 0.03)]
        sek = ", ".join("(%.3f,ell(%.3f,%.3f,%.2f))" % (s * lang * f, max(w * bred * r.uniform(0.92, 1.08), 0.025), 0.035 - 0.015 * s, cup) for s, w in prof)
        L.append('blad%d = loft([%s]) | deform("curve", path=bezier(%s), axis=z) | rot(0,0,%.1f) | move(%.3f,%.3f,%.3f) | mat("blad_%s", color=%s, roughness=1) | unwrap()'
                 % (k, sek, [tuple(round(v, 3) for v in p) for p in b], a, tx, ty, tz - 0.06, ton, toner[ton]))
        k += 1
L.append('kotte = sphere(0.2, segs=32) | scale(1,0.92,1.3) | rot(0,8,0) | move(%.3f,%.3f,%.3f) | mat("kotte", color=(0.80,0.70,0.36), roughness=1) | unwrap()' % (tx + 0.02, ty, tz + 0.18))
# fruktklasar (Sanna: "hanging exotic prehistoric fruit like klasar av red fruits"): tre klasar röda runda frukter under kronan,
# var och en på en kort stjälk ut från stammens topp. Stjälken och klasen är egna delar (klase0, klase0_stjalk …), så att de kan gunga.
UT = 1.05   # klasens avstånd från stammens topp (DA-1: 0,62)
toner_frukt = [(0.86, 0.30, 0.28), (0.80, 0.24, 0.26), (0.92, 0.40, 0.32)]
for c, a in enumerate([-60 + r.uniform(-10, 10), 60 + r.uniform(-10, 10), 180 + r.uniform(-10, 10)]):
    ar = math.radians(a)
    ux, uy = math.cos(ar), math.sin(ar)
    fx, fy, fz = tx + UT * ux, ty + UT * uy, tz - 0.22          # klasens topp
    L.append('klase%d_stjalk = tube([(%.3f,%.3f,%.3f),(%.3f,%.3f,%.3f),(%.3f,%.3f,%.3f)], r=0.035) | mat("stjalk", color=(0.55,0.62,0.36), roughness=1) | unwrap()'
             % (c, tx + 0.12 * ux, ty + 0.12 * uy, tz - 0.12, tx + 0.66 * UT * ux, ty + 0.66 * UT * uy, tz - 0.02, fx, fy, fz + 0.02))
    bar = []
    for rad_, nn, dz in [(0.0, 1, 0.0), (0.11, 5, -0.1), (0.13, 6, -0.24), (0.09, 4, -0.38), (0.0, 1, -0.48)]:
        for i in range(nn):
            v = 2 * math.pi * i / nn + r.uniform(-0.3, 0.3) + dz * 3
            bar.append((fx + rad_ * math.cos(v), fy + rad_ * math.sin(v), fz + dz + r.uniform(-0.02, 0.02), r.uniform(0.075, 0.095)))
    x0, y0, z0, r0 = bar[0]
    kedja = "sphere(%.3f, segs=20) | move(%.3f,%.3f,%.3f)" % (r0, x0, y0, z0)
    kedja += "".join(" | add(sphere(%.3f, segs=20) | move(%.3f,%.3f,%.3f))" % (rr, x, y, z) for x, y, z, rr in bar[1:])
    L.append('klase%d = %s | mat("frukt%d", color=%s, roughness=1) | unwrap()' % (c, kedja, c, toner_frukt[c]))
open("kottepalm.sculta", "w").write("\n".join(L) + "\n")
