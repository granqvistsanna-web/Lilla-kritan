# Lammet i Sculta: äggkroppen med djup (inte platt), svag ulltextur av sänkta tussar och några upphöjda ullkrusningar.
# Z upp, framsidan mot -Y, meter. Varje riggdel är en egen part; vridpunkter i rigg.json.
# Kör: python3 bygg.py && npx -y sculta-3d eval --strict --scene --out lammet.glb --render lammet.png --view quad lammet.sculta
import math, json, random, pathlib
D = pathlib.Path(__file__).parent
f3 = lambda p: "(%s)" % ",".join("%.3f" % v for v in p)
rnd = random.Random(7)

# --- mått: ägget (huvud och kropp i ett), bredast 41 % upp som i 2D-konsten ---
Z0, Z1, R, DJUP = 0.22, 1.45, 0.55, 0.82        # botten, topp, största radie, djup/bredd
def kr(z):
    t = min(1, max(0, (z - Z0) / (Z1 - Z0)))
    return R * math.sin(math.pi * t ** 0.84) ** 0.62
prof = [(0.0, Z0)] + [(round(kr(Z0 + (Z1 - Z0) * i / 48), 4), round(Z0 + (Z1 - Z0) * i / 48, 4)) for i in range(1, 48)] + [(0.0, Z1)]

def yta(z, az, ut=0.0):                           # punkt på ägget; az -90 = fram
    r = kr(z) + ut
    return (r * math.cos(math.radians(az)), DJUP * r * math.sin(math.radians(az)), z)
def fram(x, z, ut=0.0):                           # punkt på framsidan för x, z
    r = kr(z)
    return (x, -DJUP * math.sqrt(max(0, r * r - x * x)) - ut, z)

ULL = 'mat("ull", color=(0.97,0.92,0.85), roughness=0.95)'
KRUS = 'mat("krus", color=(0.78,0.69,0.63), roughness=0.95)'
ORA = 'mat("ora", color=(0.94,0.80,0.72), roughness=0.9)'
INRE = 'mat("inre", color=(0.96,0.70,0.67), roughness=0.9)'
BEN = 'mat("ben", color=(0.74,0.66,0.61), roughness=0.9)'
KLOV = 'mat("klov", color=(0.16,0.12,0.11), roughness=0.6)'
SVART = 'mat("oga", color=(0.07,0.05,0.05), roughness=0.15)'
VIT = 'mat("glans", color=(1,1,1), emissive=(1,1,1), roughness=0.1)'
NOS = 'mat("nos", color=(0.98,0.61,0.72), roughness=0.4)'
KIND = 'mat("kind", color=(0.98,0.66,0.62), roughness=0.9, alpha=0.8)'
MUN = 'mat("mun", color=(0.45,0.25,0.25), roughness=0.6)'
SM = "smooth(angle=85)"

def klot(r, sk, at, m, rot=(0, 0, 0)):
    return f"sphere({r}) | scale{f3(sk)} | rot{f3(rot)} | move{f3(at)} | {SM} | {m}"
def flera(r, pts, m, sk=(1, 1, 1), lag=""):
    sp = f"sphere({r}{lag}) | scale{f3(sk)}"
    return f"{sp} | move{f3(pts[0])} | add({sp}, at=[{','.join(f3(p) for p in pts[1:])}]) | {SM} | {m}"

# --- ulltextur: små tussar sänkta i kroppen så att bara 1-1,5 cm sticker ut; ansiktet hålls slätt ---
TR = 0.13
def ansikte(z, az):
    return 0.80 < z < 1.22 and abs((az + 90 + 180) % 360 - 180) < 50
tussar = []
z = Z0 + 0.06
rad = 0
while z < Z1 - 0.07:
    n = max(5, round(2 * math.pi * kr(z) / 0.15))
    for i in range(n):
        az = 360 * (i + 0.5 * (rad % 2)) / n + rnd.uniform(-5, 5)
        zz = z + rnd.uniform(-0.02, 0.02)
        if ansikte(zz, az):
            continue
        tussar.append(yta(zz, az, -(TR - rnd.uniform(0.0035, 0.0065))))
    z += 0.11
    rad += 1

# --- ullkrusningar som i konsten (ℓℓℓ): en loopig linje på ytan, svagt upphöjd ---
def krus(az0, z0, riktning, n=3, steg=0.065, b=0.036):
    # en bit per varv (från loopens botten till nästa), annars korsar tuben sig själv; bitarna överlappar lite
    bitar = []
    for v0 in range(n):
        pts = []
        for k in range(-3, 64 + 4):
            th = 2 * math.pi * (v0 + k / 64)
            u, v = steg * th / (2 * math.pi) - b * math.sin(th), -b * math.cos(th) + b
            if riktning == "upp":
                u, v = v, u
            z = z0 + v
            az = az0 + math.degrees(u / max(kr(z), 0.1))
            pts.append(yta(z, az, 0.008))
        ut = [pts[0]]                             # jämna steg, annars viker sig tuben
        for q in pts[1:]:
            if math.dist(q, ut[-1]) > 0.014:
                ut.append(q)
        bitar.append(ut)
    return bitar
