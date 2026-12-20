# DA-2 trappsten (2026-12-20, Stenar till frukten), rundare (Sanna 20/12: "Rounder stones").
# Ringar staplade uppåt (loft) som palmstammen: lite indragen fot, mjuk buk, en rund axel upptill och en platt mitt på ovansidan
# där fötterna står. Ringarna är lite ojämna, så att den ser ut som en riktig sten. Enhetssten 1 × 1 × 1 m (Z upp); scenen skalar höjden per steg.
# python3 bygg.py && npx -y sculta-3d eval --strict --scene --out trappsten.glb --render trappsten.png --view quad trappsten.sculta
import math
PROFIL = [(0.0, 0.88), (0.06, 0.95), (0.2, 0.99), (0.4, 1.0), (0.58, 0.985), (0.72, 0.95), (0.83, 0.89), (0.91, 0.81), (0.96, 0.74), (0.99, 0.69), (1.0, 0.67)]
N = 40
def ring(s, r):
    pts = []
    for i in range(N):
        a = 2 * math.pi * i / N
        k = 1 + 0.035 * math.sin(3 * a + 0.8) + 0.02 * math.sin(5 * a + 2.1 + s * 1.5)   # lite ojämn, som en riktig sten
        pts.append("(%.4f,%.4f)" % (0.5 * r * k * math.cos(a), 0.5 * r * k * math.sin(a)))
    return "(%.3f,[%s])" % (s, ", ".join(pts))
L = ["# genererad av bygg.py",
     'sten = loft([%s]) | smooth(70) | mat("sten", color=(0.74,0.69,0.83), roughness=1) | unwrap()' % ", ".join(ring(s, r) for s, r in PROFIL)]
open("trappsten.sculta", "w").write("\n".join(L) + "\n")
