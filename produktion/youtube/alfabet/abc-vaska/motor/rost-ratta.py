#!/usr/bin/env python3
"""Flyttar repliker och förlänger slag i <bokstav>/src/film.rs så att Malins röst får plats, och lägger in kroken `rost`.

  python3 motor/rost-ratta.py d            (från abc-vaska/; kör motor/rost-tider.py d efteråt och titta på resultatet)

Regler: minst 0,6 s från en repliks slut till nästa replik, rösten slutar minst 0,3 s före slagets slut. En replik flyttas bara senare,
ett slag blir bara längre. Orden i uppräkningarna (ett ord, i f1, h1 och g-slagen) följer sakerna i bild och rörs inte.
"""
import re, subprocess, sys
from pathlib import Path
HAR = Path(__file__).resolve().parents[1]; ROT = HAR.parents[3]
b = sys.argv[1]; fil = HAR / b / "src/film.rs"; s = fil.read_text()
assert "fn rost(" not in s, "filmen har redan rösten"
ut = subprocess.run(["python3", str(HAR / "motor/rost-tider.py"), b], capture_output=True, text=True, check=True).stdout.splitlines()
ROSTRAD = next(l for l in ut if l.startswith("const ROST")); ids = re.findall(r'"([^"]+)"', ROSTRAD)
langd = lambda i: float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(ROT / f"assets/ljud/roster/alfabet/abc-vaska-{b}/{i}.m4a")], capture_output=True, text=True).stdout)
ms = list(re.finditer(r'slag\("(\w+)", (\w+), ([\d.]+), &\[(.*?)\]\)', s))
slag = [[m[1], m[2], float(m[3]), [[float(a), x] for a, x in re.findall(r'\(([\d.]+), "([^"]*)"\)', m[4])]] for m in ms]
ordet = lambda sid, x: len(x.split()) == 1 and sid[0] in "fgh"      # ett ord i en uppräkning
n, slut, forra = 0, -9.0, None      # slut: förra replikens slut räknat från det här slagets start
for sl in slag:
    sid, _, d, text = sl; d0 = d; skift = 0.0
    for r in text:
        l = langd(ids[n]); n += 1
        if not ordet(sid, r[1]) and r[0] < slut + 0.6:
            if text.index(r) == 0 and forra is not None and not re.match(r"\dg$", forra[0]): forra[2] = round(forra[2] + slut + 0.6 - r[0] + 0.04, 1)      # förra slaget blir längre
            else: ny = round(slut + 0.6 + 0.04, 1); skift = ny - r[0]; r[0] = ny
        slut = r[0] + l
    if text and slut > sl[2] - 0.3: sl[2] = round(slut + 0.3 + 0.04, 1)
    if sid == "a1": sl[2] = round(max(sl[2], d0 + skift), 1)      # pausen efter "Vart ska älgen?" behålls
    slut -= sl[2]; forra = sl
    if not text: slut = min(slut, -0.6) if False else slut
for m, (sid, vy, d, text) in reversed(list(zip(ms, slag))):
    ny = f'slag("{sid}", {vy}, {d}, &[' + ", ".join(f'({a}, "{x}")' for a, x in text) + "])"
    if ny != m[0]: print(m[0][:110], "\n  →", ny[:110]); s = s[:m.start()] + ny + s[m.end():]
a = "    fn film(&self) -> Film { FILM }\n"; assert s.count(a) == 1
s = s.replace(a, a + f"    fn rost(&self) -> (&'static str, &'static [&'static str]) {{ (\"alfabet/abc-vaska-{b}\", ROST) }}\n")
i = s.index("impl Bokstav for"); s = s[:i] + "/// Malins repliker i slagens ordning (motor/rost-tider.py skriver listan)\n" + ROSTRAD + "\n\n" + s[i:]
fil.write_text(s)
