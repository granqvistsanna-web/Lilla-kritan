"""bildlista.md ur tabellen här och prompterna i lager/prompter.json och dockor/ark.json: python3 bildlista.py"""
import json
from pathlib import Path
A = Path(__file__).resolve().parent
RADER = json.loads((A / 'lager/val.json').read_text())
ut = """# Bildlista – Avsnitt 134 Bussen till London

Listan visar vad manuset kräver, och valen. Skriven av `bildlista.py` ur `lager/val.json`, `lager/prompter.json` och `dockor/ark.json`. Lagren är utan konturer, i stora släta former med svagt kritkorn. Djuren följer [`djurdocka-profil.md`](../../format/djurdocka-profil.md).

**Varje jobb i Google Flow har `model: "Nano Banana 2.1"` och `max_credits: 0`.** Högst två jobb i kön åt gången.

**Ingen vit kant inne i djuren.** Provbild per docka i `dockor/<djur>/prov.jpg`.

| # | Typ | Vad | Val |
|---|---|---|---|
""" + ''.join(f'| {i} | {a} | {b} | {c} |\n' for i, (a, b, c) in enumerate(RADER, 1)) + '\n## Prompterna\n\nAlla jobb: Google Flow, `Nano Banana 2.1`, `max_credits: 0`, två bilder var.\n'
for f in ('lager/prompter.json', 'dockor/ark.json'):
    for n, sc in json.loads((A / f).read_text()).items(): ut += f'\n### {n}\n\n```prompt\n{sc[0]["prompt"]}\n```\n'
(A / 'bildlista.md').write_text(ut); print(len(RADER), 'rader')
