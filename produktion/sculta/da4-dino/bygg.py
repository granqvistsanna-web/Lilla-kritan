# DA-4 stilprov: rosa dinon (som tuta-rosa.jpg) i Sculta, rigid delar för pappers-/kritrendering i three.js.
# Z upp, framsidan mot -Y, meter. Varje riggdel är en egen part; vridpunkter i rigg.json.
# Kör: python3 bygg.py && npx -y sculta-3d eval --strict --scene --out dino.glb --render dino.png --view quad dino.sculta
import math, json, random, pathlib
D = pathlib.Path(__file__).parent
f3 = lambda p: "(%s)" % ",".join("%.3f" % v for v in p)
rnd = random.Random(3)

Z0, Z1, R, DJUP = 0.30, 1.50, 0.52, 0.85       # äggkroppen, bredast ca 40 % upp
def kr(z):
    t = min(1, max(0, (z - Z0) / (Z1 - Z0)))
    return R * math.sin(math.pi * t ** 0.85) ** 0.5
prof = [(0.0, Z0)] + [(round(kr(Z0 + (Z1 - Z0) * i / 48), 4), round(Z0 + (Z1 - Z0) * i / 48, 4)) for i in range(1, 48)] + [(0.0, Z1)]
def yta(z, az, ut=0.0):                         # az -90 = fram
    r = kr(z) + ut
    return (r * math.cos(math.radians(az)), DJUP * r * math.sin(math.radians(az)), z)
def fram(x, z, ut=0.0):
    r = kr(z)
    return (x, -DJUP * math.sqrt(max(0, r * r - x * x)) - ut, z)

ROSA = 'mat("rosa", color=(0.96,0.77,0.76), roughness=0.95)'
MAGE = 'mat("mage", color=(0.97,0.87,0.88), roughness=0.95)'
LILA = 'mat("lila", color=(0.70,0.54,0.79), roughness=0.95)'
SVART = 'mat("oga", color=(0.07,0.05,0.06), roughness=0.3)'
VIT = 'mat("glans", color=(1,1,1), emissive=(1,1,1), roughness=0.1)'
KIND = 'mat("kind", color=(0.95,0.58,0.55), roughness=0.95)'
MUN = 'mat("mun", color=(0.25,0.15,0.17), roughness=0.6)'
SM = "smooth(angle=85)"

def klot(r, sk, at, m, rot=(0, 0, 0)):
    return f"sphere({r}) | scale{f3(sk)} | rot{f3(rot)} | move{f3(at)} | {SM} | {m}"
def flera(r, pts, m, sk=(1, 1, 1)):
    sp = f"sphere({r}) | scale{f3(sk)}"
    return f"{sp} | move{f3(pts[0])} | add({sp}, at=[{','.join(f3(p) for p in pts[1:])}]) | {SM} | {m}"
def kedja(nyckel, m, n=18):                     # avsmalnande form: tätt lagda kulor längs en linje med minskande radie
    ut = []
    for i in range(n):
        u = i / (n - 1) * (len(nyckel) - 1); k = min(int(u), len(nyckel) - 2); f = u - k
        (p0, r0), (p1, r1) = nyckel[k], nyckel[k + 1]
        ut.append(([a + (b - a) * f for a, b in zip(p0, p1)], r0 + (r1 - r0) * f))
    s = f"sphere({ut[0][1]:.3f}, segs=24, rings=14) | move{f3(ut[0][0])}"
    for p, r in ut[1:]:
        s += f" | add(sphere({r:.3f}, segs=24, rings=14) | move{f3(p)})"
    return s + f" | {SM} | {m}"

piv = {"kropp": (0, 0, Z0), "kam": (0, 0.04, 1.40), "arm_v": (-0.45, -0.04, 0.74), "arm_h": (0.45, -0.04, 0.74),
       "ben_v": (-0.19, 0.0, 0.40), "ben_h": (0.19, 0.0, 0.40), "svans": (0.18, 0.30, 0.50)}
