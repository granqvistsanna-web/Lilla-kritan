#!/usr/bin/env python3
"""Mäter Shannys engelska repliker och skriver storyboard/rost-en.mjs för ett Kritans bok-avsnitt.

  python3 verktyg/rost-en.py avsnitt/065-varen-i-boken varen-i-boken [de]   # de: de/rost.txt och <mapp>-de/ → rost-de.mjs (ROST_DE)

Läser <avsnitt>/en/rost.txt ("NN-namn  [tagg] Text") och längderna i assets/ljud/roster/<mapp>-en/NN-namn.m4a.
Skriver ROST_EN = { nr: [namn, längd, text] }, nr = filnamnets siffror = platsen i rader.mjs ROST (L(nr)).
rader.mjs byter de platser som finns när EN är satt (?en i sidan, EN=1 i node). Gjord för 065, 2026-12-04.
"""
import json, re, subprocess, sys
from pathlib import Path

avsnitt, mapp, sprak = Path(sys.argv[1]), sys.argv[2], (sys.argv[3:] or ['en'])[0]
rot = Path(__file__).resolve().parent.parent
rader = []
for l in (avsnitt / sprak / 'rost.txt').read_text().splitlines():
    if not l.strip(): continue
    namn, text = re.match(r'(\S+)\s+(.+)', l.strip()).groups()
    fil = rot / f'assets/ljud/roster/{mapp}-{sprak}/{namn}.m4a'
    langd = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', fil],
                                 capture_output=True, text=True, check=True).stdout)
    ren = json.dumps(re.sub(r'\[[^\]]*\]\s*', '', text), ensure_ascii=False)
    rader.append(f"  {int(namn[:2])}: [{json.dumps(namn)}, {langd:.2f}, {ren}],")
(avsnitt / f'storyboard/rost-{sprak}.mjs').write_text(
    f'// {dict(en="Shannys engelska", de="Mamas tyska", pl="Julias polska")[sprak]} repliker, uppmätta med verktyg/rost-en.py (ffprobe, −3 dBFS). Filerna: assets/ljud/roster/{mapp}-{sprak}/\n'
    f'export const ROST_{sprak.upper()} = {{\n' + '\n'.join(rader) + '\n};\n')
print(f'{len(rader)} repliker → {avsnitt}/storyboard/rost-{sprak}.mjs')
