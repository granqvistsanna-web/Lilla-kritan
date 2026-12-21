#!/usr/bin/env python3
"""Bussen i Kritans resa som träleksak i 3D (Sanna 2026-12-21: "bus can be made of 3d?", "use sculta", "make bus more wood toy"),
färgerna efter Flow-bussen (~/flow-mcp-out/kritans-resa-savann/scene-07-v1.jpeg): en tjock gulmålad träskiva med tre utskurna
fönster, korallröd rand, hjul och lyktor i ljust trä, röda nav. Z upp, m, fronten mot +X. Skriver buss.sculta och rigg.json (hjulens mitt och radie, Sculta-koordinater).
rund() är samma som i ../fordon-tra/bygg.py."""
import json, math, subprocess

def rund(pts, r):
    """månghörning (x, z) moturs med rundade hörn, r per hörn eller ett tal"""
    n, ut = len(pts), []
    rs = r if isinstance(r, list) else [r] * n
    for i, p in enumerate(pts):
        a, b = pts[i - 1], pts[(i + 1) % n]
        d1 = [a[0] - p[0], a[1] - p[1]]; d2 = [b[0] - p[0], b[1] - p[1]]
        l1, l2 = math.hypot(*d1), math.hypot(*d2); d1 = [d1[0] / l1, d1[1] / l1]; d2 = [d2[0] / l2, d2[1] / l2]
        th = math.acos(max(-1, min(1, d1[0] * d2[0] + d1[1] * d2[1]))) / 2; rr = min(rs[i], 0.45 * min(l1, l2) * math.tan(th))
        t = rr / math.tan(th); bis = [d1[0] + d2[0], d1[1] + d2[1]]; bl = math.hypot(*bis); bis = [bis[0] / bl, bis[1] / bl]
        c = [p[0] + bis[0] * rr / math.sin(th), p[1] + bis[1] * rr / math.sin(th)]
        t1 = [p[0] + d1[0] * t, p[1] + d1[1] * t]; t2 = [p[0] + d2[0] * t, p[1] + d2[1] * t]
        a1, a2 = math.atan2(t1[1] - c[1], t1[0] - c[0]), math.atan2(t2[1] - c[1], t2[0] - c[0])
        da = (a2 - a1 + math.pi) % (2 * math.pi) - math.pi
        for k in range(9): ut.append((c[0] + rr * math.cos(a1 + da * k / 8), c[1] + rr * math.sin(a1 + da * k / 8)))
    return ut

f = lambda v: f"{v:.5f}"
P = lambda pts: "[" + ", ".join(f"({f(x)}, {f(z)})" for x, z in pts) + "]"
def skiva(pts, r, bredd, fas=0.006):
    """sidoprofil (x, z) utdragen bredd i Y, mitt i y = 0"""
    return f"extrude2d({P(rund(pts, r))}, {f(-bredd / 2)}, {f(bredd / 2)}) | rot(90, 0, 0) | bevel(all, {fas}, 3)"

B = 0.13                        # kroppens bredd (en tjock träskiva)
HJUL = [(0.092, 0.05), (-0.092, 0.05)]     # (x, z) fram och bak
R, HT = 0.05, 0.032             # hjulets radie och tjocklek
HY = B / 2 + HT / 2 - 0.004     # hjulets mitt i Y

GUL = 'mat("buss", color=(0.96, 0.76, 0.30), roughness=0.8)'
RAND = 'mat("rand", color=(0.93, 0.42, 0.36), roughness=0.8)'
TRA = 'mat("tra", color=(0.92, 0.79, 0.61), roughness=0.85)'

