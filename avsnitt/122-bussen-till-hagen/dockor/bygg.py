#!/usr/bin/env python3
"""Hagens fyra dockor (122): python3 dockor/bygg.py [djur …]  ->  dockor/<djur>/lager-spec.json, cut/, <djur>-rigg.json, prov.jpg och jamforelse.jpg.
Platserna är avlästa på förlagan i procent av bilden (P), så dockan får förlagans mått. Varje del: bitens mitt på arket (andel), höjden i förlagans procent,
vridpunkten i bitens ruta (andel) och samma punkt på förlagan. Riggen: foten på y 960, mitten på x 512."""
import json, subprocess, sys
from pathlib import Path
from PIL import Image
H = Path(__file__).resolve().parent; R = H.parents[2]
def d(mitt, hojd, fast, plats, **k): return dict(mitt=mitt, hojd=hojd, fast=fast, plats=plats, **k)
# djur: skala, förlagans mitt (%) och fot (%), förlagans fil, arkets fil
DJUR = json.loads((H / 'djur.json').read_text()) if (H / 'djur.json').exists() else {}
def bygg(namn):
    D = DJUR[namn]; s, mx, my = D['skala'], D['mitt'], D['fot']; m = H / namn
    P = lambda p: [round(512 + (p[0] - mx) * 11.52 * s, 1), round(960 + (p[1] - my) * 8.64 * s, 1)]
    f = m / 'original/ark-forlaga.json'; A = json.loads(f.read_text()) if D['ark'] == 'ark-forlaga.png' else None          # ark_ur_forlaga.py: mitten, höjden och fästet räknas ur delens ruta på förlagan
    if A:
        for k, v in D['delar'].items():
            q = v.get('bit', k); x, y, w, h = A['ruta'][q]; u = v.get('fran', v['plats']); v |= {'mitt': A['mitt'][q], 'hojd': h, 'fast': [round((u[0] - x) / w, 4), round((u[1] - y) / h, 4)]}
    Image.open(m / 'original' / D['ark']).convert('RGB').save(m / 'dockark.png')
    im = Image.open(m / 'original' / D['forlaga']).convert('RGB'); im.save(m / f'{namn}-forlaga.jpg', quality=92)
    bitar, delar = {}, {}
    for k, v in D['delar'].items():
        bit = v.get('bit', k)
        if 'mitt' in v: bitar[bit] = v['mitt']
        delar[k] = {'bit': bit, 'hojd': round(v['hojd'] * 8.64 * s), 'fast': v['fast'], 'plats': P(v['plats'])} | {q: v[q] for q in ('vrid', 'mork', 'smal', 'spegla') if q in v}
    spec = {'ark': 'dockark.png', 'bitar': bitar | {k: v for k, v in D.get('ovriga', {}).items()}, 'lager': D['lager'], 'delar': delar} | {q: D[q] for q in ('kopplad', 'sjalvkant', 'ren_kant', 'tona', 'ansikte', 'poser') if q in D}
    (m / 'lager-spec.json').write_text(json.dumps(spec, indent=1, ensure_ascii=False))
    subprocess.run([sys.executable, str(R / 'verktyg/djur_lager.py'), str(m), namn], check=True)
    f = m / f'{namn}-rigg.json'; r = json.loads(f.read_text())
    if D.get('grepp'): r['grepp'] = P(D['grepp'])          # munnen: där pinnen, äpplet och bussens ram möter
    r['ligger'] = D.get('ligger', [0, 0, 0, 0, 0]); r['skugga'] = D['skugga']; f.write_text(json.dumps(r, indent=1)); print(namn, 'nos', P([D['nos'], 0])[0], 'höjd', round(960 - P([0, D['topp']])[1]), 'grepp', r.get('grepp'))
if __name__ == '__main__':
    for n in sys.argv[1:] or DJUR: bygg(n)
