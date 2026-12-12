# Leo v2 i Sculta: stort huvud, päronkropp, rosettprickar, glansiga ögon.
# Z upp, framsidan mot -Y, meter. Varje riggdel är en egen part; vridpunkter i rigg.json.
# Kör: python3 bygg.py && npx -y sculta-3d eval --strict --scene --out leopard.glb --render leopard.png --view quad leopard.sculta
import math, json, pathlib
D = pathlib.Path(__file__).parent
f3 = lambda p: "(%s)" % ",".join("%.3f" % v for v in p)

# --- mått ---
HZ, HA, HB, HC = 1.42, 0.58, 0.52, 0.50          # huvudets mitt (z) och halvaxlar x, y, z
def kr(z):                                        # kroppens radie (päron), z 0.12..1.02
    t = (z - 0.12) / 0.9
    return max(0.0, 0.44 * math.sin(math.pi * min(1, t) ** 0.85) ** 0.75 * (1 - 0.32 * t))
prof = [(0.0, 0.12)] + [(round(kr(0.12 + 0.9 * i / 36), 4), round(0.12 + 0.9 * i / 36, 4)) for i in range(1, 36)] + [(0.0, 1.02)]

def huvudyta(az, el, sank=0.0):                   # az 0 = höger, -90 = fram; el upp
    d = (math.cos(math.radians(el)) * math.cos(math.radians(az)), math.cos(math.radians(el)) * math.sin(math.radians(az)), math.sin(math.radians(el)))
    k = 1 / math.sqrt((d[0] / HA) ** 2 + (d[1] / HB) ** 2 + (d[2] / HC) ** 2)
    return (d[0] * (k - sank), d[1] * (k - sank), HZ + d[2] * (k - sank))
def kroppyta(z, az, sank=0.0):
    r = kr(z) - sank
    return (r * math.cos(math.radians(az)), r * math.sin(math.radians(az)), z)

def rosett(c, rad, n=4, vrid=0):                   # n prickar i en ring runt c (i xy-planet tangent ungefär)
    return [(c[0] + rad * math.cos(math.radians(vrid + 360 * i / n)) * abs(math.sin(math.radians(math.degrees(math.atan2(c[1], c[0]))))),
             c[1] + rad * math.cos(math.radians(vrid + 360 * i / n)) * -math.cos(math.radians(math.degrees(math.atan2(c[1], c[0])))) * 0 ,
             c[2] + rad * math.sin(math.radians(vrid + 360 * i / n))) for i in range(n)]

# prickar: sänkta klot så att bara en platt bricka syns
huvudprickar = [huvudyta(az, el, 0.055) for az, el in [(-90, 62), (-115, 55), (-65, 55), (-145, 35), (-35, 35), (-170, 20), (-10, 20), (150, 30), (30, 30), (90, 45), (120, 10), (60, 10)]]
kroppfl = []
for z, azs in [(0.72, (30, 90, 150, 210, 330)), (0.42, (0, 60, 120, 180, 215, 325))]:
    for az in azs:
        c = kroppyta(z, az, 0.0)
        tx, ty = -math.sin(math.radians(az)), math.cos(math.radians(az))   # tangent runt kroppen
        for i in range(4):                                                  # rosett av 4 prickar
            a = math.radians(45 + 90 * i)
            p = (c[0] + 0.065 * math.cos(a) * tx, c[1] + 0.065 * math.cos(a) * ty, z + 0.065 * math.sin(a))
            s = kr(p[2]) - 0.035
            ang = math.atan2(p[1], p[0])
            kroppfl.append((s * math.cos(ang), s * math.sin(ang), p[2]))

oy = huvudyta(-90 - 20, 12)                       # ögonens plats (vänster), speglas
oga = [(-0.2, None, 1.5), (0.2, None, 1.5)]
def ytay(x, z, ut=0.0):                           # y på huvudets framsida för x, z
    v = 1 - (x / HA) ** 2 - ((z - HZ) / HC) ** 2
    return -HB * math.sqrt(max(0, v)) - ut