krusar = [krus(-90, 1.30, "sida"), krus(-150, 0.72, "upp"), krus(-35, 0.86, "upp", n=2), krus(-120, 0.36, "sida", n=2),
          krus(-60, 0.36, "sida", n=2), krus(90, 1.05, "sida"), krus(150, 0.55, "upp", n=2), krus(30, 0.60, "upp", n=2)]

piv = {"kropp": (0, 0, Z0), "ora_v": (-0.40, 0.0, 1.20), "ora_h": (0.40, 0.0, 1.20),
       "arm_v": (-0.50, -0.02, 0.62), "arm_h": (0.50, -0.02, 0.62),
       "ben_v": (-0.17, 0.0, 0.32), "ben_h": (0.17, 0.0, 0.32), "svans": (0.30, 0.38, 0.40)}
foralder = {k: "kropp" for k in piv if k != "kropp"}

s = []
s.append(f"kropp = revolve({prof}, segs=72) | scale(1,{DJUP},1) | {SM} | {ULL}")
s.append(f"ull = {flera(TR, tussar, ULL, lag=', segs=24, rings=14')}")
rorf = lambda p: f"tube([{','.join(f3(q) for q in p)}], r=0.009)"
for i, bitar in enumerate(krusar):
    s.append(f"krus{i} = {rorf(bitar[0])}" + "".join(f" | add({rorf(b)})" for b in bitar[1:]) + f" | {SM} | {KRUS}")

ez, ex = 1.04, 0.165
s.append(f"ogon = {flera(0.05, [fram(-ex, ez, -0.025), fram(ex, ez, -0.025)], SVART, (0.75, 0.55, 1.1))}")
s.append(f"glans = {flera(0.015, [fram(-ex + 0.018, ez + 0.03, -0.02 + 0.03), fram(ex + 0.018, ez + 0.03, -0.02 + 0.03)], VIT)}")
s.append(f"nos = {klot(0.04, (1.25, 0.6, 0.7), fram(0, 0.985, -0.012), NOS)}")
s.append(f"kinder = {flera(0.05, [fram(-0.27, 0.95, -0.02), fram(0.27, 0.95, -0.02)], KIND, (1.25, 0.45, 0.75))}")
mun = [fram(0.055 * math.sin(math.radians(a)), 0.93 - 0.022 * math.cos(math.radians(a)), 0.006) for a in range(-80, 81, 10)]
s.append(f"mun = tube([{','.join(f3(p) for p in mun)}], r=0.007) | {SM} | {MUN}")

for sida, x in (("v", -1), ("h", 1)):
    px, py, pz = piv[f"ora_{sida}"]
    # hängöra: lång rot in i kroppen, pekar ut och lite ner
    s.append(f"ora_{sida} = {klot(0.15, (1.55, 0.42, 0.62), (px + x * 0.2, py - 0.02, pz - 0.05), ORA, (0, x * 16, 0))}")
    s.append(f"inre_{sida} = {klot(0.10, (1.5, 0.3, 0.5), (px + x * 0.27, py - 0.07, pz - 0.07), INRE, (0, x * 16, 0))}")
    ax, ay, az = piv[f"arm_{sida}"]
    s.append(f"arm_{sida} = {klot(0.075, (0.9, 0.9, 1.9), (ax + x * 0.05, ay, az - 0.07), ULL, (0, -x * 25, 0))}")
    s.append(f"klov_arm_{sida} = {klot(0.06, (1, 1, 0.8), (ax + x * 0.12, ay, az - 0.19), KLOV)}")
    bx, by, bz = piv[f"ben_{sida}"]
    s.append(f"ben_{sida} = cyl(0.08, {bz - 0.06:.3f}, z0=0.06) | move({bx:.3f},{by:.3f},0) | {SM} | {BEN}")
    s.append(f"klov_{sida} = {klot(0.085, (1, 1.05, 0.65), (bx, by - 0.005, 0.07), KLOV)}")
sx, sy, sz = piv["svans"]
s.append(f"svans = {flera(0.07, [(sx, sy, sz), (sx + 0.06, sy + 0.04, sz + 0.05), (sx - 0.04, sy + 0.05, sz + 0.06), (sx + 0.02, sy + 0.08, sz - 0.03)], ORA)}")

(D / "lammet.sculta").write_text("\n".join(s) + "\n")
(D / "rigg.json").write_text(json.dumps({"upp": "z (i glb: y)", "fram": "-y", "vridpunkter": piv, "foralder": foralder,
  "delar": {"kropp": ["kropp", "ull", *[f"krus{i}" for i in range(len(krusar))], "ogon", "glans", "nos", "kinder", "mun"],
            "ora_v": ["ora_v", "inre_v"], "ora_h": ["ora_h", "inre_h"], "arm_v": ["arm_v", "klov_arm_v"], "arm_h": ["arm_h", "klov_arm_h"],
            "ben_v": ["ben_v", "klov_v"], "ben_h": ["ben_h", "klov_h"], "svans": ["svans"]}}, indent=1))
print(len(tussar), "tussar")
