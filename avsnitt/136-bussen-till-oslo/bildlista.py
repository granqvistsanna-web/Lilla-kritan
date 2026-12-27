#!/usr/bin/env python3
"""Skriver prompterna sist i bildlista.md ur lager/prompter.json och dockor/prompter.json: python3 bildlista.py"""
import json
from pathlib import Path
A = Path(__file__).resolve().parent; f = A / 'bildlista.md'; hel = f.read_text().split('\n## Prompterna\n')[0].rstrip()
lager = json.loads((A / 'lager/prompter.json').read_text()); djur = json.loads((A / 'dockor/prompter.json').read_text())
rad = lambda n, p, ref: f'### {n}\n\nReferens: `{ref}`\n\n```prompt\n{p}\n```\n'
kort = lambda r: str(r).split('/Lilla-kritan/')[-1]
ut = [rad(n, d['prompt'], kort(d['reference_images'][0])) for n, d in lager.items()] + [rad(n, d['prompt'], f"avsnitt/136-bussen-till-oslo/{d['ref']}") for n, d in djur.items()]
f.write_text(hel + '\n\n## Prompterna\n\nAlla jobb: Google Flow, `Nano Banana 2.1`, `max_credits: 0`, två bilder var. Lagren skrivs av `lager/prompter.py`.\n\n' + '\n'.join(ut)); print(len(ut), 'prompter')