piv = {
  "kropp": (0, 0, 0.12), "huvud": (0, -0.02, 0.98),
  "ora_v": (-0.34, 0.0, 1.8), "ora_h": (0.34, 0.0, 1.8),
  "arm_v": (-0.32, -0.06, 0.84), "arm_h": (0.32, -0.06, 0.84),
  "ben_v": (-0.21, -0.06, 0.3), "ben_h": (0.21, -0.06, 0.3),
  "svans1": (0, 0.36, 0.32), "svans2": (0, 0.78, 0.42), "svans3": (0, 0.92, 0.86),
}
foralder = {"huvud": "kropp", "ora_v": "huvud", "ora_h": "huvud", "arm_v": "kropp", "arm_h": "kropp", "armbage_v": "arm_v", "armbage_h": "arm_h",
            "ben_v": "kropp", "ben_h": "kropp", "svans1": "kropp", "svans2": "svans1", "svans3": "svans2"}

GULD = 'mat("guld", color=(0.95,0.74,0.38), roughness=0.75)'
KRAM = 'mat("kram", color=(0.99,0.93,0.80), roughness=0.8)'
BRUN = 'mat("prick", color=(0.30,0.19,0.11), roughness=0.85)'
SVART = 'mat("oga", color=(0.07,0.05,0.05), roughness=0.15)'
NOS = 'mat("nos", color=(0.45,0.22,0.20), roughness=0.35)'
ROSA = 'mat("kind", color=(0.98,0.62,0.55), roughness=0.9, alpha=0.85)'
VIT = 'mat("glans", color=(1,1,1), emissive=(1,1,1), roughness=0.1)'
INRE = 'mat("inre", color=(0.98,0.78,0.68), roughness=0.85)'
SM = "smooth(angle=85)"
def tat(P, n=4):  # tätare, mjuk profil (Catmull-Rom), första och sista punkten på axeln
    Q = [P[0]] + P + [P[-1]]; ut = []
    for i in range(1, len(Q) - 2):
        for k in range(n):
            t = k / n
            ut.append(tuple(round(0.5 * (2*b + (-a+c)*t + (2*a-5*b+4*c-d)*t*t + (-a+3*b-3*c+d)*t**3), 4) for a, b, c, d in zip(Q[i-1], Q[i], Q[i+1], Q[i+2])))
    ut.append(P[-1])
    return [(max(0.0, r), z) for r, z in ut]
# arm och ben som varvade profiler (r, z), z=0 i leden, nedåt
OVERARM = [(0.0, 0.11), (0.07, 0.095), (0.11, 0.045), (0.125, -0.03), (0.115, -0.2), (0.1, -0.27), (0.0, -0.29)]
UNDERARM = [(0.0, 0.07), (0.07, 0.065), (0.1, 0.02), (0.1, -0.12), (0.12, -0.2), (0.125, -0.26), (0.1, -0.32), (0.0, -0.345)]
ARM_GAMMAL = [(0.0, 0.03), (0.09, 0.02), (0.125, -0.04), (0.12, -0.18), (0.108, -0.3), (0.122, -0.38), (0.13, -0.45), (0.115, -0.52), (0.07, -0.56), (0.0, -0.575)]
BEN = [(0.0, 0.06), (0.13, 0.04), (0.2, -0.04), (0.2, -0.13), (0.17, -0.2), (0.0, -0.22)]
def led(o, rx, ry, d):  # punkt d nedåt från o efter rot(rx, ry, 0)
    import math as m
    ax, ay, az = o
    a, b = m.radians(rx), m.radians(ry)
    p = (0, 0, -d)
    p = (p[0], p[1]*m.cos(a) - p[2]*m.sin(a), p[1]*m.sin(a) + p[2]*m.cos(a))
    p = (p[0]*m.cos(b) + p[2]*m.sin(b), p[1], -p[0]*m.sin(b) + p[2]*m.cos(b))
    return (ax + p[0], ay + p[1], az + p[2])

