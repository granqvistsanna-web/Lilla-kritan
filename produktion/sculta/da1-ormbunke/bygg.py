# DA-1 ormbunkar (2026-12-20, Sanna: "also create another asset for ormbunksfält"): tre ormbunksplantor i 3D till 101,
# 0,6 m, 1,2 m och 2,0 m höga, som en vägg som figurerna går bakom och som delar sig när triceratopsen går igenom.
# Varje planta: en fot och 5-9 bågformade blad ur samma punkt. Varje blad är en egen del (mittnerv + stora, rundade
# småblad som blir mindre mot spetsen), med vridpunkten vid foten i rigg.json, så att filmen kan svaja och böja undan dem.
# Platt bilderboksstil: få stora former, tre gröna med teal. Z upp, m, står på marken Z 0.
#   python3 bygg.py && for p in liten mellan stor; do npx -y sculta-3d eval --strict --scene --out ormbunke-$p.glb --render ormbunke-$p.png --view quad ormbunke-$p.sculta; done
#   python3 bygg.py falt && npx -y sculta-3d eval --strict --scene --render falt.png --view front --size 1600 falt.sculta
import json, math, random, sys

GRONA = {  # sRGB, samma som briefen: mörk teal, mellan, ljus
    "orm_mork": (0.247, 0.541, 0.439),    # #3F8A70
    "orm_mellan": (0.306, 0.604, 0.471),  # #4E9A78
    "orm_ljus": (0.388, 0.678, 0.447),    # #63AD72
}
FOT = (0.200, 0.420, 0.345)

# (namn, höjd, antal blad, småbladspar, frö)
PLANTOR = [("liten", 0.6, 5, 4, 3), ("mellan", 1.2, 7, 5, 5), ("stor", 2.0, 9, 5, 8)]


def add(a, b): return (a[0] + b[0], a[1] + b[1], a[2] + b[2])
def mul(a, k): return (a[0] * k, a[1] * k, a[2] * k)
def cross(a, b): return (a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0])
def norm(a):
    l = math.sqrt(a[0] ** 2 + a[1] ** 2 + a[2] ** 2)
    return (a[0] / l, a[1] / l, a[2] / l)


FRAM = 0.65  # hur mycket småbladen lutar mot spetsen (0,75 ger ca 53° från nerven)
S0 = 0.08  # andel av bladet som är kalt skaft


def blad(L, fi, a0, boj, par, r, bas, vaxel=0.12):
    """Ett blad i enhetsskala: mittnervens punkter och småbladens rutnät. fi = riktning i XY, a0 = vinkel upp från marken
    vid foten, boj = hur mycket spetsen hänger (radianer). Returnerar (nerv, [småblad])."""
    N = 24
    sida = (math.cos(fi + math.pi / 2), math.sin(fi + math.pi / 2), 0.0)
    ut = (math.cos(fi), math.sin(fi), 0.0)
    p = bas
    nerv, ramar = [p], []
    for i in range(1, N + 1):
        s = i / N
        a = a0 - boj * s ** 1.6
        t = add(mul(ut, math.cos(a)), (0, 0, math.sin(a)))
        p = add(p, mul(t, L / N))
        nerv.append(p)
    for i in range(N + 1):
        a = a0 - boj * (i / N) ** 1.6
        t = add(mul(ut, math.cos(a)), (0, 0, math.sin(a)))
        n = norm(cross(sida, t))
        ramar.append((t, n))

    def punkt(s):  # punkt och ram längs nerven, s 0..1
        f = s * N
        i = min(int(f), N - 1)
        k = f - i
        q = add(mul(nerv[i], 1 - k), mul(nerv[i + 1], k))
        return q, ramar[i]

    # hela bladet är ETT rutnät (sheet): rader längs nerven, kolumner tvärs över. Kanten är en kontur av rundade
    # småblad (lober) med djupa skåror emellan, svepta framåt mot spetsen, växelvis höger och vänster. Inga booleaner.
    def kant(s, sgn):  # halva bredden (andel av L) vid s, på sidan sgn
        if s < S0: return 0.026 + 0.006 * s / S0          # skaftet
        u = (s - S0) / (1 - S0)
        env = 0.23 * (1 - 0.62 * u ** 1.3) * min(1.0, (u + 0.3) / 0.38)
        fas = u * par + (0.5 if sgn > 0 and u < (par - 1) / par - 0.05 else 0.0) * vaxel
        f = fas % 1.0
        # varje småblad är en rundad oval (86 % av perioden, sidorna nästan i par), sedan en kort bar bit nerv innan nästa
        g = min(1.0, f / 0.86)
        g = 0.5 * g / 0.42 if g < 0.42 else 0.5 + 0.5 * (g - 0.42) / 0.58   # bredast lite före mitten: lutar framåt
        lob = max(0.0, math.sin(math.pi * g)) ** 0.7 if f < 0.86 else 0.0
        u0 = (par - 1) / par                                # sista perioden är spetsbladet: en enda oval mitt på nerven
        if u >= u0:
            g = (u - u0) / (1 - u0)
            lob = 0.75 * math.sin(math.pi * min(1.0, g)) ** 0.6
        return max(0.024 * (1 - u ** 8), env * (0.07 + 0.93 * lob), 0.004)
    def omf(s): return 0.0 if s < S0 else 0.23 * (1 - 0.62 * ((s - S0) / (1 - S0)) ** 1.3) * min(1.0, ((s - S0) / (1 - S0)) / 0.35) ** 2
    def fram(s):  # skjuvningen tonas bort före spetsbladet, så att det blir en rak oval och inte ett hjärta
        u = (s - S0) / (1 - S0)
        u0 = (par - 1) / par
        k = min(1.0, max(0.0, (u - (u0 - 0.07)) / 0.07))
        return FRAM * (1 - k * k * (3 - 2 * k))
    R, K = 16 * par + 60, 9
    rader = []
    for i in range(R + 1):
        s = i / R
        rad = []
        for j in range(K):
            v = -1 + 2 * j / (K - 1)
            sgn = 1 if v > 0 else -1
            w = kant(s, sgn) * abs(v)
            ss = s + fram(s) * w                                # skjuvning efter verkligt avstånd från nerven: linjär per sida, så
                                                             # fyrhörningarna förblir konvexa, och småbladen lutar framåt
            q, (t, n) = punkt(ss)
            hojd = -0.04 * w * w / max(kant(s, sgn), 1e-3)
            rad.append(add(add(q, mul(sida, sgn * w * L)), mul(n, hojd * L)))
        rader.append(rad)
    return nerv, rader


