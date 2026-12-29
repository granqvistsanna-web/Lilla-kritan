#!/usr/bin/env python3
"""125: skriver ut ljud som krockar. Ett djurljud i taget, aldrig under Malins replik, och 0,2 s mellan replikerna.
Läser SLAG, ROST, LJUDEN och ALGEN ur src/main.rs och filernas längd med ffprobe. Kör: python3 ljudkrock.py   (tomt = inga krockar)"""
import re, subprocess, pathlib
H = pathlib.Path(__file__).parent; ROT = H / '../../..'
src = (H / 'src/main.rs').read_text()
def tabell(namn): return src.split(f'const {namn}:')[1].split('];')[0]
slag, t = {}, 0.
for n, l in re.findall(r'\("(\w+)", ([\d.]+)\)', tabell('SLAG')): slag[n] = t; t += float(l)
def langd(fil): return float(subprocess.run(['ffprobe', '-v', '0', '-show_entries', 'format=duration', '-of', 'csv=p=0', next((ROT / 'assets/ljud').glob(fil))], capture_output=True, text=True).stdout)
rader = [(slag[n] + float(s), slag[n] + float(s) + langd(f'roster/{"rakna-snogubbens-knappar" if x in ("02-ett", "03-tva", "04-tre", "05-fyra") else "algen-dukar-till-fika"}/{x}.m4a'), x) for n, s, x in re.findall(r'\("(\w+)", ([\d.]+), "([^"]+)"\)', tabell('ROST'))]
for (a0, a1, an), (b0, b1, bn) in zip(rader, rader[1:]):
    if b0 < a1 + 0.05: print(f'replikerna {an} ({a0:.2f}–{a1:.2f}) och {bn} ({b0:.2f}) för tätt')
DJUR = ('alg', 'noff', 'rav', 'fagel', 'ooh', 'fniss', 'mmm', 'bett', 'nos', 'mums', 'gasp')   # röster; klink, skrammel, krita och steg får ligga under
ljud = []
for tab in ('LJUDEN', 'ALGEN'):
    for n, s, fil, l in re.findall(r'\("(\w+)", ([\d.]+), "([^"]+)", [\d.]+, ([\d.]+)\)', tabell(tab)):
        if not fil.startswith(DJUR): continue
        d = float(l) or langd(f'effekter/{fil}.m4a')
        ljud.append((slag[n] + float(s), slag[n] + float(s) + d, f'{n} {fil.split("/")[1]}'))
ljud.sort()
for a0, a1, an in ljud:
    for r0, r1, x in rader:
        if a0 < r1 and r0 < a1 - 0.05: print(f'{an} ({a0:.2f}–{a1:.2f}) under repliken "{x}" ({r0:.2f}–{r1:.2f})')
for (a0, a1, an), (b0, b1, bn) in zip(ljud, ljud[1:]):
    if b0 < a1 - 0.05 and not (an.split()[1].startswith('bett') or bn.split()[1].startswith('bett')): print(f'{an} ({a0:.2f}–{a1:.2f}) och {bn} ({b0:.2f}–{b1:.2f}) samtidigt')
