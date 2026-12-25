#!/usr/bin/env python3
"""118: elefantens nysning, ElevenLabs Sound Effects. Tre tagningar av en liten och tre av en större (kostar krediter).
Sanna sa ja 2026-12-25 ("Gör nysljudet", "vi gör den den 28e"). Tagningar som finns hoppas över.
Efteråt: whisper på alla, kasta dem som säger ord, välj två till assets/ljud/effekter/elefant-nysning/elefant-nysning-1.m4a (liten) och -2 (större)."""
import json, os, re, sys, urllib.error, urllib.request
UT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../produktion/ljud-original/effekter/elefant-nysning')
SLUT = 'absolutely no spoken words in any language, only the animal sound, close dry recording, no music, no background'
P = {'liten': (1.5, f'Cute little cartoon baby elephant sneezing through its trunk: two tiny quick ticklish breaths in, then one short soft airy toot-like sneeze, funny and gentle, not loud, {SLUT}'),
     'stor': (1.8, f'Cute cartoon baby elephant sneezing through its trunk: one long ticklish breath in, then one bigger airy toot-like sneeze with a soft puff of air, funny and gentle, not scary, {SLUT}')}
key = os.environ.get('ELEVENLABS_API_KEY') or re.findall(r"^export ELEVENLABS_API_KEY=['\"]?([^'\"\n]+)", open(os.path.expanduser('~/.zshrc')).read(), re.M)[-1]
os.makedirs(UT, exist_ok=True)
for namn, (d, text) in P.items():
    for n in (1, 2, 3):
        fil = f'{UT}/{namn}-{n}.mp3'
        if os.path.exists(fil): continue
        r = urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_192', json.dumps({'text': text, 'duration_seconds': d, 'prompt_influence': .55, 'model_id': 'eleven_text_to_sound_v2'}).encode(), {'xi-api-key': key, 'Content-Type': 'application/json'})
        try: ljud = urllib.request.urlopen(r, timeout=60).read()
        except urllib.error.HTTPError as e: sys.exit(f'STOPP vid {namn}-{n}: {e.code} {e.read()[:250]}')
        open(fil, 'wb').write(ljud); print('klar', os.path.relpath(fil))
