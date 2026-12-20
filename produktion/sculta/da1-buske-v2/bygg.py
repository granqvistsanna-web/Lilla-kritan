# DA-1 bärbuske v2 (2026-12-20, Sanna "please create new better bush asset, look more real").
# v1 (../da1-buske) var åtta stora släta massor = en hög gröna bollar. v2: en mörk kärna och många mindre lövklungor
# i olika storlek med naggad kant, några som sticker ut, enskilda blad längs kanten, grenar vid marken och bär i små klasar.
# Ljusare upptill, mörkare och tealigare nertill och inåt (filmen ritar busken olyst, så djupet ligger i färgerna).
# Z upp, m, 1,45 m hög (filmen skalar 1,45 -> 1,6), ca 2,7 m bred längs x, 1,6 m djup, platt botten i z=0.
# python3 bygg.py && npx -y sculta-3d eval --strict --scene --out buske.glb --render buske.png --view quad buske.sculta
import math, random
r = random.Random(7)
L = ["# genererad av bygg.py"]
H = 1.45                      # höjd
RX, RY, RZ = 1.22, 0.70, 1.28  # kupolen som klungorna sitter på

TONER = [(0.30, 0.52, 0.45), (0.40, 0.62, 0.44), (0.50, 0.72, 0.45), (0.60, 0.80, 0.48), (0.69, 0.86, 0.52)]
def matt(t):
    return 'mat("buske_%d", color=(%.2f,%.2f,%.2f), roughness=1)' % (t, *TONER[t])

def klunga(namn, x, y, z, rx, ry, rz, ton, botten=None, M=20, N=48):
    """lövklunga: loft med naggad kant (små lober = lövknippen); botten = z där den kapas platt"""
    a, b, c, e = (r.uniform(0, 6.28) for _ in range(4))
    nag = r.randint(7, 10); vag = r.uniform(2.2, 3.0)
    u0 = -1.0 if botten is None else max(-1.0, (botten - z) / (rz * 0.75))
    sek = []
    for j in range(M + 1):
        u = u0 + (1 - u0) * j / M
        k = max(math.sqrt(max(1 - u * u, 0)) ** 0.8, 0.06)
        kant = max(0.0, 1 - abs(u - 0.05) * 1.2) ** 0.7
        pts = []
        for i in range(N):
            v = 2 * math.pi * i / N
            lob = abs(math.cos(nag * v / 2 + c + 0.6 * u)) ** 0.6 * abs(math.cos(vag * math.pi * u / 2 + e)) ** 0.6
            w = 1 + 0.06 * math.cos(2 * v + a) + 0.04 * math.cos(3 * v + b) + 0.22 * kant * lob - 0.11 * kant
            pts.append("(%.3f,%.3f)" % (rx * k * w * math.cos(v), ry * k * w * math.sin(v)))
        zz = rz * u * (1.0 if u > 0 else 0.75)
        sek.append("(%.3f,[%s])" % (zz, ", ".join(pts)))
    L.append('%s = loft([%s]) | smooth(70) | move(%.3f,%.3f,%.3f) | %s | unwrap()' % (namn, ", ".join(sek), x, y, z, matt(ton)))

# kärnan: mörk, låg, platt mot marken; syns i gliporna mellan klungorna
klunga("karna", 0, 0, 0.45, RX * 0.8, RY * 0.78, 0.8, 0, botten=0.0, M=12, N=28)
klot = [(0, 0, 0.45, RX * 0.8, RY * 0.78, 0.8)]

def pa_kupol(th, ph, ut):
    """punkt på kupolen: th runt z, ph från toppen (0) till marken (pi/2); ut = 1 på ytan"""
    return (ut * RX * math.sin(ph) * math.cos(th), ut * RY * math.sin(ph) * math.sin(th), ut * RZ * math.cos(ph))

