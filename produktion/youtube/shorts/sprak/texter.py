#!/usr/bin/env python3
"""YouTube-texterna och korten till språkens shorts. Kör från repots rot.
  python3 produktion/youtube/shorts/sprak/texter.py skriv                skriver texter.md i varje språkmapp som har en film härifrån
  python3 produktion/youtube/shorts/sprak/texter.py kort ID-SPRÅK … [--not "…"]   lägger korten (en: granska, de/pl: pagar)
Titel och beskrivning: texter.json. Avsnittets namn och länk: avsnitt.json. Tider: klipp.json."""
import json, re, subprocess, sys
from collections import defaultdict
import gor
T, A, P = (json.loads((gor.HAR / f).read_text()) for f in ('texter.json', 'avsnitt.json', 'klipp.json')); K = gor.las_klipp()
KANAL = {'en': ('Tiny Crayon TV', 'Full episode', '#shorts #kidsstory #tinycrayontv', 'English (US)', 'engelska', 'Short clips'),
         'de': ('Kleine Kreide', 'Die ganze Geschichte', '#shorts #kleinekreide', 'tyska', 'tyska', ''),
         'pl': ('Mała Kredka', 'Cała bajka', '#shorts #malakredka', 'polska', 'polska', '')}
klart = [(i, l, gor.utfil(k, l)) for i, k in K.items() for l in KANAL if gor.utfil(k, l).exists() and f'{i}-{l}' in T]
def kredit(avs, l):   # ljudkrediten (CC BY) ur avsnittets YouTube-text på språket, tom om ingen behövs
    f = next(iter(gor.HAR.parents[3].glob(f'avsnitt/{avs}-*/{l}/youtube.md')), None)
    m = f and re.search(r'^(Sound|Ton|Dźwięki?): .*CC BY.*$', f.read_text(), re.M)
    return m[0] + '\n\n' if m else ''
tid = lambda t: f'{int(t // 60)}:{t % 60:04.1f}'.replace('.', ',')
if sys.argv[1] == 'skriv':
    M = defaultdict(list)
    for x in klart: M[x[2].parent, x[1]].append(x)
    for (mapp, l), L in M.items():
        kan, hela, tagg, sprak, sv, lista = KANAL[l]; avs = K[L[0][0]]['avs']; namn, _ = A[f'{avs}-{l}']
        ut = f'# {namn} ({avs}) – {sv} Shorts ({kan})\n\nStående 1080×1920 i helskärm, renderade ur scenen på {sv} med `produktion/youtube/shorts/sprak/gor.py` (2026-12-26). Ljudet är oförändrat ur `film/avsnitt-{avs}-{l}.mp4`. En bilderbok utan sång: texterna kallar den aldrig sång. Inte uppladdade.\n\n**Samma för alla:** Gjort för barn: **Ja**. Språk: {sprak}. {f"Spellista: **{lista}**. " if lista else ""}Undertexter → Ladda upp fil → Med tidskoder (`.srt` bredvid varje film). Relaterad video: {namn}. Länken till hela avsnittet fungerar först när avsnittet är offentligt på kanalen: ligger det schemalagt senare än shorten, ta bort länkraden tills dess.\n'
        for i, l, f in L:
            r = P[f'{i}-{l}']; t, b = T[f'{i}-{l}']; lank = A[f'{avs}-{l}'][1]; saknas = '' if lank else f'*Länken saknas: avsnittet är inte uppladdat än. Lägg in den i `avsnitt.json` och kör `texter.py skriv` igen, så kommer raden "{hela}: …" med.*\n\n'
            ut += f"\n---\n\n## {f.stem} ({r['b'] - r['a']:.0f} s, film {tid(r['a'] + r['off'])}–{tid(r['b'] + r['off'])})\n\n{saknas}```\n{t} | {namn} | {kan}\n```\n```\n{b}\n\n{f'{hela}: {lank}' + chr(10) * 2 if lank else ''}{kredit(avs, l)}{tagg}\n```\n"
            if len(f'{t} | {namn} | {kan}') > 100: print('FÖR LÅNG TITEL', i, l)
        m = mapp / ('texter.md' if not (mapp / 'texter.md').exists() or 'sprak/gor.py' in (mapp / 'texter.md').read_text() else 'texter-2.md'); m.write_text(ut); print(m)
else:
    arg = sys.argv[2:]; nt = arg[arg.index('--not') + 1] if '--not' in arg else ''; arg = arg[:arg.index('--not')] if '--not' in arg else arg
    for i, l, f in klart:
        if f'{i}-{l}' not in arg: continue
        t = T[f'{i}-{l}'][0]
        subprocess.run(['python3', 'verktyg/feedback.py', 'video', f'JP-short-{i}-{l}', str(f), '--namn', f'Short {i} stående: {t} ({KANAL[l][4]})', '--status', 'granska' if l == 'en' else 'pagar',
                        '--not', nt or f'helskärm ur scenen på {KANAL[l][4]}, samma utsnitt som den svenska'], check=True)
