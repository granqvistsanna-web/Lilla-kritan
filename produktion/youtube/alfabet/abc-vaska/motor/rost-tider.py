#!/usr/bin/env python3
"""Malins röst mot slagens tider i en ABC väska-film: parar varje replik i slagens text med en rad i rost.txt, mäter röstfilerna
och visar var rösten inte får plats (under 0,6 s till nästa replik, eller slut efter slagets slut).

  python3 motor/rost-tider.py s            (från abc-vaska/)

Sist skrivs listan till kroken `rost` i <bokstav>/src/film.rs. Ändrar ingenting.
"""
import re, subprocess, sys
from pathlib import Path

HAR = Path(__file__).resolve().parents[1]
ROT = HAR.parents[3]
b = sys.argv[1]
manus = HAR.parent / (f"packa-{b}" if b in "bk" else f"abc-vaska-{b}") / "rost.txt"
mapp = ROT / f"assets/ljud/roster/alfabet/{'packa' if b == 'b' else 'abc-vaska'}-{b}"
ordl = lambda s: [w for w in (re.sub(r"[^\wåäöÅÄÖ]", "", x) for x in s.split()) if w]
rader = [(l.split()[0], ordl(re.sub(r"^\S+\s+(\[[^\]]*\]\s*)?", "", l.strip()))) for l in manus.read_text().splitlines() if l.strip()]


def lika(text, rad):   # en ensam stor bokstav i filmens text är bokstavens namn i manuset (S = Ess)
    return len(text) == len(rad) and all(a.lower() == c.lower() or (len(a) == 1 and a.isupper()) for a, c in zip(text, rad))


slag, t = [], 0.0
for m in re.finditer(r'slag\("(\w+)", \w+, ([\d.]+), &\[(.*?)\]\)', (HAR / b / "src/film.rs").read_text()):
    d = float(m[2])
    slag.append((m[1], t, d, [(float(a), x) for a, x in re.findall(r'\(([\d.]+), "([^"]*)"\)', m[3])]))
    t += d
langd = lambda i: float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(mapp / f"{i}.m4a")],
                                       capture_output=True, text=True).stdout or 0)
rep, nasta, anv = [], 0, set()
for sid, t0, d, text in slag:
    for s, x in text:
        k = next((i for i in range(nasta, len(rader)) if lika(ordl(x), rader[i][1])), None)
        if k is None: k = next((i for i in range(len(rader)) if lika(ordl(x), rader[i][1])), None)
        if k is None: sys.exit(f"{sid}: ingen rad i rost.txt för {x!r}")
        if nasta <= k < nasta + 12: nasta = k + 1      # en replik som lagts till sist i rost.txt (B) flyttar inte fram listan
        anv.add(k)
        rep.append((sid, t0, d, s, x, rader[k][0], langd(rader[k][0])))
fel = 0
for n, (sid, t0, d, s, x, i, l) in enumerate(rep):
    slut = t0 + s + l
    paus = rep[n + 1][1] + rep[n + 1][3] - slut if n + 1 < len(rep) else 9
    kvar = t0 + d - slut
    flagga = ("  PAUS" if paus < 0.6 else "") + ("  ÖVER SLAGET" if kvar < 0.15 else "")
    fel += bool(flagga)
    print(f"{sid:3} {s:5.1f}  {l:4.2f} s  paus {paus:5.2f}  kvar i slaget {kvar:5.2f}  {i:42} {x}{flagga}")
print(f"\n{len(rep)} repliker i filmen, {len(anv)} av {len(rader)} rader använda, {fel} att rätta, filmen {t:.1f} s")
for k, (i, _) in enumerate(rader):
    if k not in anv: print("  används inte:", i)
print("\nconst ROST: &[&str] = &[" + ", ".join(f'"{r[5] if r[6] else ""}"' for r in rep) + "];")

# älgens stämningsljud (verktyg/algljud.json): där ansiktet visar känslan i alla filmer, minst 0,3 s från Malins röst, annars inget
import json
karta = {r["namn"]: r["filer"] for r in json.loads((ROT / "verktyg/algljud.json").read_text())["reaktioner"]}
rost = [(t0 + s, t0 + s + l) for _, t0, _, s, _, _, l in rep]
tid = {sid: (t0, d) for sid, t0, d, _ in slag}
alg, n = [], sum(map(ord, b)) - 97      # "ae" är två tecken
for sid, s0, namn, v in (("1a", 0.3, "aha", 0), ("2i", 0.5, "hihi", 0), ("3a", 0.3, "hmm", 0), ("3g", 2.4, "hmpf", 0), ("4i", 0.5, "hihi", 1), ("f2", 2.2, "suck", 0)):
    if sid not in tid: continue      # slaget är struket i den här filmen
    f = karta[namn][(n + v) % len(karta[namn])]; t0, d = tid[sid]; s = s0      # v: en annan fil andra gången samma känsla kommer
    while s + f["langd"] < d - 0.1 and any(a - 0.3 < t0 + s + f["langd"] and t0 + s < c + 0.3 for a, c in rost): s = round(s + 0.1, 1)
    if s + f["langd"] < d - 0.1: alg.append(f'("{sid}", {s}, "{f["fil"]}", {10 ** (f["db"] / 20) / 0.421:.2f})')
print("const ALG: &[(&str, f64, &str, f64)] = &[" + ", ".join(alg) + "];")
