# DA-1 floden (avsnitt 3 "Över floden", 2026-12-20): fem kliv-stenar över vattnet (den femte är "lagom", den som fattas),
# en för liten och en för stor sten, och en flodbank med småsten. Z upp, m, z = 0 är vattenytan.
# Kliv-stenarna är ca 0,9 m breda med platt topp 0,16 m över vattnet, så att dinon (1,0) kan stå på dem. Lila-grå som da1-sten.
# python3 bygg.py && npx -y sculta-3d eval --strict --scene --out floden.glb --render floden.png --view quad floden.sculta
import math, random
r = random.Random(3)
L = ["# genererad av bygg.py"]
TONER = [(0.74, 0.69, 0.83), (0.70, 0.66, 0.80), (0.78, 0.73, 0.86), (0.72, 0.68, 0.84), (0.76, 0.70, 0.82)]

def sten(namn, bredd, djup, topp, botten, ton, platt=0.75):
    """organisk sten: loft från botten (under vattnet) till toppen, oregelbunden kontur, mjukt rundad, platt topp"""
    h = [r.uniform(0, 6.28) for _ in range(3)]
    a = [r.uniform(0.03, 0.07), r.uniform(0.02, 0.05), r.uniform(0.01, 0.03)]
    sek = []
    n = 14
    for j in range(n + 1):
        s = j / n
        z = botten + (topp - botten) * s
        # profil: rak sida nere, rundad axel uppe, platt topp
        u = max(0.0, (s - (1 - platt * 0.5)) / (platt * 0.5))
        k = math.sqrt(max(1 - u * u, 0.0)) if s < 1 else 0.02
        k = max(k, 0.04) * (1 + 0.04 * (1 - s))
        pts = []
        for i in range(32):
            v = 2 * math.pi * i / 32
            w = 1 + a[0] * math.sin(2 * v + h[0]) + a[1] * math.sin(3 * v + h[1]) + a[2] * math.sin(5 * v + h[2] + s)
            pts.append("(%.3f,%.3f)" % (bredd / 2 * k * w * math.cos(v), djup / 2 * k * w * math.sin(v)))
        sek.append("(%.3f,[%s])" % (z, ", ".join(pts)))
    return '%s = loft([%s]) | mat("%s", color=%s, roughness=1) | unwrap()' % (namn, ", ".join(sek), "sten_" + namn, ton)

# fem kliv-stenar, var för sig vid origo (scenen ställer ut dem), lite olika form och ton
for i in range(5):
    namn = "kliv%d" % (i + 1) if i < 4 else "lagom"
    L.append(sten(namn, r.uniform(0.85, 1.0), r.uniform(0.72, 0.85), r.uniform(0.14, 0.18), -0.4, TONER[i]))
L.append(sten("for_liten", 0.34, 0.28, 0.12, -0.05, TONER[2]))      # en sten dinon kan bära, men den räcker inte
L.append(sten("for_stor", 1.9, 1.55, 1.05, -0.4, TONER[1], 0.95))   # för stor att flytta, och den täpper till
# flodbanken: en lång mjuk vall i sand, 14 m, vågig kant mot vattnet, sluttar ner mot land och tunnar ut i ändarna
SAND = "(0.90,0.80,0.62)"
sek = []
for j in range(57):
    x = -7 + 14 * j / 56
    e = min(1.0, (7 - abs(x)) / 2.2)          # 0 i ändarna, 1 en bit in
    e = e * e * (3 - 2 * e)
    kant = 0.14 * math.sin(x * 1.1 + 0.5) + 0.07 * math.sin(x * 2.7)
    hz = lambda z: -0.3 + (z + 0.3) * max(e, 0.06)
    # tvärsnitt (y, z): under vattnet, upp över kanten, platt överst, mjukt ner mot land
    prof = [(kant - 0.2, -0.3), (kant + 0.05, hz(0.0)), (kant + 0.35, hz(0.22)), (kant + 0.9, hz(0.32)), (2.2, hz(0.3)), (3.0, hz(0.12)), (3.5, -0.3)]
    sek.append("(%.3f,[%s])" % (x, ", ".join("(%.3f,%.3f)" % (y, z) for y, z in prof)))
L.append('flodbank = loft([%s]) | rot(0,90,0) | rot(90,0,0) | mat("sand", color=%s, roughness=1) | unwrap()' % (", ".join(sek), SAND))
for k, (x, y, s) in enumerate([(-2.6, 0.5, 0.16), (-2.3, 0.75, 0.11), (0.9, 0.6, 0.14), (2.8, 0.45, 0.18), (3.1, 0.8, 0.1)]):
    L.append('smasten%d = sphere(%.3f, segs=24) | scale(1.2,0.95,0.6) | move(%.2f,%.2f,0.33) | mat("sten_smasten%d", color=%s, roughness=1) | unwrap()' % (k, s, x, y, k, TONER[k % 5]))
open("floden.sculta", "w").write("\n".join(L) + "\n")
