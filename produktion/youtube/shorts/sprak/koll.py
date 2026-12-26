#!/usr/bin/env python3
"""Hörs varje replik hel och på rätt tid i den färdiga shorten? Letar upp avsnittets röstfiler i shortens ljud. Kör från repots rot:
  python3 produktion/youtube/shorts/sprak/koll.py [ID-SPRÅK …]     (utan namn: alla KLAR i köloggen)"""
import sys; sys.dont_write_bytecode = True
import json, gor
G = {'-'.join(x.split()[1:3]) for x in open(gor.HAR / 'ko1.txt.logg') if x.startswith('KLAR')}   # bara det som renderats här, inte äldre engelska shorts (ofta i iCloud)
P, K = json.loads(gor.PLAN.read_text()), gor.las_klipp()
for i, k in K.items():
    for l in ('en', 'de', 'pl'):
        n = f'{i}-{l}'
        if n not in G or n not in P or 'a' not in P[n] or (sys.argv[1:] and n not in sys.argv[1:]): continue
        r, f = P[n], gor.utfil(k, l)
        if not f.exists(): continue
        fel, D = [], gor.langd(str(f)); d = round(r['b'] - r['a'], 2)
        if abs(D - d) > 0.1: fel.append(f'längd {D} mot {d}')
        med = [x for x in gor.roster(gor.tider(k['avs']), l) if r['a'] - .05 <= x[1] < r['b'] - .05]
        if len(med) != len(r['srt']): fel.append('antal repliker')
        for namn, t, fil in med:
            L = gor.langd(fil); p, s = gor.lage(str(f), fil, t - r['a'], 1.0) if t - r['a'] + L < D else (None, 0)
            if p is None or abs(p - (t - r['a'])) > 0.08 or s < 0.4: fel.append(f'{namn}: {p} mot {t - r["a"]:.2f}, säkerhet {s}')
            if t - r['a'] + L > D - 0.2: fel.append(f'{namn} slutar i toningen')
        print(n, 'FEL ' + '; '.join(fel) if fel else f'ok, {len(med)} repliker hela')