def veck(rader):
    """Antal fyrhörningar i rutnätet som inte är konvexa (de viker sig och ger självskärning i Sculta)."""
    def sub(a, b): return (a[0] - b[0], a[1] - b[1], a[2] - b[2])
    def dot(a, b): return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]
    n = 0
    for i in range(len(rader) - 1):
        for j in range(len(rader[0]) - 1):
            q = [rader[i][j], rader[i][j + 1], rader[i + 1][j + 1], rader[i + 1][j]]
            nn = cross(sub(q[2], q[0]), sub(q[3], q[1]))
            if dot(nn, nn) < 1e-14: continue
            if any(dot(cross(sub(q[(k + 1) % 4], q[k]), sub(q[(k + 2) % 4], q[(k + 1) % 4])), nn) <= 0 for k in range(4)): n += 1
    return n


def fmt(p): return "(%.4f,%.4f,%.4f)" % p


def sheet_txt(rader, t):
    return "sheet([%s], t=%.4f)" % (", ".join("[" + ",".join(fmt(p) for p in rad) + "]" for rad in rader), t)


def sweep_txt(nerv, r0):
    prof = [(r0 * math.cos(2 * math.pi * k / 8), r0 * math.sin(2 * math.pi * k / 8)) for k in range(8)]
    return "sweep([%s], [%s], scale_end=0.35)" % (",".join("(%.4f,%.4f)" % p for p in prof), ",".join(fmt(p) for p in nerv))