def klot(r, sk, at, m):
    return f"sphere({r}) | scale{f3(sk)} | move{f3(at)} | {SM} | {m}"
def flera(r, pts, m, sk=(1, 1, 1)):
    return f"sphere({r}) | scale{f3(sk)} | move{f3(pts[0])} | add(sphere({r}) | scale{f3(sk)}, at=[{','.join(f3(p) for p in pts[1:])}]) | {SM} | {m}"

oz = 1.5
ex = 0.2
s = []
s.append(f"kropp = revolve({prof}, segs=64) | {SM} | {GULD}")
s.append(f"mage = revolve({prof}, segs=64) | scale(1.02,1.02,1.0) | intersect(sphere(1) | scale(0.27,0.5,0.33) | move(0,-0.42,0.5)) | {SM} | {KRAM}")
s.append(f"kroppsprickar = {flera(0.05, kroppfl, BRUN)}")
s.append(f"huvud = sphere(1) | scale{f3((HA, HB, HC))} | move(0,0,{HZ}) | {SM} | {GULD}")
s.append(f"huvudprickar = {flera(0.07, huvudprickar, BRUN)}")
# nos: två kinder + haka, näsa, mun
s.append(f"nosparti = {klot(0.15, (1, 0.8, 0.85), (-0.1, ytay(0.1, 1.3) + 0.07, 1.3), KRAM)} | add(sphere(0.15) | scale(1,0.8,0.85) | move(0.1,{ytay(0.1,1.3)+0.07:.3f},1.3)) | add(sphere(0.1) | scale(1,0.8,0.8) | move(0,{ytay(0,1.2)+0.07:.3f},1.2))")
s.append(f"nos = {klot(0.075, (1.25, 0.8, 0.75), (0, ytay(0, 1.37) - 0.02, 1.38), NOS)}")
s.append(f"ogon = {flera(0.085, [(-ex, ytay(ex, oz) + 0.035, oz), (ex, ytay(ex, oz) + 0.035, oz)], SVART, (0.95, 0.6, 1.25))}")
s.append(f"glans = {flera(0.028, [(-ex + 0.03, ytay(ex, oz) - 0.03, oz + 0.05), (ex + 0.03, ytay(ex, oz) - 0.03, oz + 0.05)], VIT)}")
s.append(f"kinder = {flera(0.075, [(-0.33, ytay(0.33, 1.34) + 0.03, 1.34), (0.33, ytay(0.33, 1.34) + 0.03, 1.34)], ROSA, (1.2, 0.5, 0.8))}")
for sida, x in (("v", -1), ("h", 1)):
    px, py, pz = piv[f"ora_{sida}"]
    s.append(f"ora_{sida} = sphere(0.16) | scale(1,0.5,0.95) | rot(0,{-x*18},0) | move({px:.3f},{py:.3f},{pz+0.08:.3f}) | {SM} | {GULD}")
    s.append(f"inre_{sida} = sphere(0.095) | scale(1,0.35,0.9) | rot(0,{-x*18},0) | move({px+x*0.0:.3f},{py-0.06:.3f},{pz+0.07:.3f}) | {SM} | {INRE}")
    ax, ay, az = piv[f"arm_{sida}"]
    # arm i två delar med armbåge: överarm från axeln, underarm böjd framåt, rund tass i änden
    ux, uy = -14, -x * 28
    s.append(f"arm_{sida} = revolve({tat(OVERARM)}, segs=48) | rot({ux},{uy},0) | move({ax:.3f},{ay:.3f},{az:.3f}) | {SM} | {GULD}")
    e = led((ax, ay, az), ux, uy, 0.25)
    piv[f"armbage_{sida}"] = tuple(round(v, 3) for v in e)
    fx, fy_ = -48, -x * 18
    s.append(f"underarm_{sida} = revolve({tat(UNDERARM)}, segs=48) | rot({fx},{fy_},0) | move({e[0]:.3f},{e[1]:.3f},{e[2]:.3f}) | {SM} | {GULD}")
    t = led(e, fx, fy_, 0.25)
    pad = led(e, fx - 90, fy_, 0.0)  # bara riktningen
    n = [t[i] - e[i] for i in range(3)]; L = sum(v*v for v in n) ** 0.5; n = [v / L for v in n]
    s.append(f"tassdyna_{sida} = {klot(0.065, (1, 0.5, 0.9), (t[0] + n[0]*0.03, t[1] - 0.09, t[2] + n[2]*0.03 + 0.02), KRAM)}")
    bx, by, bz = piv[f"ben_{sida}"]
    s.append(f"ben_{sida} = revolve({tat(BEN)}, segs=48) | move({bx:.3f},{by:.3f},{bz:.3f}) | {SM} | {GULD}")
    s.append(f"fot_{sida} = {klot(0.15, (1, 1.4, 0.6), (bx, by - 0.08, 0.09), GULD)}")
    s.append(f"sula_{sida} = {klot(0.12, (1, 1.45, 0.25), (bx, by - 0.08, 0.035), KRAM)}")
    s.append(f"tar_{sida} = {flera(0.05, [(bx + dx, by - 0.26, 0.075) for dx in (-0.07, 0, 0.07)], GULD, (1, 0.8, 0.85))}")

