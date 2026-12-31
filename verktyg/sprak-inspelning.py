#!/usr/bin/env python3
"""Språkversionerna av Kritans resa 104 och 106 och Dinoland 1: från godkänt manus (<språk>/rost.txt) till repliker och langder.json.

  python3 verktyg/sprak-inspelning.py <104|106|dino1> <en|de|pl> spela   en hel tagning i ElevenLabs (drar tecken; vägrar om tagningen redan finns)
  python3 verktyg/sprak-inspelning.py <104|106|dino1> <en|de|pl> dela    dela-tagning.py, sedan toppen −3 dBFS i varje fil
  python3 verktyg/sprak-inspelning.py <104|106|dino1> <en|de|pl> matt    <språk>/langder.json: { namn: [svensk längd, språkets längd, [[svensk s, språkets s] …]] }

Det tredje fältet är orden som bilden väntar på (ORD nedan): räkningen i Dinoland (m15) och valens andra stråle i 106 (31, på "hål").
Whisper mäter dem; lyssna på raderna innan filmen renderas. Byggena: nalle-flow/bygg-en.sh och stenar-till-frukten/rendera-sprak.sh.
"""
import json, os, re, subprocess, sys
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(R)
ROST = dict(en='qlnUbSLa6XkXV9pK52QP', de='HSG0fTfxbcVZzohDGXwb', pl='3U1eLgixPqHuRDH10Wyb')      # Shanny, Mama, Julia
FILM = {'104': ('avsnitt/104-bussen-till-savannen', 'bussen-till-savannen'), '106': ('avsnitt/106-bussen-till-isen', 'bussen-till-isen'),
        '108': ('avsnitt/108-bussen-till-bondgarden', 'bussen-till-bondgarden'), '123': ('avsnitt/123-bussen-till-madagaskar', 'bussen-till-madagaskar'), '128': ('avsnitt/128-bussen-till-berlin', 'bussen-till-berlin'), '130': ('avsnitt/130-bussen-till-washington', 'bussen-till-washington'),
        'dino1': ('produktion/da2/stenar-till-frukten', 'stenar-till-frukten')}
ORD = {('dino1', 'm15-raknar'): ([1.18, 1.99, 2.80], dict(en=['one', 'two', 'three'], de=['eins', 'zwei', 'drei'], pl=['jeden', 'dwa', 'trzy'])),
       ('106', '31-valen-blaser-fakta'): ([3.88], dict(en=['hole'], de=['loch'], pl=['dziurk']))}      # orden i den svenska repliken (s in), och början på ordet i språkets
film, spr, steg = sys.argv[1:4]; mapp, namn = FILM[film]; lista = f'{mapp}/{spr}/rost.txt'; ut = f'assets/ljud/roster/{namn}-{spr}'; tag = f'produktion/ljud-original/roster/{namn}-{spr}.mp3'
rader = [l.split()[0] for l in open(lista) if l.strip()]
langd = lambda f: round(float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True, check=True).stdout), 3)
if steg == 'spela':
    if os.path.exists(tag): sys.exit(f'{tag} finns redan')
    subprocess.run(['python3', 'verktyg/eleven-tagning.py', lista, tag, '--sprak', spr, '--rost', ROST[spr]], check=True)
elif steg == 'dela':
    subprocess.run(['python3', 'verktyg/dela-tagning.py', tag, lista, ut], env={**os.environ, 'SPRAK': spr}, check=True)
    for n in rader:
        f = f'{ut}/{n}.m4a'; topp = float(re.search(r'max_volume: (\S+)', subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'volumedetect', '-f', 'null', '-'], capture_output=True, text=True).stderr)[1])
        if abs(topp + 3) > .3: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f, '-af', f'volume={-3 - topp:.1f}dB', '-c:a', 'aac', '-b:a', '128k', f + '.ny.m4a'], check=True); os.replace(f + '.ny.m4a', f)
elif steg == 'matt':
    en = f'{mapp}/en/langder.json'; sv = {k: v[0] for k, v in json.load(open(en)).items()} if os.path.exists(en) else {}      # svenska längderna: redan mätta till engelskan, annars ur de svenska filerna
    J = {}
    for n in rader:
        J[n] = [sv.get(n) or langd(f'assets/ljud/roster/{namn}/{n}.m4a'), langd(f'{ut}/{n}.m4a')]
        if (film, n) in ORD:
            tsv, sok = ORD[film, n]; sok = sok[spr]; w = f'/tmp/{namn}-{spr}-{n}.wav'; subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{ut}/{n}.m4a', '-af', 'apad=pad_dur=1', '-ar', '16000', '-ac', '1', w], check=True)
            h = subprocess.run(['whisper-cli', '-m', os.path.expanduser('~/.flow-mcp/models/ggml-large-v3-turbo-q5_0.bin'), '-l', spr, '-ml', '1', '-sow', '-f', w], capture_output=True, text=True).stdout
            t = [(sum(float(x) * m for x, m in zip(a.split(':'), (3600, 60, 1))), o.strip().lower()) for a, o in re.findall(r'\[(\S+) --> \S+\][ \t]*(.*)', h)]; hittat = [next((a for a, o in t if o.startswith(s)), None) for s in sok]
            # whispers ordtider kan ligga 0,3 s fel: ordet börjar där närmaste paus slutar, om det finns en inom 0,4 s
            paus = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', subprocess.run(['ffmpeg', '-hide_banner', '-i', w, '-af', 'silencedetect=noise=-30dB:d=0.06', '-f', 'null', '-'], capture_output=True, text=True).stderr)]
            hittat = [x if x is None else min([p for p in paus if abs(p - x) < .4] or [x], key=lambda p: abs(p - x)) for x in hittat]
            print(n, 'orden:', dict(zip(sok, hittat)), '– lyssna och rätta i langder.json om det behövs')
            if None in hittat or hittat != sorted(hittat): sys.exit(f'hittar inte orden i {n}: {t}')
            J[n].append([list(x) for x in zip(tsv, hittat)])
    fil = sys.argv[4] if len(sys.argv) > 4 else f'{mapp}/{spr}/langder.json'
    open(fil, 'w').write(json.dumps(J, ensure_ascii=False).replace('], "', '],\n"') + '\n'); print(fil, len(J), 'repliker')
