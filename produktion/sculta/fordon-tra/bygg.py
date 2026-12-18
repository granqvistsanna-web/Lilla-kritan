#!/usr/bin/env python3
"""Trä-leksaksfordonen till Tittut med fordonen i sandlådan (Sanna 2026-12-18: "maybe we should try more simple", ref: gul trätraktor).
En tjock målad träskiva i sidoprofil med rundade hörn (fönstret utskuret), svarta däck, nav i ljust trä. Z upp, m, fronten mot +X.
Skriver <namn>.sculta och rigg.json (hjulens mitt och radie, armens och skopans vridpunkt, i Sculta-koordinater)."""
import json, math, subprocess, sys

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
def skiva(pts, r, tj, y=0.0, hal=None):
    """sidoprofil (x, z) utdragen tjock i Y, centrerad på y"""
    h = f", holes=[{P(rund(hal, 0.012))}]" if hal else ""
    return f"extrude2d({P(rund(pts, r))}, {f(-tj / 2)}, {f(tj / 2)}{h}) | rot(90, 0, 0) | move(0, {f(y)}, 0) | bevel(all, {0.0025 if hal else 0.006}, 3)"

TRA = 'mat("tra", color=(0.93, 0.80, 0.62), roughness=0.85)'
DACK = 'mat("dack", color=(0.17, 0.17, 0.18), roughness=0.95)'

def hjulen(rader, hjul):
    """hjul: [(x, z, r, y)] -> däck + nav per hjul (egna parts, vrids ihop)"""
    for i, (x, z, r, y) in enumerate(hjul):
        bred = 0.026 if r > 0.05 else 0.022
        rader.append(f"hjul_{i} = cyl({f(r)}, {f(bred)}, segs=48, axis=y) | bevel(all, 0.008, 4) | move({f(x)}, {f(y)}, {f(z)})\n  | {DACK}")
        s = 1 if y > 0 else -1
        rader.append(f"nav_{i} = cyl({f(r * 0.55)}, 0.008, segs=40, axis=y) | bevel(all, 0.003, 2) | move({f(x)}, {f(y + s * (bred / 2 + 0.002))}, {f(z)})"
                     f" | add(sphere({f(r * 0.2)}) | scale(1, 0.7, 1), at=({f(x)}, {f(y + s * (bred / 2 + 0.008))}, {f(z)}))\n  | {TRA}")

def fordon(namn, farg, kropp, hal, hjul, extra=(), rigg_extra=None, tj=0.05):
    rader = [f"# {namn}: trä-leksak, skriven av bygg.py (ändra där).",
             f"kropp = {skiva(kropp, 0.022, tj, hal=hal)}\n  | mat(\"{namn}\", color={farg}, roughness=0.8)"] + list(extra)
    hjulen(rader, hjul)
    open(f"{namn}.sculta", "w").write("\n".join(rader) + "\n")
    rigg = {"hjul": [{"mitt": [x, y, z], "r": r} for x, z, r, y in hjul]} | (rigg_extra or {})
    return rigg

Y = 0.025 + 0.018   # hjulens mitt i Y: utanför skivan
rigg = {}
# traktorn: grön, låg motor fram, hög hytt bak med fönster, pinne som avgasrör, stora bakhjul
rigg["traktor"] = fordon("traktor", "(0.36, 0.66, 0.30)",
    [(0.125, 0.045), (0.125, 0.12), (0.0, 0.125), (-0.012, 0.235), (-0.125, 0.235), (-0.135, 0.06), (-0.125, 0.045)],
    [(-0.03, 0.15), (-0.11, 0.15), (-0.105, 0.21), (-0.035, 0.21)],
    [(-0.075, 0.068, 0.068, Y), (-0.075, 0.068, 0.068, -Y), (0.075, 0.046, 0.046, Y), (0.075, 0.046, 0.046, -Y)],
    extra=[f"avgas = cyl(0.009, 0.05, segs=24) | move(0.075, 0, 0.145) | add(sphere(0.013) | scale(1, 1, 0.75), at=(0.075, 0, 0.172))\n  | {TRA}"])
# grävskopan: gul kropp med hytt, en arm i trä (egen skiva) och en skopa, vridpunkt i armens rot och armens topp
arm = [(-0.015, 0.1), (0.105, 0.17), (0.165, 0.1), (0.19, 0.115), (0.115, 0.205), (-0.02, 0.135)]   # ett böjt band: undre kanten åt höger, övre tillbaka
rigg["gravskopa"] = fordon("gravskopa", "(0.97, 0.76, 0.22)",
    [(0.08, 0.04), (0.085, 0.105), (-0.02, 0.11), (-0.03, 0.2), (-0.135, 0.2), (-0.14, 0.04)],   # låg hytt: ryms bakom sandhögen
    [(-0.05, 0.135), (-0.11, 0.135), (-0.105, 0.178), (-0.055, 0.178)],
    [(-0.09, 0.05, 0.05, Y), (-0.09, 0.05, 0.05, -Y), (0.045, 0.05, 0.05, Y), (0.045, 0.05, 0.05, -Y)],
    extra=[f"arm = {skiva(arm, 0.016, 0.022)}\n  | mat(\"arm\", color=(0.93, 0.55, 0.18), roughness=0.8)",
           f"led = cyl(0.012, 0.072, segs=24, axis=y) | move(0.0, 0, 0.12) | add(cyl(0.01, 0.04, segs=24, axis=y), at=(0.175, 0, 0.12))\n  | {TRA}",
           f"skopa = {skiva([(0.16, 0.13), (0.215, 0.125), (0.235, 0.06), (0.2, 0.06), (0.195, 0.1), (0.165, 0.105)], 0.01, 0.06)}\n  | mat(\"skopa\", color=(0.45, 0.45, 0.47), roughness=0.8)"],
    rigg_extra={"arm": [0.0, 0.0, 0.12], "skopa": [0.175, 0.0, 0.12]})
# lastbilen: röd hytt fram med fönster, blått flak bak (en öppen låda i trä), tre hjul per sida. Trä som de andra (Sanna 2026-12-18: "Keep all wooden")
rigg["lastbil"] = fordon("lastbil", "(0.89, 0.33, 0.26)",
    [(0.15, 0.045), (0.15, 0.14), (0.125, 0.215), (0.03, 0.215), (0.03, 0.09), (-0.165, 0.09), (-0.165, 0.045)],
    [(0.05, 0.14), (0.11, 0.14), (0.125, 0.195), (0.055, 0.195)],
    [(0.095, 0.041, 0.041, Y), (0.095, 0.041, 0.041, -Y), (-0.042, 0.041, 0.041, Y), (-0.042, 0.041, 0.041, -Y), (-0.135, 0.041, 0.041, Y), (-0.135, 0.041, 0.041, -Y)],   # bakhjulen med luft emellan
    extra=[f"flak = box(0.19, 0.11, 0.075) | bevel(all, 0.008, 3) | cut(box(0.17, 0.09, 0.08), at=(0.0, 0, 0.02)) | move(-0.07, 0, 0.13)\n  | mat(\"flak\", color=(0.38, 0.62, 0.88), roughness=0.8)"])
json.dump(rigg, open("rigg.json", "w"), indent=1)
for n in rigg:
    r = subprocess.run(["npx", "-y", "sculta-3d", "eval", "--strict", "--scene", "--out", f"{n}.glb", "--render", f"{n}.png", "--view", "iso", f"{n}.sculta"], capture_output=True, text=True)
    print(n, "ok" if r.returncode == 0 else r.stdout[-1500:] + r.stderr[-1500:])
