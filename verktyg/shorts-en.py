#!/usr/bin/env python3
"""Engelska Shorts ur en bilderboks svenska Shorts (2026-12-04).

python3 verktyg/shorts-en.py produktion/youtube/shorts/<namn>
  läser <namn>/klipp.sh (svenska), skriver <namn>/en/klipp.sh (samma klipp ur film/avsnitt-NNN-en.mp4, scenen med ?en)
  och efter renderingen (--srt) en .srt per klipp ur rader-en.json och en/rost.txt.

Tiderna flyttas rad för rad: svensk och engelsk scen har samma rader (rader.json / rader-en.json, samma id), bara olika
långa. En tid i en rad flyttas i proportion till radens längd. Klippen börjar och slutar på radskarvar, så de blir exakta;
fast/motiv/kam (scentid) hamnar ungefär rätt och kontrolleras i kontaktarket.
"""
import json, re, subprocess, sys
from pathlib import Path

ROT = Path(__file__).resolve().parent.parent
mapp = Path(sys.argv[1]); srt = '--srt' in sys.argv
sv = (ROT / mapp / 'klipp.sh').read_text()
F = re.search(r'^F=(\S+?);', sv, re.M).group(1)
scen, sv_start = re.search(r'"(avsnitt/\S+/scener/\S+) ([\d.]+)"', sv).groups(); sv_start = float(sv_start)
if sv.count('scener/') > 1: sys.exit('bara en scen per avsnitt stöds')
S = ROT / scen; namn = S.name

def langd(p): return float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout)
def rader(x):
    r, acc = [], 0
    for i in json.load(open(S / f'rader{x}.json'))['RADER']:
        if i['id'] == '00': continue
        r.append((i['id'], acc, i['d'], i.get('malin', []))); acc += i['d']
    return r
RS, RE = rader(''), rader('-en')
assert [a[0] for a in RS] == [a[0] for a in RE], 'raderna skiljer sig'

F_EN = F.replace('.mp4', '-en.mp4')
avsnitt = ROT / F_EN.split('/film/')[0]
pren = ROT / 'produktion/youtube/prenumerera/prenumerera-en.mp4'
en_start = round(langd(ROT / F_EN) - langd(S / f'{namn}-en.mp4') - langd(pren), 3)   # intro-en
assert 3 < en_start < 6, f'konstig introlängd {en_start}'

def scen_en(t):   # svensk scentid → engelsk scentid
    for (_, s, d, _), (_, s2, d2, _) in zip(RS, RE):
        if t <= s + d + 1e-6: return round(s2 + max(0, t - s) / d * d2, 2)
    return round(t - RS[-1][1] - RS[-1][2] + RE[-1][1] + RE[-1][2], 2)
def film_en(t): return round(scen_en(float(t) - sv_start) + en_start, 2)
def intervall(f): return re.sub(r'(?:(?<=^)|(?<=[,;]))([\d.]+)-([\d.]+)(?=:)', lambda m: f'{scen_en(float(m[1]))}-{scen_en(float(m[2]))}', f)

klipp, ut = [], []
for rad in sv.split('<<L\n', 1)[1].split('\nL', 1)[0].splitlines():
    n, a, b, *rest = rad.split('|')
    n2 = n + '-en'; a2, b2 = film_en(a), film_en(b)
    klipp.append((n2, a2, b2)); ut.append('|'.join([n2, str(a2), str(b2), *map(intervall, rest)]))
for n, a, b in klipp: print(f'{n}: {a}–{b} ({b - a:.1f} s)')

if not srt:
    huvud = [l for l in sv.splitlines() if l.startswith(('UTAN_IN=', 'LJUD=', 'FIGUR='))]
    (ROT / mapp / 'en').mkdir(exist_ok=True)
    (ROT / mapp / 'en/klipp.sh').write_text(f'''#!/bin/bash
# Engelsk version av ../klipp.sh, gjord med verktyg/shorts-en.py (samma rader, engelska tider, scenen med ?en).
# Kör från repots rot: bash {mapp}/en/klipp.sh
{chr(10).join(huvud)}
F={F_EN}; O={mapp}/en; SIDA=?en
SCENER=("{scen} {en_start}")
source produktion/youtube/shorts/staende.sh <<L
{chr(10).join(ut)}
L
''')
    sys.exit()

# undertexter: Shannys repliker ur rader-en.json, texten ur en/rost.txt
ROST = json.load(open(S / 'rader-en.json'))['ROST']
text = {}
for l in (avsnitt / 'en/rost.txt').read_text().splitlines():
    m = re.match(r'(\S+)\s+(.*)', l)
    if m: text[m[1]] = re.sub(r'\[[^\]]*\]\s*', '', m[2]).strip()
def ts(t): t = max(0, t); return f'{int(t // 3600):02}:{int(t % 3600 // 60):02}:{int(t % 60):02},{int(round(t % 1 * 1000)):03}'.replace(',1000', ',999')
for n, a, b in klipp:
    rep = []
    for _, s, _, malin in RE:
        for i, o in malin:
            fil, d = ROST[i - 1][:2]; t = s + o + en_start - a
            if 0 <= t < b - a and fil in text: rep.append((t, min(t + d, b - a), text[fil]))
    (ROT / mapp / 'en' / f'{n}.srt').write_text(''.join(f'{k}\n{ts(x)} --> {ts(y)}\n{s}\n\n' for k, (x, y, s) in enumerate(sorted(rep), 1)))
    print(f'{n}.srt: {len(rep)} repliker')
