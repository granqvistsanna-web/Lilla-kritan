#!/usr/bin/env python3
"""Spelar in en tagning per röst och delar den exakt med ElevenLabs egna teckentider (with-timestamps), inte whisper.
  python3 spela-in.py <b> [malin|olivia] [--dela]     --dela: ingen ny inspelning, bara delning av den som finns
Tagning + tider: produktion/ljud-original/roster/abc-<b>-recept-3/<vem>-1.mp3/.json. Klipp: assets/ljud/roster/alfabet/abc-<b>-recept-3/."""
import base64, json, os, re, shutil, subprocess, sys, urllib.request, urllib.error
import numpy as np
R = os.path.abspath(os.path.dirname(os.path.abspath(__file__)) + '/../../../..'); os.chdir(R)
b = sys.argv[1]; vilka = [v for v in ('malin', 'olivia') if v in sys.argv] or ['malin', 'olivia']
ROST = {'malin': 'zyfJspwEDo0sxPeFmtsn', 'olivia': 'cLAH1kXlkAivJHxCW601'}
key = os.environ.get('ELEVENLABS_API_KEY') or re.findall(r"^export ELEVENLABS_API_KEY=['\"]?([^'\"\n]+)", open(os.path.expanduser('~/.zshrc')).read(), re.M)[-1]
ut = f'assets/ljud/roster/alfabet/abc-{b}-recept-3'; orig = f'produktion/ljud-original/roster/abc-{b}-recept-3'
os.makedirs(ut, exist_ok=True); os.makedirs(orig, exist_ok=True)
for vem in vilka:
    rader = [re.match(r'(\S+)\s+(.+)', l.strip()).groups() for l in open(f'produktion/youtube/alfabet/abc-{b}-recept-3/{vem}-{b}-recept-3.txt') if l.strip()]
    text, pos = '', []
    for n, t in rader:
        i = len(text) + re.match(r'\[[^\]]*\]\s*', t).end(); text += t; pos.append((n, i, len(text))); text += '\n\n'
    mp3, js = f'{orig}/{vem}-1.mp3', f'{orig}/{vem}-1.json'
    if '--dela' not in sys.argv:
        body = {'text': text.strip(), 'model_id': 'eleven_v4', 'language_code': 'sv', 'voice_settings': {'stability': 0.5, 'similarity_boost': 0.75}}
        q = urllib.request.Request(f'https://api.elevenlabs.io/v1/text-to-speech/{ROST[vem]}/with-timestamps?output_format=mp3_44100_192', json.dumps(body).encode(), {'xi-api-key': key, 'Content-Type': 'application/json'})
        try: d = json.load(urllib.request.urlopen(q, timeout=280))
        except urllib.error.HTTPError as e: sys.exit(f'{e.code} {e.read()[:400]}')
        open(mp3, 'wb').write(base64.b64decode(d['audio_base64'])); json.dump(d['alignment'], open(js, 'w'))
    al = json.load(open(js)); ch = ''.join(al['characters']); S, E = al['character_start_times_seconds'], al['character_end_times_seconds']
    if ch != text.strip(): print('OBS: teckentiderna följer inte texten exakt', len(ch), len(text.strip()))
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', mp3, '-ac', '1', '-ar', '16000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32); tot = len(x) / 16000
    hop = 160; rms = 20 * np.log10(np.sqrt((x[:len(x) // hop * hop].reshape(-1, hop) ** 2).mean(1)) + 1e-6)
    def tyst(a, c):
        i, j = max(0, int(a * 100)), max(int(a * 100) + 3, int(c * 100)); e = np.convolve(rms[i:j], np.ones(5) / 5, 'same'); return (i + int(e.argmin())) / 100, float(e.min())
    snitt = [0.0]
    for (_, _, s0), (_, i1, _) in zip(pos, pos[1:]):
        t, db = tyst(E[s0 - 1] - 0.12, S[i1] + 0.08); snitt.append(t)
        if db > -42: print(f'  svag paus {db:.0f} dB vid {t:.2f}')
    snitt.append(tot)
    lufs = []
    for (n, i, j), a, c in zip(pos, snitt, snitt[1:]):
        f = f'{ut}/{n}.m4a'; seg = np.where(rms[int(a * 100):int(c * 100)] > -48)[0]
        if len(seg) == 0: print('  TOM', n); continue
        a1, c1 = max(a, a + seg[0] / 100 - 0.06), min(c, a + (seg[-1] + 1) / 100 + 0.14)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', f'{a1:.3f}', '-to', f'{c1:.3f}', '-i', mp3, '-af', f'afade=t=in:d=0.01,afade=t=out:st={c1 - a1 - 0.04:.3f}:d=0.04', '-ar', '44100', '-c:a', 'aac', '-b:a', '160k', f], check=True)
        lufs.append((n, c1 - a1, float(rms[int(a1 * 100):int(c1 * 100)].max()), j - i))
    med = np.median([l[2] for l in lufs]); takt = np.median([l[1] / (l[3] + 4) for l in lufs])
    print(f'{b} {vem}: {len(lufs)} klipp, tagning {tot:.1f} s, topp-rms median {med:.0f} dB')
    for n, d, r, k in lufs:
        if abs(r - med) > 7 or not 0.5 < d / (k + 4) / takt < 1.9: print(f'  kolla {n}: {d:.2f} s, {r - med:+.0f} dB')
shutil.copy('assets/ljud/roster/alfabet/abc-l-recept-3/n-vad-gor-kritan.m4a', ut)
