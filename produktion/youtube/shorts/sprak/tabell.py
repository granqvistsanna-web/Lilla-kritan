#!/usr/bin/env python3
"""Skriver produktion/manager/shorts-sprak-2026-12-26.md: en rad per svensk short, kolumner sv/en/de/pl. Kör från repots rot, så ofta du vill."""
import sys; sys.dont_write_bytecode = True
import json, re, subprocess, base64
import gor
K, P = gor.las_klipp(), json.loads(gor.PLAN.read_text()); G = {'-'.join(x.split()[1:3]) for x in open(gor.HAR / 'ko1.txt.logg') if x.startswith('KLAR')}
KO = [r.strip().replace(' ', '-') for r in open(gor.HAR / 'ko1.txt') if r.strip()]; KVAR = [x for x in KO if x not in G]
sys.path.insert(0, 'verktyg'); import feedback; V = feedback.read('videos')[1]
# (id, sorts-datum, sv-läge). Boken: samma ordning som de går ut
BOK = {'064-2': '26 dec', '066-1': '28 dec', '073-3': '30 dec', '075-1': '31 dec', '080-1': '1 jan', '076-1': '2 jan', '078-1': '4 jan', '077-1': '5 jan', '075-2': '7 jan', '078-2': '9 jan', '080-2': '10 jan',
       '076-2': '12 jan', '077-2': '14 jan', '075-3': '16 jan', '090-1': 'från 18 jan'}
FINNS_EN = {'020-1', '020-2', '021-1', '021-2', '022-1', '022-4', '023-1', '023-3'} | {i for i in K if i[:3] in ('046', '055', '057', '059', '060')}
def cell(i, l):
    n = f'{i}-{l}'
    if l == 'en' and i in FINNS_EN: return 'finns sedan tidigare'
    if i[:3] == '078' and l != 'en': return 'väntar på film'
    if n in G: s = (V.get(f'JP-short-{n}') or {}).get('status'); return f'**gjord i natt**, kort: {s}' if s else '**gjord i natt**, kortet saknas'
    return f'saknas, plats {KVAR.index(n) + 1} i kön' if n in KVAR else 'saknas'
namn = lambda i: re.sub(r'^\d\d-|-staende$', '', K[i]['namn'])
ut = ['# Shorts på alla språk, 26 dec 2026', '', 'En rad per svensk short som är live, schemalagd, klar eller till granskning. Arkiverade är inte med. Skrivs av `produktion/youtube/shorts/sprak/tabell.py`.', '',
      '**Kön:** `produktion/youtube/shorts/sprak/ko1.txt` (ordningen nedan: först det som går ut närmast på svenska, sedan engelska, tyska, polska). Starta om den med `bash produktion/youtube/shorts/sprak/ko.sh produktion/youtube/shorts/sprak/ko1.txt`; det som redan är klart hoppas över.', '',
      '## Bokens shorts, stående i helskärm', '', '| Short | sv går ut | en | de | pl |', '|---|---|---|---|---|']
ut += [f'| {i} {namn(i)} | {d} | ' + ' | '.join(cell(i, l) for l in ('en', 'de', 'pl')) + ' |' for i, d in BOK.items()]
ut += ['', '## 2D-avsnitten (alla live på svenska)', '', '| Short | sv | en | de | pl |', '|---|---|---|---|---|']
ut += [f'| {i} {k["namn"]} | live | ' + ' | '.join(cell(i, l) for l in ('en', 'de', 'pl')) + ' |' for i, k in sorted(K.items()) if k['typ'] == '2d']
W = 'väntar på Sannas beslut'; EJ = 'saknas, filmen finns: kan göras efter böckerna och 2D'
ut += ['', '## Sånger', '', 'Sånger översätts inte till tyska och polska förrän Sanna bestämt det.', '', '| Short | sv | en | de | pl |', '|---|---|---|---|---|']
for n, d, e in [('081 Lilla morot, refrängen', '3 jan', EJ), ('082 Traktorn kör, refrängen', '6 jan', EJ), ('087 Flygplanet, refrängen', '8 jan', 'väntar på film'), ('083 Tåget går, refrängen', '11 jan', 'väntar på film'),
                ('084 Ett, två, tre, räkningen', '13 jan', 'väntar på film'), ('089 Båten guppar, refrängen', '15 jan', 'väntar på film'), ('085 Fyrkant, trekant, cirkel', '17 jan', 'väntar på film'),
                ('008 Lila sången, 2 shorts', 'live', 'väntar på film'), ('012 Blå sången, 2 shorts', 'live', EJ), ('006, 007, 014 och 019, klipp utan kort på sidan', 'live', EJ), ('013 Röda sången, klipp utan kort på sidan', 'live', 'väntar på film')]:
    ut.append(f'| {n} | {d} | {e} | {W} | {W} |')
ut += ['', '## Gissa teckningen', '', '| Short | sv | en | de | pl |', '|---|---|---|---|---|']
R = 'väntar på röst'; PLR = {'hamburgare', 'pizza', 'spagetti'}
for k, v in sorted(V.items()):
    if not re.fullmatch(r'gissa-[a-z]+', k) or v.get('status') == 'arkiv' or v.get('duration', 0) > 100: continue
    s = lambda l: (V.get(f'{k}-{l}') or {}).get('status')
    c = [('finns, ' + s(l)) if s(l) and s(l) != 'arkiv' else 'gjord, arkiverad' if s(l) else R for l in ('en', 'de', 'pl')]
    ut.append(f'| {k[6:]}{" (16:9)" if "16:9" in (v.get("name") or "") else ""} | {v["status"]} | ' + ' | '.join(c) + ' |')
ut += ['', '## Övrigt', '', '| Short | sv | en | de | pl |', '|---|---|---|---|---|']
ut += [f'| {n} | {s} | {R} | {R} | {R} |' for n, s in [('109 Vad gör älgen?: rutschkanan', 'granska'), ('109: gungar, gungar med kaninen, god natt älgen', 'granska'), ('ABC-shorts och tittut utan kort på sidan', 'live')]]
ut += ['| Julkalendern: lucka 1, 4, 6, 7, 8, 12, 15, 16, 22, 24 | live | hoppas över: julen är slut, tas inför nästa jul | samma | samma |', '',
       '## Räknat', '', '| | en | de | pl |', '|---|---|---|---|', '| Gjorda i natt | ' + ' | '.join(str(sum(x.endswith(l) for x in G)) for l in ('en', 'de', 'pl')) + ' |', '| Kvar i kön | ' + ' | '.join(str(sum(x.endswith(l) for x in KVAR)) for l in ('en', 'de', 'pl')) + ' |', '']
f = gor.ROT / 'produktion/manager/shorts-sprak-2026-12-26.md'; f.write_text('\n'.join(ut)); print(f, len(ut), 'rader', len(G), 'gjorda', len(KVAR), 'kvar')
