#!/usr/bin/env python3
"""Spelar in en hel tagning (flera repliker i ett anrop) i ElevenLabs, så att tonen hänger ihop. Dela den sedan med dela-tagning.py.

  python3 verktyg/eleven-tagning.py <rost.txt> <tagning.mp3> [--sprak sv|en] [--rost VOICE_ID] [--stabilitet 0.4]

rost.txt: "filnamn  [tagg] Text" per rad. Raderna skickas som egna stycken (tom rad emellan), så att rösten pausar mellan
replikerna och dela-tagning.py hittar snitten. eleven_v4, stability 0,5, similarity 0,75. sv = Malin, annars Shanny.
Varför: repliker inspelade en och en låter hackiga efter varandra (Sanna 2026-12-02). Gjord 2026-12-08 för 058 v2.
"""
import json, os, re, sys, urllib.request

a = sys.argv[1:]
opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
SPRAK = opt('--sprak', 'sv')
ROST = opt('--rost', 'zyfJspwEDo0sxPeFmtsn' if SPRAK == 'sv' else 'qlnUbSLa6XkXV9pK52QP')
nyckel = os.environ.get('ELEVENLABS_API_KEY') or re.findall(r"^export ELEVENLABS_API_KEY=['\"]?([^'\"\n]+)", open(os.path.expanduser('~/.zshrc')).read(), re.M)[-1]
text = '\n\n'.join(re.match(r'\s*\S+\s+(.+)', l).group(1).strip() for l in open(a[0]) if l.strip())
body = {'text': text, 'model_id': 'eleven_v4', 'language_code': SPRAK, 'voice_settings': {'stability': float(opt('--stabilitet', '0.5')), 'similarity_boost': 0.75}}
req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{ROST}?output_format=mp3_44100_192', json.dumps(body).encode(),
                             {'xi-api-key': nyckel, 'Content-Type': 'application/json'})
open(a[1], 'wb').write(urllib.request.urlopen(req).read())
print(f'{a[1]}: {len(text)} tecken')
