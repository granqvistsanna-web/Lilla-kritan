#!/usr/bin/env python3
"""Hjältebilder för Kritans resa via ElevenLabs API (Nano Banana 2, ca 250 krediter per bild).
python3 gen.py <jobb.json> <utmapp> <id> [id …]   jobb.json: {id: {"prompt": …, "bilder": [sökväg från repots rot, …], "format": "1:1" (annars 16:9), "upplosning": "2K" (annars 1K; 2K kostar 1 530 krediter per bild mot ca 250, mätt 2026-12-24)}}
Nyckeln läses ur ELEVENLABS_API_KEY. Hoppar över id som redan har en bild, så att inget betalas två gånger."""
import base64, io, json, os, sys, time, urllib.request, urllib.error
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
ROT = os.path.abspath(os.path.join(os.path.dirname(__file__), '../../..'))
URL = 'https://api.elevenlabs.io/v1/flows/image'
H = {'xi-api-key': os.environ['ELEVENLABS_API_KEY'], 'Content-Type': 'application/json'}

def anrop(url, data=None):
    try:
        return json.load(urllib.request.urlopen(urllib.request.Request(url, data and json.dumps(data).encode(), H), timeout=60))
    except urllib.error.HTTPError as e:
        raise RuntimeError(f'{e.code} {e.read().decode()[:400]}')

def ref(p):
    b = Image.open(os.path.join(ROT, p)).convert('RGBA'); b.thumbnail((1280, 1280))
    v = Image.new('RGB', b.size, 'white'); v.paste(b, mask=b.getchannel('A'))
    f = io.BytesIO(); v.save(f, 'JPEG', quality=92)
    return {'type': 'inline_base64', 'mime_type': 'image/jpeg', 'content_base64': base64.b64encode(f.getvalue()).decode()}

def kor(id):
    fil = os.path.join(ut, f'{id}.png')
    if os.path.exists(fil): return f'{id}: finns redan'
    t = time.time(); j = jobb[id]
    try:
        g = anrop(URL, {'model_id': 'gemini-3.1-flash-image', 'prompt': j['prompt'], 'aspect_ratio': j.get('format', '16:9'), 'resolution': j.get('upplosning', '1K'), 'images': [ref(p) for p in j['bilder']]})['id']
        while (r := anrop(f'{URL}/{g}'))['status'] in ('pending', 'generating'):
            if time.time() - t > 300: return f'{id}: väntar fortfarande, generation {g}'
            time.sleep(3)
        if r['status'] == 'failed': return f"{id}: {r['failure_reason']} {r['error_message']}"
        Image.open(io.BytesIO(urllib.request.urlopen(r['content_url'], timeout=60).read())).convert('RGB').save(fil)
        return f'{id}: klar på {time.time() - t:.0f} s, generation {g}'
    except RuntimeError as e: return f'{id}: FEL {e}'

jobb = json.load(open(sys.argv[1])); ut = sys.argv[2]; os.makedirs(ut, exist_ok=True)
with ThreadPoolExecutor(4) as p:
    for rad in p.map(kor, sys.argv[3:]): print(rad, flush=True)
