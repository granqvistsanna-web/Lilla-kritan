# slagens starttider ur SLAG i src/video.rs: python3 prov/tid.py a3+1.5 g6+2 …
import re, sys, pathlib
s = pathlib.Path(__file__).parent.parent.joinpath("src/video.rs").read_text()
sl = re.findall(r'slag\("(\w+)", \w+, ([\d.]+)', s); t = 0; T = {}
for i, d in sl: T[i] = t; t += float(d)
T["slut"] = t
if len(sys.argv) == 1: print(T)
for a in sys.argv[1:]:
    i, _, o = a.partition("+"); print(f"{T[i] + float(o or 0):.2f}s", end=",")