# klungorna: utspridda över kupolen (fibonacci med slump, inga raka rader), större nertill och mindre upptill
N_KL = 40
gyllen = math.pi * (3 - math.sqrt(5))
n = 0
for i in range(N_KL):
    h = 1 - (i + 0.5) / N_KL                                   # 1 = topp, 0 = marken
    ph = math.acos(max(0.0, min(1.0, h * 1.02))) + r.uniform(-0.07, 0.07)
    th = i * gyllen + r.uniform(-0.25, 0.25)
    u = r.uniform(0.86, 0.96)
    if r.random() < 0.25 and 0.25 < h < 0.85: u *= 1.09           # några klungor sticker ut
    x, y, z = pa_kupol(th, ph, u)
    s = (0.24 + 0.13 * (1 - h)) * r.uniform(0.72, 1.35)
    rx, ry, rz = s * r.uniform(0.98, 1.15), s * r.uniform(0.9, 1.05), s * r.uniform(0.82, 0.95)
    bot = None
    if z < rz * 0.75 + 0.05:
        z = max(z, rz * 0.75 * 0.7)
        bot = 0.0 if r.random() < 0.65 else r.uniform(0.07, 0.11)   # en del lyfta lite, grenarna syns under
    t = z / H + r.uniform(-0.12, 0.12)
    ton = 1 if t < 0.2 else 2 if t < 0.48 else 3 if t < 0.76 else 4
    klunga("klunga%d" % n, x, y, z, rx, ry, rz, ton, botten=bot)
    klot.append((x, y, z, rx, ry, rz))
    n += 1

def inne(p, utom=-1, marg=0.92):
    for i, (x, y, z, rx, ry, rz) in enumerate(klot):
        if i == utom: continue
        if ((p[0] - x) / rx) ** 2 + ((p[1] - y) / ry) ** 2 + ((p[2] - z) / (rz)) ** 2 < marg: return True
    return False

def yta(i, th, ph, f=0.96):
    x, y, z, rx, ry, rz = klot[i]
    return (x + f * rx * math.sin(ph) * math.cos(th), y + f * ry * math.sin(ph) * math.sin(th), z + f * rz * math.cos(ph))

# blad längs kanten: spetsiga, tillplattade blad som sticker ut ur klungornas yta, mest i siluetten
def blad(p, nrm, langd):
    bredd = langd * 0.62
    sek = []
    for j in range(9):
        u = j / 8
        s = max(math.sqrt(max(u * (1 - u), 0)) * 2 * (1 - 0.25 * u), 0.08)
        pts = ["(%.3f,%.3f)" % (bredd * s * math.cos(2 * math.pi * i / 12) / 2, bredd * 0.45 * s * math.sin(2 * math.pi * i / 12) / 2) for i in range(12)]
        sek.append("(%.3f,[%s])" % (u * langd - 0.3 * langd, ", ".join(pts)))
    nx, ny, nz = nrm
    pol = math.degrees(math.acos(max(-1, min(1, nz))))
    az = math.degrees(math.atan2(ny, nx))
    return "loft([%s]) | rot(0,0,%.1f) | rot(0,%.1f,0) | rot(0,0,%.1f) | move(%.3f,%.3f,%.3f)" % (", ".join(sek), r.uniform(0, 180), pol, az, *p)

