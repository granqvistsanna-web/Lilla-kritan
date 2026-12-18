#!/usr/bin/env python3
"""097 v3 (feedback Sanna 2026-12-18 kväll): raderna, ljuden och kritans teckningar flyttade ur v2:s data (data/v2/, ur three.js-scenen).

  python3 avsnitt/097-motsatser-i-boken-2/fframes/rader-v3.py   → data/rader.json, data/ljud.json, data/mal.json

- 0:32 "skip this scene": himmelscenen (07, 08) borta, solen sitter i himlen från början.
- 0:55 glassen efter leken: 01–06, rutschkanan och snabeln (21–31), "Åh, vilken varm dag!" (32, de går tillbaka), värmen och glassarna (09–20).
- 1:31 elefantljudet: elefant-trut-3 → elefant-trut-4 (ny, mjukare, ElevenLabs SFX 18/12).
- 0:46 (feedback 18/12 sent) ny rad 24c: kycklingen springer snabbt fram och tillbaka, elefanten går långsamt, fyra stora kliv (ny replik).
- 3:06 parasollet: 33 skuggan, 34 "Ja, bra idé!", 34b kritan ritar parasollet (ny replik), 34c "Ett parasoll! Nu blir det skugga." (ny), de sätter sig under det.
Varje händelse i v2 flyttas med sin rad (samma tid in i raden). Rad 34:s gamla gång och de nya raderna läggs till här.
"""
import json, math, subprocess
from pathlib import Path

HAR = Path(__file__).parent
ROT = HAR.parents[2]
V2 = HAR / 'data/v2'
rj = json.loads((V2 / 'rader.json').read_text())
LJ = json.loads((V2 / 'ljud.json').read_text())
MAL = json.loads((V2 / 'mal.json').read_text())
RM = 'assets/ljud/roster/motsatser-i-boken-2/'
FX = lambda n, i=1: f'assets/ljud/effekter/{n}/{n}-{i}.m4a'

