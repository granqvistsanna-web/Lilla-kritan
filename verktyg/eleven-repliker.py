#!/usr/bin/env python3
"""Spelar in varje replik som en egen fil i ElevenLabs (ingen delning av en lång tagning, så inget klipps av).

  python3 verktyg/eleven-repliker.py <rost.txt> <utmapp> [--rost VOICE_ID] [--sprak en] [--bara 19,22]

Rösten följer språket om --rost saknas: --sprak sv ger Malin, annars Shanny (standardspråket är en, för de engelska avsnitten).

rost.txt: "filnamn  [tagg] Text" per rad (som rost*.txt). Grannarnas text skickas med som previous_text/next_text,
så att tonen hänger ihop som i en hel tagning. eleven_v4, stability 0,5, similarity 0,75 (som Malin).
Varje fil: tystnad < −60 dB bort (0,05 s kvar före, 0,15 s efter), toppen −3 dBFS, m4a. Befintliga filer skrivs över.
Skriver ut vad whisper hör i varje fil. Nyckeln: ELEVENLABS_API_KEY (läses ur ~/.zshrc om den saknas).
Gjord 2026-12-04 för 054 på engelska: Shanny pausade för kort mellan raderna för att en tagning skulle gå att dela rent.
"""
import json, os, re, subprocess, sys, tempfile, urllib.request

MODELL = os.path.expanduser('~/.flow-mcp/models/ggml-large-v3-turbo-q5_0.bin')
a = sys.argv[1:]
opt = lambda k, d=None: a[a.index(k) + 1] if k in a else d
rost_txt, ut = a[0], a[1]
SPRAK, BARA = opt('--sprak', 'en'), opt('--bara')
ROST = opt('--rost', 'zyfJspwEDo0sxPeFmtsn' if SPRAK == 'sv' else 'qlnUbSLa6XkXV9pK52QP')   # sv = Malin, annars Shanny (7/12: sv spelades in med Shanny)
print(f'röst {ROST}, språk {SPRAK}', flush=True)
nyckel = os.environ.get('ELEVENLABS_API_KEY') or re.findall(r"^export ELEVENLABS_API_KEY=['\"]?([^'\"\n]+)", open(os.path.expanduser('~/.zshrc')).read(), re.M)[-1]
rader = [re.match(r'(\S+)\s+(.+)', l.strip()).groups() for l in open(rost_txt) if l.strip()]
ren = lambda t: re.sub(r'\[[^\]]*\]\s*', '', t)   # grannarnas text utan taggar
os.makedirs(ut, exist_ok=True); tmp = tempfile.mkdtemp()
for i, (namn, text) in enumerate(rader):
    if BARA and not {namn[:2], namn.split('-')[0]} & set(BARA.split(',')): continue   # 22 tar 22, 22a och 22b; 22a bara den
    body = {'text': text, 'model_id': 'eleven_v4', 'language_code': SPRAK, 'voice_settings': {'stability': 0.5, 'similarity_boost': 0.75},
            'previous_text': ' '.join(ren(t) for _, t in rader[max(0, i - 2):i]), 'next_text': ' '.join(ren(t) for _, t in rader[i + 1:i + 2])}
    req = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{ROST}?output_format=mp3_44100_192', json.dumps(body).encode(),
                                 {'xi-api-key': nyckel, 'Content-Type': 'application/json'})
    open(f'{tmp}/r.mp3', 'wb').write(urllib.request.urlopen(req).read())
    trim = ('silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.05,areverse,'
            'silenceremove=start_periods=1:start_threshold=-60dB:start_silence=0.15,areverse')
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{tmp}/r.mp3', '-af', trim, f'{tmp}/r.wav'], check=True)
    topp = float(re.search(r'max_volume: (-?[\d.]+)', subprocess.run(['ffmpeg', '-i', f'{tmp}/r.wav', '-af', 'volumedetect', '-f', 'null', '-'],
                                                                      capture_output=True, text=True).stderr).group(1))
    fil = f'{ut}/{namn}.m4a'
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{tmp}/r.wav', '-af', f'volume={-3 - topp}dB,afade=t=in:d=0.01', '-c:a', 'aac', '-b:a', '160k', fil], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', fil, '-ar', '16000', '-ac', '1', f'{tmp}/w.wav'], check=True)
    hor = subprocess.run(['whisper-cli', '-m', MODELL, '-l', SPRAK, '-nt', '-np', '-f', f'{tmp}/w.wav'], capture_output=True, text=True).stdout
    print(f'{namn:24} manus: {ren(text):45} hörs: {" ".join(hor.split())}', flush=True)
