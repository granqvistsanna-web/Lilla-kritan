#!/usr/bin/env python3
"""125: skriver ut ljud som krockar. Ett djurljud i taget, och aldrig under Malins replik.
Läser SLAG, TEXT, LJUDEN och ALGEN ur src/main.rs och ljudfilernas längd med ffprobe. Replikens längd är uppskattad
(0,3 s + 0,065 s per tecken) tills rösten finns. Kör: python3 ljudkrock.py   (tomt = inga krockar)"""
import re, subprocess, pathlib
H = pathlib.Path(__file__).parent; ROT = H / '../../..'
src = (H / 'src/main.rs').read_text()
def tabell(namn): return src.split(f'const {namn}:')[1].split('];')[0]
slag, t = {}, 0.
for n, l in re.findall(r'\("(\w+)", ([\d.]+)\)', tabell('SLAG')): slag[n] = t; t += float(l)
rader = [(slag[n] + float(s), slag[n] + float(s) + 0.3 + 0.065 * len(x), x) for n, s, x in re.findall(r'\("(\w+)", ([\d.]+), "([^"]+)"\)', tabell('TEXT'))]
DJUR = ('noff', 'rav', 'fagel', 'ooh', 'fniss', 'mmm', 'bett', 'nos', 'mums', 'gasp')   # röster; klink, skrammel, krita och steg får ligga under
ljud = []
for tab in ('LJUDEN', 'ALGEN'):
    for n, s, fil, l in re.findall(r'\("(\w+)", ([\d.]+), "([^"]+)", [\d.]+, ([\d.]+)\)', tabell(tab)):
        if not fil.startswith(DJUR): continue
        d = float(l) or float(subprocess.run(['ffprobe', '-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', ROT / f'assets/ljud/effekter/{fil}.m4a'], capture_output=True, text=True).stdout)
        ljud.append((slag[n] + float(s), slag[n] + float(s) + d, f'{n} {fil.split("/")[1]}'))
ljud.sort()
for a0, a1, an in ljud:
    for r0, r1, x in rader:
        if a0 < r1 and r0 < a1 - 0.05: print(f'{an} ({a0:.2f}–{a1:.2f}) under repliken "{x}" ({r0:.2f}–{r1:.2f})')
for (a0, a1, an), (b0, b1, bn) in zip(ljud, ljud[1:]):
    if b0 < a1 - 0.05 and not (an.split()[1].startswith('bett') or bn.split()[1].startswith('bett')): print(f'{an} ({a0:.2f}–{a1:.2f}) och {bn} ({b0:.2f}–{b1:.2f}) samtidigt')