foralder = {k: "kropp" for k in piv if k != "kropp"}

s = [f"kropp = revolve({prof}, segs=72) | scale(1,{DJUP},1) | {SM} | {ROSA}"]
s.append(f"mage = {klot(0.27, (1.0, 0.32, 1.12), (0, fram(0, 0.64)[1] + 0.05, 0.64), MAGE)}")
prickar = []
for sida in (-1, 1):
    for i in range(7):
        z = rnd.uniform(0.40, 0.78); az = -90 + sida * rnd.uniform(48, 82)
        prickar.append(yta(z, az, -0.012))
s.append(f"prickar = {flera(0.028, prickar, LILA, (1, 1, 1))}")
s.append(f"bullar = " + " | add(".join([klot(r, (1, 1, 1), yta(z, 55, -0.035), LILA).replace(f' | {SM} | {LILA}', '') for z, r in ((1.22, 0.10), (1.02, 0.09), (0.82, 0.08))]) + ")" * 2 + f" | {SM} | {LILA}")
ez, ex = 1.06, 0.17
s.append(f"ogon = {flera(0.058, [fram(-ex, ez, -0.025), fram(ex, ez, -0.025)], SVART, (0.8, 0.5, 1.0))}")
s.append(f"glans = {flera(0.014, [fram(-ex + 0.016, ez + 0.022, -0.035), fram(ex + 0.016, ez + 0.022, -0.035)], VIT)}")
s.append(f"kinder = {flera(0.055, [fram(-0.29, 0.95, -0.03), fram(0.29, 0.95, -0.03)], KIND, (1.2, 0.35, 0.75))}")
mun = [fram(0.07 * math.sin(math.radians(a)), 0.955 - 0.03 * math.cos(math.radians(a)), 0.004) for a in range(-80, 81, 10)]
s.append(f"mun = tube([{','.join(f3(p) for p in mun)}], r=0.008) | {SM} | {MUN}")
s.append("kam = " + kedja([((0, 0.0, 1.30), 0.13), ((0, 0.05, 1.56), 0.125), ((0.02, 0.19, 1.71), 0.11), ((0.04, 0.35, 1.72), 0.095), ((0.05, 0.47, 1.62), 0.075)], LILA, 70))
s.append("svans = " + kedja([((0.12, 0.22, 0.52), 0.17), ((0.45, 0.42, 0.42), 0.13), ((0.72, 0.56, 0.46), 0.08), ((0.86, 0.60, 0.58), 0.045)], ROSA, 70))
for sida, x in (("v", -1), ("h", 1)):
    ax, ay, az = piv[f"arm_{sida}"]
    s.append(f"arm_{sida} = {klot(0.085, (0.9, 0.9, 2.0), (ax + x * 0.07, ay - 0.02, az - 0.10), ROSA, (0, -x * 28, 0))}")
    bx, by, bz = piv[f"ben_{sida}"]
    s.append(f"ben_{sida} = cyl(0.11, {bz:.3f}, z0=0.07) | move({bx:.3f},{by:.3f},0) | {SM} | {ROSA}")
    s.append(f"fot_{sida} = {klot(0.14, (1.0, 1.35, 0.55), (bx, by - 0.07, 0.075), ROSA)}")

(D / "dino.sculta").write_text("\n".join(s) + "\n")
(D / "rigg.json").write_text(json.dumps({"upp": "z (i glb: y)", "fram": "-y", "vridpunkter": piv, "foralder": foralder,
  "delar": {"kropp": ["kropp", "mage", "prickar", "bullar", "ogon", "glans", "kinder", "mun"], "kam": ["kam"], "svans": ["svans"],
            "arm_v": ["arm_v"], "arm_h": ["arm_h"], "ben_v": ["ben_v", "fot_v"], "ben_h": ["ben_h", "fot_h"]}}, indent=1))
