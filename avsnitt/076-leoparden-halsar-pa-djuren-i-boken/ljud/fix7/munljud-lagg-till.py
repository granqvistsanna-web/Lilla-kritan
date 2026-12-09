#!/usr/bin/env python3
"""Lägger till ljudens styrka (50 per s, 0–1) i scener/boken/munljud.json för djurljud som saknas, så att munnen följer ljudet.
  python3 munljud-lagg-till.py <munljud.json> fil … (fil = 'mapp/namn' under assets/ljud/effekter, utan .m4a)
Skalan: RMS per 20 ms delat med 0,5 × ljudets högsta RMS, högst 1 (som de befintliga i 076, kalibrerat på pip-mjau-2)."""
import json, subprocess, sys, array
mj = sys.argv[1]; d = json.load(open(mj)); HZ = d['hz']
for f in sys.argv[2:]:
    raw = subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f'assets/ljud/effekter/{f}.m4a', '-ac', '1', '-ar', '8000', '-f', 's16le', '-'], capture_output=True).stdout
    a = array.array('h', raw); n = 8000 // HZ
    rms = [(sum(x * x for x in a[i:i + n]) / n) ** 0.5 for i in range(0, len(a) - n + 1, n)]
    top = max(rms) or 1
    d['env'][f] = [round(min(1.0, r / (0.5 * top)), 2) for r in rms]
    print(f, len(rms))
json.dump(d, open(mj, 'w'), separators=(',', ':'))
