# Förslag på ormbunksväggen i scen E (101 utkast-5), i filmens koordinater: kameran står vid x −12,2 och tittar längs +x,
# z är i sidled, dinon står vid x 0,3, z −1,2. Väggen står bakom dinon i tre rader (x 2,2 / 2,9 / 3,6), z −7 till 8,4,
# och stigen mot vattenfallet (z 0,9–3,3) lämnas öppen som i kortväggen i src/lib.rs. Skriver vagg-e.json:
# [glb, x, z, vridning kring y (radianer), skala]. python3 vagg_e.py
import json, math, random
r = random.Random(7)
RADIE = {"liten": 0.4, "mellan": 0.7, "stor": 1.2}          # bladens räckvidd i sidled, m
HOJD = {"liten": 0.6, "mellan": 1.2, "stor": 2.0}
rader = [(2.2, ["mellan", "liten", "mellan"], 0.55), (2.9, ["mellan", "stor", "stor"], 0.75), (3.6, ["stor"], 0.95)]
ut = []
for x0, sorter, steg in rader:
    z = -7.0 + r.uniform(0, 0.3)
    while z < 8.4:
        n = r.choice(sorter)
        sk = round(r.uniform(0.88, 1.12), 2)
        zz, xx = z, x0 + r.uniform(-0.2, 0.2)
        if not (zz + 0.6 * RADIE[n] * sk > 0.9 and zz - 0.6 * RADIE[n] * sk < 3.3):   # stigen öppen
            ut.append(["ormbunke-%s.glb" % n, round(xx, 2), round(zz, 2), round(r.uniform(0, 2 * math.pi), 2), sk])
        z += steg * math.sqrt(HOJD[n] / 1.2) * r.uniform(0.8, 1.1)
json.dump(ut, open("vagg-e.json", "w"))
print(len(ut), "plantor")