def mjuk(P, n=3):
    P = [P[0]] + P + [P[-1]]; ut = []
    for i in range(1, len(P) - 2):
        for k in range(n):
            t = k / n
            ut.append(tuple(0.5 * (2*b + (-a+c)*t + (2*a-5*b+4*c-d)*t*t + (-a+3*b-3*c+d)*t**3) for a, b, c, d in zip(P[i-1], P[i], P[i+1], P[i+2])))
    return ut + [P[-2]]
bana = mjuk([(0, 0.3, 0.32), (0, 0.6, 0.28), (0, 0.8, 0.45), (0, 0.9, 0.7), (0, 0.92, 0.95), (0, 0.82, 1.12), (0, 0.68, 1.12)])
n = len(bana); a, b = n // 3, 2 * n // 3
for i, (part, r) in enumerate((("svans1", 0.085), ("svans2", 0.075), ("svans3", 0.065))):
    seg = bana[[0, a, b][i]: [a + 1, b + 1, n][i]]
    s.append(f"{part} = tube([{','.join(f3(p) for p in seg)}], r={r}) | {SM} | {GULD}")
s.append(f"svansring2 = {klot(0.092, (1, 1, 0.55), bana[a], BRUN)}")
s.append(f"svansring3 = {klot(0.092, (1, 1, 0.55), bana[b], BRUN)}")
piv["svans1"], piv["svans2"], piv["svans3"] = (tuple(round(v, 3) for v in bana[i]) for i in (0, a, b))
s.append(f"svanstipp = {klot(0.075, (1, 1, 1), bana[-1], BRUN)}")
(D / "leopard.sculta").write_text("\n".join(s) + "\n")
(D / "rigg.json").write_text(json.dumps({"upp": "z (i glb: y)", "fram": "-y", "vridpunkter": piv, "foralder": foralder,
  "delar": {"kropp": ["kropp", "mage", "kroppsprickar"], "svans2": ["svans2", "svansring2"], "huvud": ["huvud", "huvudprickar", "nosparti", "nos", "ogon", "glans", "kinder"],
            "ora_v": ["ora_v", "inre_v"], "ora_h": ["ora_h", "inre_h"], "arm_v": ["arm_v"], "arm_h": ["arm_h"], "armbage_v": ["underarm_v", "tassdyna_v"], "armbage_h": ["underarm_h", "tassdyna_h"],
            "ben_v": ["ben_v", "fot_v", "sula_v", "tar_v"], "ben_h": ["ben_h", "fot_h", "sula_h", "tar_h"], "svans3": ["svans3", "svansring3", "svanstipp"]}}, indent=1))
