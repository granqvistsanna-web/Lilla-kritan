#!/usr/bin/env python3
"""Nallens ljudkarta (Kritans resa). Källan är verktyg/nalleljud.json: ändra där och kör
  python3 verktyg/nalleljud.py
Mäter varje fil, räknar ut dB så att alla låter lika starkt i mixen, och skriver tabellen i
assets/ljud/effekter/nalle-brum/README.md och lyssningssidan verktyg/nalleljud.html."""
import base64, html, json, re, subprocess
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
ROT = Path(__file__).resolve().parent.parent
E = ROT / 'assets/ljud/effekter'
D = json.loads((ROT / 'verktyg/nalleljud.json').read_text())

def mat(f):
    p = E / (f + '.m4a')
    assert p.exists(), f'saknas: {p}'
    r = subprocess.run(['ffmpeg', '-hide_banner', '-i', p, '-af', 'apad=pad_dur=1,ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    s = subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', p], capture_output=True, text=True).stdout
    return f, float(s), D['mal_lufs'] - max(float(x) for x in re.findall(r'M:\s*(-?[\d.]+)', r))   # starkaste 0,4 s

M = {f: (s, g) for f, s, g in ThreadPoolExecutor(4).map(mat, [f for r in D['reaktioner'] for f in r['filer']])}
tal = lambda x, n=1: f'{x:.{n}f}'.replace('.', ',').replace('-', '−')
rad = ['| Reaktion | När | Filer (dB i mixen) |', '|---|---|---|']
for r in D['reaktioner']:
    rad.append(f"| **{r['namn']}** | {r['nar']} | " + ' · '.join(f"`{f.split('/')[1]}` {tal(M[f][1])}" for f in r['filer']) + ' |')
R = E / 'nalle-brum/README.md'
t = R.read_text()
R.write_text(re.sub(r'(<!-- karta -->\n).*?(<!-- /karta -->)', lambda m: m[1] + '\n'.join(rad) + '\n' + m[2], t, flags=re.S))

kort = ''.join(f"<section><h2>{html.escape(r['namn'])}</h2><p>{html.escape(r['nar'])}</p><div>" + ''.join(
    f"<button data-f='data:audio/mp4;base64,{base64.b64encode((E / (f + '.m4a')).read_bytes()).decode()}' data-g='{10 ** (M[f][1] / 20):.3f}'>{f.split('/')[1]}<small>{tal(M[f][0])} s</small></button>" for f in r['filer']) + '</div></section>' for r in D['reaktioner'])
(ROT / 'verktyg/nalleljud.html').write_text(f'''<!doctype html><html lang="sv"><meta charset="utf-8"><meta name="viewport" content="width=device-width"><title>Nallens ljud</title>
<style>body{{font:16px/1.4 system-ui;background:#fbf4e6;color:#3b2a20;max-width:1100px;margin:32px auto;padding:0 20px}}h1{{margin:0}}main{{display:grid;grid-template-columns:repeat(auto-fill,minmax(310px,1fr));gap:14px;margin-top:22px}}section{{background:#fff;border-radius:14px;padding:14px 16px}}h2{{margin:0;font-size:20px}}p{{margin:2px 0 10px;color:#75604f}}button{{font:inherit;font-size:14px;border:0;border-radius:10px;padding:8px 11px;margin:0 6px 6px 0;background:#f6d9b8;color:inherit;cursor:pointer}}button:hover,button:focus-visible{{background:#efbd86}}button.pa{{background:#d9583f;color:#fff}}small{{opacity:.7;margin-left:6px}}</style>
<h1>Nallens ljud</h1><p>Klicka för att lyssna. Alla spelas lika starkt, som i mixen.</p><main>{kort}</main>
<script>let a;document.onclick=e=>{{const b=e.target.closest('button');if(!b)return;if(a)a.pause();document.querySelectorAll('.pa').forEach(x=>x.classList.remove('pa'));a=new Audio(b.dataset.f);a.volume=Math.min(1,+b.dataset.g);b.classList.add('pa');a.onended=()=>b.classList.remove('pa');a.play()}}</script></html>''')
print(len(M), 'filer,', len(D['reaktioner']), 'reaktioner')
for f, (s, g) in M.items(): print(f'{f.split("/")[1]:16} {s:4.2f} s  {g:6.1f} dB')
