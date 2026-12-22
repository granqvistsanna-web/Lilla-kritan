"""Packar upp facit-jsonen från natten.js (window.FACIT_LAGE, render.mjs --facit) till data/bilder/*.png och data/scen.json. python3 packa-upp.py <json>"""
import base64, json, pathlib, sys
lista = next(v for v in json.load(open(sys.argv[1])).values() if isinstance(v, list) and v and 'bilder' in v[0]); d = lista[0]
ut = pathlib.Path(__file__).parent / 'data'; (ut / 'bilder').mkdir(parents=True, exist_ok=True)
for n, u in d.pop('bilder').items(): (ut / 'bilder' / f'{n}.png').write_bytes(base64.b64decode(u.split(',')[1]))
(ut / 'scen.json').write_text(json.dumps(d, indent=1))