def langd(f): return round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', str(ROT / f)], capture_output=True, text=True).stdout), 2)
def topp(f):
    ut = subprocess.run(['ffmpeg', '-i', str(ROT / f), '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(ut.split('max_volume:')[1].split('dB')[0])
jamn = lambda f, v: v * 2.5 * 10 ** ((-6 - topp(f)) / 20)   # som v2:s ljud.json: vol × 2,5, filen till −6 dBFS topp

ROST = rj['ROST'] + [['34b-kritan-ritar-nagot', langd(RM + '34b-kritan-ritar-nagot.m4a'), 'Kritan ritar något. Vad blir det?'],
                     ['34c-ett-parasoll', langd(RM + '34c-ett-parasoll.m4a'), 'Ett parasoll! Nu blir det skugga.'],
                     ['24c-springer-snabbt', langd(RM + '24c-springer-snabbt.m4a'), 'Titta! Kycklingen springer snabbt, snabbt, snabbt! Och elefanten går långsamt … långsamt.']]
N = {r[0].split('-')[0]: i + 1 for i, r in enumerate(ROST)}
L = lambda nr: ROST[N[nr] - 1][1]
GLES, GISS = 1.1, 3.0
gamla = {r['id']: r for r in rj['RAD']}

ORDNING = ['01', '02', '03', '04', '05', '06', '21', '22b', '23', '24', '24b', '24c', '25', '26', '27', '28', '29', '30', '31', '32',
           '09', '10', '11', '12', '13', '14', '15', '16', '17', '18', '18b', '18c', '18d', '19', '20', '33', '34', '34b', '34c', '35', '36', '37', '38', '39']
NYA = {
    '24c': dict(d=0.4 + L('24c') + 0.9, malin=[[N['24c'], 0.4]], ljud=[], plats='Helbild',
                bild='Kycklingen springer snabbt fram och tillbaka (fyra rusningar), elefanten går långsamt, fyra stora kliv (Sanna 18/12 0:46)'),
    '32': dict(d=5.0, bild='Helbild: de går tillbaka till mitten, kycklingen tultar framför elefanten. Värmen flimrar'),
    '34': dict(d=0.5 + L('34') + GLES, malin=[[N['34'], 0.5]], ljud=[], plats='Elefanten och kycklingen', bild='De nickar'),
    '34b': dict(d=0.8 + L('34b') + GISS, malin=[[N['34b'], 0.8]], ljud=[['krita-ritar/krita-ritar-4', 0, 0.45]], plats='Gräset bakom dem, kritan ritar',
                bild='Kritan ritar ett parasoll bakom dem. **Gisspaus 3 s**'),
    '34c': dict(d=0.6 + L('34c') + 2.2, malin=[[N['34c'], 0.6]], ljud=[['pop/pop-2', 0.1, 0.4], ['glitter/glitter-1', 0.2, 0.45]], plats='Parasollet',
                bild='Parasollet fylls i och poppar upp, de går in under det och sätter sig i skuggan'),
}
RAD, s = [], 0.
for id in ORDNING:
    r = {**gamla.get(id, {'id': id, 'malin': [], 'ljud': []}), **NYA.get(id, {})}
    r['id'], r['s'] = id, round(s, 3)
    r['ljud'] = [[f.replace('elefant-trut-3', 'elefant-trut-4'), *x] for f, *x in r.get('ljud', [])]
    RAD.append(r); s += r['d']
S = {r['id']: r['s'] for r in RAD}
RUST_SLUT = S['39'] + 3.05   # tider.rs: sista raden 3,05 s

# ---- ljuden: varje v2-händelse med sin rad ----
gs = sorted(((r['s'], r['id']) for r in rj['RAD']))
def gammal_rad(t): return [i for s0, i in gs if s0 <= t + 1e-6][-1]
TRUT3, TRUT4 = FX('elefant-trut', 3), FX('elefant-trut', 4)
k34 = jamn(TRUT4, 1) / jamn(TRUT3, 1)
ljud = []
for e in LJ:
    e = dict(e)
    if e.get('loop') and 'lekplatsljud' in e['fil']: e['langd'] = round(RUST_SLUT - e['t'], 2); ljud.append(e); continue
    id = gammal_rad(e['t'])
    if id in ('07', '08', '34'): continue
    e['t'] = round(S[id] + e['t'] - gamla[id]['s'], 3)
    if e['fil'] == TRUT3: e['fil'], e['vol'] = TRUT4, round(e['vol'] * k34, 3)
    ljud.append(e)
vol = lambda namn: next(e['vol'] for e in LJ if e['fil'].endswith(namn))
mal = lambda id, d: {'t': round(S[id] + d, 3), 'fil': RM + ROST[N[id] - 1][0] + '.m4a', 'vol': 2.5}
ljud += [mal('24c', 0.4), mal('34', 0.5), mal('34b', 0.8), mal('34c', 0.6),
         {'t': round(S['34b'] + 0.75, 3), 'fil': FX('krita-ritar', 2), 'vol': 1.2, 'langd': 3.25, 'loop': True, 'fade': 0.4},
         {'t': round(S['34c'] + 0.1, 3), 'fil': FX('pop', 2), 'vol': vol('pop-2.m4a')},
         {'t': round(S['34c'] + 0.2, 3), 'fil': FX('glitter'), 'vol': vol('glitter-1.m4a')}]
# 24c: kycklingens fötter i rusningarna (tider.rs DASH), elefantens fyra kliv (EKLIV)
DASH, EKLIV = [0.9, 1.7, 2.5, 3.3], [0.5, 7.7]
for a in DASH:
    for i, t0 in enumerate([0.08, 0.24, 0.40, 0.56]): ljud.append({'t': round(S['24c'] + a + t0, 3), 'fil': FX('smasteg', 1 + i % 2), 'vol': vol('smasteg-1.m4a') if i % 2 == 0 else vol('smasteg-2.m4a')})
for j in range(4): ljud.append({'t': round(S['24c'] + EKLIV[0] + (EKLIV[1] - EKLIV[0]) * (j + 0.85) / 4, 3), 'fil': FX('steg', 1 + j % 2), 'vol': 15.0})
# stegen: 32 (elefanten EVR → E0, kycklingen runt framför) och 34c (in under parasollet)
for t0, n in [(0.55, 1), (1.35, 2), (2.15, 1), (2.95, 2)]: ljud.append({'t': round(S['32'] + t0, 3), 'fil': FX('steg', n), 'vol': 15.0})
for t0, n in [(0.45, 1), (0.85, 2), (1.6, 1), (2.0, 2), (2.6, 1)]: ljud.append({'t': round(S['32'] + t0, 3), 'fil': FX('smasteg', n), 'vol': vol('smasteg-1.m4a') if n == 1 else vol('smasteg-2.m4a')})
for t0, n in [(1.45, 1), (2.05, 2)]: ljud.append({'t': round(S['34c'] + t0, 3), 'fil': FX('steg', n), 'vol': 15.0})
for t0, n in [(1.55, 1), (1.95, 2)]: ljud.append({'t': round(S['34c'] + t0, 3), 'fil': FX('smasteg', n), 'vol': vol('smasteg-1.m4a') if n == 1 else vol('smasteg-2.m4a')})
ljud.append({'t': round(S['34c'] + 2.75, 3), 'fil': FX('hopp-mjuk', 3), 'vol': vol('hopp-mjuk-3.m4a')})
ljud.sort(key=lambda e: e['t'])

# ---- kritans teckningar: solen bort, glassarna flyttade, parasollet nytt ----
def flytta(t): id = gammal_rad(t); return round(S[id] + t - gamla[id]['s'], 3)
RIT = []
for d in MAL['RIT']:
    if d['namn'] == 'sol': continue
    d = dict(d); d['T'] = {k: [flytta(a), flytta(b)] for k, (a, b) in d['T'].items()}; d['fyll'] = [flytta(x) for x in d['fyll']]; RIT.append(d)
PK = json.loads((HAR / 'data/parasoll-kontur.json').read_text())
PX, PZ, PH, SIDA = 0.20, 0.03, 0.62, 0.075   # tider.rs PARASOLL
PR = {'ox': 12, 'oy': 26, 'w': 931, 'h': 1197, 'W': 954, 'H': 1240}
pw = PH * PR['w'] / PR['h']
ms34c = S['34c'] + 0.6
pf = [round(ms34c - 1.05, 3), round(ms34c - 0.45, 3)]   # tider.rs pf
b = S['34b']
RIT.append({'namn': 'parasoll', 'T': {'in': [b + 0.3, b + 0.7], 'rit': [b + 0.75, b + 4.0], 'vanta': [b + 4.15, pf[0] - 0.05], 'ut': [ms34c + 0.3, ms34c + 1.1]},
            'fyll': pf, 'vanta': [190, -150], 'r': PR, 'bb': [-pw / 2, 0, pw / 2, PH], 'matris': [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, PX, SIDA, PZ, 1],
            'farg': 'hsl(4 66% 30%)', 'drag': [PK['d']] + PK['detaljer'], 'gnista': 44, 'tona': 0.2})
MAL['RIT'] = RIT

ut = {**rj, 'RAD': RAD, 'ROST': ROST, 'DURATION': round(S['39'] + 7.75, 3)}
(HAR / 'data/rader.json').write_text(json.dumps(ut, ensure_ascii=False, indent=1))
(HAR / 'data/ljud.json').write_text(json.dumps(ljud, ensure_ascii=False, separators=(',', ':')))
(HAR / 'data/mal.json').write_text(json.dumps(MAL, ensure_ascii=False))
print(f"{len(RAD)} rader, {len(ljud)} ljud, längd {RUST_SLUT:.2f} s (v2 {gamla['39']['s'] + 3.05:.2f})")
for r in RAD: print(f"{r['id']:>4} {int(r['s'] // 60)}:{r['s'] % 60:05.2f}  {r['d']:.2f}")