def planta(namn, H, nblad, par, fro, xf=lambda p: p, pre=""):
    """Bygger en planta. Returnerar (rader i .sculta, vridpunkter, toppunkt)."""
    r = random.Random(fro)
    L0 = 1.0  # byggs i enhetsskala och skalas sedan till höjden H
    blad_data = []
    for k in range(nblad):
        # fläkt: jämnt runt om med slump, de inre/bakre bladen brantare och längre
        fi = 2 * math.pi * k / nblad + r.uniform(-0.25, 0.25)
        brant = r.random()
        a0 = math.radians(62 + 24 * brant)
        boj = math.radians(40 + 35 * (1 - brant) + r.uniform(-8, 8))
        L = L0 * (0.8 + 0.3 * brant) * r.uniform(0.92, 1.05)
        if k % 3 == 1:   # vart tredje blad är lågt och brett, så att väggen är tät ända ner mot marken
            a0, boj, L = math.radians(r.uniform(30, 38)), math.radians(r.uniform(22, 32)), L0 * r.uniform(0.62, 0.72)
        bas = (0.05 * math.cos(fi), 0.05 * math.sin(fi), 0.03)
        nerv, smab = blad(L, fi, a0, boj, par, r, bas)
        blad_data.append((nerv, smab, k))
    # skala så att högsta punkten blir H, och se till att inget når under marken
    zmax = max(p[2] for _, rader, _ in blad_data for rad in rader for p in rad)
    k = H / zmax
    zmin = min(p[2] for _, rader, _ in blad_data for rad in rader for p in rad) * k
    assert zmin > 0.01, (namn, zmin)
    S = lambda p: xf((p[0] * k, p[1] * k, p[2] * k))
    rad_ut, vrid, rikt = [], {}, {}
    tjock = max(0.0045, 0.006 * H)
    fot_r = 0.13 * H
    fp = xf((0, 0, 0))
    rad_ut.append('%sfot = sphere(%.4f, segs=24, rings=10) | scale(1,1,0.42) | move(%.4f,%.4f,%.4f) | mat("orm_fot", color=(%.3f,%.3f,%.3f), roughness=1) | unwrap()'
                  % (pre, fot_r, fp[0], fp[1], fp[2] + 0.05 * fot_r, *FOT))
    for nerv, smab, i in blad_data:
        assert veck(smab) == 0, (namn, i, veck(smab))
        ton = ["orm_mork", "orm_mellan", "orm_ljus"][i % 3]
        rad_ut.append("%sblad%d = %s | mat(\"%s\", color=(%.3f,%.3f,%.3f), roughness=1) | unwrap()"
                      % (pre, i, sheet_txt([[S(p) for p in rad] for rad in smab], tjock), ton, *GRONA[ton]))
        b0 = S(nerv[0])
        vrid["blad%d" % i] = [round(b0[0], 4), round(b0[1], 4), round(b0[2], 4)]
        b1 = S(nerv[len(nerv) // 3])
        rikt["blad%d" % i] = round(math.degrees(math.atan2(b1[1] - b0[1], b1[0] - b0[0])), 1)
    return rad_ut, vrid, rikt


if __name__ == "__main__":
    if len(sys.argv) > 1 and sys.argv[1] == "falt":
        # förhandsvisning: ett fält 14 m brett, tre rader djupt, plantorna blandade, vridna och lite skalade
        r = random.Random(42)
        L = ["# genererad av bygg.py falt"]
        n = 0
        for rad, (y, hoj, steg) in enumerate([(1.6, [2, 2, 1], 0.85), (0.8, [2, 1, 1], 0.75), (0.0, [1, 0, 1, 0], 0.6)]):
            x = -7.0 + r.uniform(0, 0.3)
            while x < 7.0:
                v = r.choice(hoj)
                namn, H, nb, par, fro = PLANTOR[v]
                sk = r.uniform(0.85, 1.12)
                vr = r.uniform(0, 2 * math.pi)
                px, py = x, y + r.uniform(-0.25, 0.25)
                def xf(p, vr=vr, sk=sk, px=px, py=py):
                    c, s = math.cos(vr), math.sin(vr)
                    return (px + sk * (c * p[0] - s * p[1]), py + sk * (s * p[0] + c * p[1]), sk * p[2])
                rad_ut, _, _ = planta(namn, H, nb, par, fro, xf, "p%d_" % n)
                L += rad_ut
                n += 1
                x += steg * (H / 1.2) ** 0.5 * r.uniform(0.8, 1.1)
        open("falt.sculta", "w").write("\n".join(L) + "\n")
        print(n, "plantor")
    else:
        rigg = {"enhet": "m", "upp": "Z", "framsida": "-Y", "glb_koordinater": "Sculta (x, y, z) = glTF (x, z, -y)", "plantor": {}}
        for namn, H, nb, par, fro in PLANTOR:
            rad_ut, vrid, rikt = planta(namn, H, nb, par, fro)
            open("ormbunke-%s.sculta" % namn, "w").write("# genererad av bygg.py\n" + "\n".join(rad_ut) + "\n")
            rigg["plantor"]["ormbunke-" + namn] = {"hojd": H, "forald": {k: "fot" for k in vrid}, "vridpunkter": dict(vrid, fot=[0, 0, 0]),
                                                 "riktning_grader": rikt}  # bladets riktning i XY från +X (Sculta), att böja undan längs
        json.dump(rigg, open("rigg.json", "w"), indent=1, ensure_ascii=False)
