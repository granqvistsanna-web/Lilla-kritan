#!/usr/bin/env python3
"""Brosignalen i 126 (Sanna 29/12, 4:03: "better pling that sounds like broöppning create honk with elevenlabs"). ElevenLabs Sound Effects → original-bro/. Gör bara tagningar som saknas."""
import json, os, re, urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
K = os.environ.get('ELEVENLABS_API_KEY') or re.findall(r"^export ELEVENLABS_API_KEY=['\"]?([^'\"\n]+)", open(os.path.expanduser('~/.zshrc')).read(), re.M)[-1]
U = Path(__file__).parent / 'original-bro'; SLUT = ', warm and round, friendly, not harsh, not scary, clean close recording, no voice, no music, no water, no background'
P = {'lang-kort': (2.5, 'An old city canal drawbridge signal horn: one long low brass honk, then one short honk, same pitch'), 'kort': (1.0, 'An old city canal drawbridge signal horn: one single short low brass honk')}
def gor(a):
    n, t = a; s, p = P[n]; f = U / f'{n}-{t}.mp3'
    if not f.exists(): f.write_bytes(urllib.request.urlopen(urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation', json.dumps({'text': p + SLUT, 'duration_seconds': s, 'prompt_influence': 0.55}).encode(), {'xi-api-key': K, 'Content-Type': 'application/json'}), timeout=120).read())
with ThreadPoolExecutor(3) as ex: list(ex.map(gor, [(n, t) for n in P for t in (1, 2, 3)]))