rader = ["# bussen i Kritans resa som träleksak, skriven av bygg.py (ändra där)."]
# kroppen: en målad träskiva i sidoprofil, lutande front, ihålig med tunna väggar (VAGG), två breda fönster 2:1 som rutan
# inifrån (Sanna 21/12: "change the 3d bus to have wider window or 2 wide windows"; ute och inne ska vara samma buss).
# Tre små fönster rakt genom en hel skiva gav en djup tunnel i den nära bilden; den gamla modellen är buss-tre-fonster.glb.
kropp = [(0.16, 0.045), (0.16, 0.128), (0.136, 0.228), (-0.16, 0.228), (-0.16, 0.045)]
VAGG = 0.012
# insidan korallröd som väggen i fönsterbilden inifrån (buss-fonster.png, #E8684D): samma vägg syns genom fönstren utifrån
INNE = 'mat("inne", color=(0.91, 0.41, 0.30), roughness=0.85)'
FONSTER = [(-0.132, -0.014), (0.002, 0.112)]   # x från och till; höjd FZ
FZ, FR = (0.134, 0.192), 0.016
def ruta(x0, x1, z0, z1, r): return rund([(x1, z0), (x0, z0), (x0, z1), (x1, z1)], r)
hal = [ruta(x0, x1, FZ[0], FZ[1], FR) for x0, x1 in FONSTER]
inre = [(0.16 - VAGG, 0.045 + VAGG), (0.16 - VAGG, 0.126), (0.134 - VAGG, 0.228 - VAGG), (-0.16 + VAGG, 0.228 - VAGG), (-0.16 + VAGG, 0.045 + VAGG)]
rader.append(f"kropp = extrude2d({P(rund(kropp, [0.022, 0.03, 0.05, 0.065, 0.022]))}, {f(-B / 2)}, {f(B / 2)}, holes=[{', '.join(P(h) for h in hal)}]) | rot(90, 0, 0) | bevel(all, 0.004, 3)\n  | cut(extrude2d({P(rund(inre, [0.012, 0.02, 0.04, 0.05, 0.012]))}, {f(-B / 2 + VAGG)}, {f(B / 2 - VAGG)}) | rot(90, 0, 0))\n  | {GUL}")
# fodret: ett tunt korallrött skal innanför väggarna (Sculta behåller inte skärverktygets material), med hål vid fönstren
def inset(d): return [(0.16 - d, 0.045 + d), (0.16 - d, 0.126 - d * 0.2), (0.134 - d, 0.228 - d), (-0.16 + d, 0.228 - d), (-0.16 + d, 0.045 + d)]
R_IN = [0.012, 0.02, 0.04, 0.05, 0.012]
F0, F1 = VAGG + 0.0004, VAGG + 0.0019
rader.append(f"inne = extrude2d({P(rund(inset(F0), R_IN))}, {f(-B / 2 + F0)}, {f(B / 2 - F0)}, holes=[{', '.join(P(h) for h in hal)}]) | rot(90, 0, 0)\n  | cut(extrude2d({P(rund(inset(F1), R_IN))}, {f(-B / 2 + F1)}, {f(B / 2 - F1)}) | rot(90, 0, 0))\n  | {INNE}")
# listen runt fönstren på båda sidor, i ljust trä som hjulen, lite utanför väggen (inifrån: buss-fonster-tra.png)
L = 0.0035
LIST = 'mat("list", color=(0.92, 0.79, 0.61), roughness=0.85)'   # ljust trä som hjulen (Sanna 21/12: "make rim of bus windows match wheels")
ringar = []
for x0, x1 in FONSTER:
    for y0, y1 in ((B / 2 - 0.003, B / 2 + 0.0015), (-B / 2 - 0.0015, -B / 2 + 0.003)):
        ringar.append(f"extrude2d({P(ruta(x0 - L, x1 + L, FZ[0] - L, FZ[1] + L, FR + L))}, {f(y0)}, {f(y1)}, holes=[{P(ruta(x0 + 0.0008, x1 - 0.0008, FZ[0] + 0.0008, FZ[1] - 0.0008, FR))}]) | rot(90, 0, 0)")
rader.append("listen = " + ringar[0] + "".join(f"\n  | add({r})" for r in ringar[1:]) + f"\n  | {LIST}")
# den målade randen: en list längs nederkanten, 3 mm utanför skivan
rader.append(f"rand = {skiva([(0.163, 0.062), (0.163, 0.1), (-0.163, 0.1), (-0.163, 0.062)], 0.012, B + 0.006, 0.003)}\n  | {RAND}")
# lyktorna: två träpluggar i fronten
ly = B / 2 - 0.03
rader.append(f"lampor = cyl(0.013, 0.014, segs=24, axis=x) | bevel(all, 0.003, 2) | move(0.163, {f(ly)}, 0.082) | add(cyl(0.013, 0.014, segs=24, axis=x) | bevel(all, 0.003, 2), at=(0.163, {f(-ly)}, 0.082))\n  | {TRA}")
hjul = []
for i, (x, z) in enumerate(HJUL):
    for s in (1, -1):
        n = len(hjul); y = s * HY
        rader.append(f"hjul_{n} = cyl({f(R)}, {f(HT)}, segs=48, axis=y) | bevel(all, 0.01, 4) | move({f(x)}, {f(y)}, {f(z)})\n  | {TRA}")
        # navet: en röd plugg och tre små prickar runt den, så att det syns att hjulet snurrar
        yn = y + s * (HT / 2 + 0.002)
        prickar = " ".join(f"| add(sphere(0.007) | scale(1, 0.5, 1), at=({f(x + 0.03 * math.cos(a))}, {f(yn - s * 0.002)}, {f(z + 0.03 * math.sin(a))}))" for a in (math.pi / 2, math.pi * 7 / 6, math.pi * 11 / 6))
        rader.append(f"nav_{n} = cyl(0.017, 0.012, segs=32, axis=y) | bevel(all, 0.004, 3) | move({f(x)}, {f(yn)}, {f(z)}) {prickar}\n  | {RAND}")
        hjul.append({"mitt": [x, y, z], "r": R})
open("buss.sculta", "w").write("\n".join(rader) + "\n")
json.dump({"hjul": hjul, "langd": 0.32, "hojd": 0.228, "bredd": B, "vagg": VAGG, "fonster": [{"x": [x0, x1], "z": list(FZ), "r": FR} for x0, x1 in FONSTER]}, open("rigg.json", "w"), indent=1)
for vy in ("iso", "quad"):
    r = subprocess.run(["npx", "-y", "sculta-3d", "eval", "--strict", "--critique", "--scene", "--out", "buss.glb", "--render", f"buss-{vy}.png", "--view", vy, "buss.sculta"], capture_output=True, text=True)
    print(vy, "ok" if r.returncode == 0 else "FEL", (r.stdout + r.stderr)[-1800:])