satta = []
def lov_delar(antal, ton, namn):
    d = []
    for _ in range(antal):
        for _ in range(60):
            i = r.randrange(1, len(klot)); x, y, z, rx, ry, rz = klot[i]
            th, ph = r.uniform(0, 6.28), r.uniform(0.25, 1.75)
            p = yta(i, th, ph)
            nrm = ((p[0] - x) / rx ** 2, (p[1] - y) / ry ** 2, (p[2] - z) / rz ** 2)
            ln = math.sqrt(sum(c * c for c in nrm)); nrm = tuple(c / ln for c in nrm)
            # utåt från kupolen och inte begravt i en granne
            ut = (p[0] / RX ** 2 * nrm[0] + p[1] / RY ** 2 * nrm[1] + p[2] / RZ ** 2 * nrm[2])
            if p[2] > 0.15 and ut > 0 and not inne(p, i, 0.8) and all(sum((p[k] - q[k]) ** 2 for k in range(3)) > 0.2 ** 2 for q in satta): break
        satta.append(p)
        # lite uppåt och åt sidan som ett riktigt blad
        # lutat ca 50° från normalen, uppåt, så att bladet ligger mot klungan och bara spetsen sticker ut
        # och utåt från buskens mitt, så att bladen på toppen breder ut sig i stället för att stå upp som en kam
        hx, hy = p[0] / RX, p[1] / RY; hl = math.hypot(hx, hy) or 1
        nrm = (nrm[0] * 0.5 + 0.7 * hx / hl + r.uniform(-0.3, 0.3), nrm[1] * 0.5 + 0.7 * hy / hl + r.uniform(-0.3, 0.3), nrm[2] * 0.5 + 0.25)
        ln = math.sqrt(sum(c * c for c in nrm)); nrm = tuple(c / ln for c in nrm)
        d.append(blad(p, nrm, r.uniform(0.2, 0.27)))
    L.append("%s = %s | %s | unwrap()" % (namn, " | ".join([d[0]] + ["add(%s)" % q for q in d[1:]]), matt(ton)))

lov_delar(40, 4, "blad_ljus")
lov_delar(30, 3, "blad_mellan")

# grenar vid marken: några bruna kvistar från mitten ut och upp, syns i glipan under de lyfta klungorna
gren = []
for i in range(9):
    th = 2 * math.pi * i / 9 + r.uniform(-0.2, 0.2)
    a = (0.12 * math.cos(th), 0.08 * math.sin(th), 0.0)
    b = (0.55 * RX * math.cos(th) * 0.8, 0.55 * RY * math.sin(th) * 0.8, 0.12)
    c = (0.85 * RX * math.cos(th + 0.12), 0.85 * RY * math.sin(th + 0.12), 0.30)
    gren.append("tube([(%.3f,%.3f,%.3f), (%.3f,%.3f,%.3f), (%.3f,%.3f,%.3f)], r=0.028)" % (*a, *b, *c))
L.append('grenar = %s | mat("gren", color=(0.52,0.36,0.26), roughness=1) | unwrap()' % " | ".join([gren[0]] + ["add(%s)" % g for g in gren[1:]]))

# bären: 14 små klasar om 3–5 bär på klungornas utsida, mest framsida/sidor och mitten av höjden
bar = []
for f in range(22):
    for _ in range(80):
        i = r.randrange(1, len(klot)); x, y, z, rx, ry, rz = klot[i]
        th, ph = r.uniform(0, 6.28), r.uniform(0.5, 1.5)
        p = yta(i, th, ph, 0.98)
        if 0.3 < p[2] < 1.3 and not inne(p, i, 0.85): break
    cx = [(p[0], p[1], p[2])]
    for _ in range(r.randint(2, 4)):
        q = cx[r.randrange(len(cx))]
        a2 = r.uniform(0, 6.28); cx.append((q[0] + 0.055 * math.cos(a2), q[1] + (0.015 if p[1] > 0 else -0.015), q[2] + 0.05 * math.sin(a2)))
    for q in cx: bar.append((*q, r.uniform(0.03, 0.042)))
s = " | ".join(["sphere(%.3f, segs=12, rings=8) | move(%.3f,%.3f,%.3f)" % (bar[0][3], *bar[0][:3])] + ["add(sphere(%.3f, segs=12, rings=8) | move(%.3f,%.3f,%.3f))" % (q[3], *q[:3]) for q in bar[1:]])
L.append('bar = %s | mat("bar", color=(0.86,0.24,0.27), roughness=1) | unwrap()' % s)
open("buske.sculta", "w").write("\n".join(L) + "\n")
print(n, "klungor,", len(bar), "bär, topp ca", max(k[2] + k[5] for k in klot))
