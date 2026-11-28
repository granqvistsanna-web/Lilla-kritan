#!/usr/bin/env python3
"""Skriv scenens röstdata från den fasta röstlistan och uppmätta ljudfiler."""
import json, re, subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
EP = Path(__file__).resolve().parents[1]
FOLDER = ROOT / 'assets/ljud/roster/kaninen-och-vanten-i-boken'
rows = []
measured = True
for line in (EP / 'rost.txt').read_text().splitlines():
    name, tagged = line.split('  ', 1)
    text = re.sub(r'^\[[^]]+\]\s*', '', tagged)
    file = FOLDER / (name + '.m4a')
    if file.exists():
        length = float(subprocess.check_output(['ffprobe','-v','error','-show_entries','format=duration','-of','csv=p=0',str(file)],text=True))
    else:
        length = max(0.8, len(text.split()) / 2.2)
        measured = False
    rows.append([name, round(length, 4), text])
out = '// Genererad från rost.txt. Ändra röstlistan, inte den här filen.\n'
out += f'export const UPPSKATTAD = {str(not measured).lower()};\n'
out += 'export const ROST = ' + json.dumps(rows,ensure_ascii=False,indent=2) + ';\n'
(EP / 'storyboard/rostdata.mjs').write_text(out)
if measured:
    (EP / 'rost-langder.txt').write_text('\n'.join(f'{n}  {d:.4f} s' for n,d,_ in rows) + f'\n\nSumma röstfiler: {sum(d for _,d,_ in rows):.3f} s\n')
print(json.dumps({'repliker':len(rows),'alla_uppmatta':measured,'rostsekunder':round(sum(d for _,d,_ in rows),3)},ensure_ascii=False))
