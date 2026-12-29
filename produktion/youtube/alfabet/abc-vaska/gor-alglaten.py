#!/usr/bin/env python3
"""Älgens stämningsljud, ElevenLabs Sound Effects (kostar krediter). Sanna 28/12: "älgen need some more sound effect such as hmm hihi ooo hmpf
and so on for moods in the abc väska videos and similar". Tagningar som finns hoppas över. Taket räknas ur svarens character-cost.

  python3 gor-alglaten.py [namn …]     bara vissa stämningar"""
import json, os, re, sys, urllib.error, urllib.request
from concurrent.futures import ThreadPoolExecutor
UT = os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../ljud-original/effekter/alg-lynne')
TAK, ANTAL = 5000, int(os.environ.get('ANTAL', 4))      # ANTAL=1: tre tagningar av de djupa (d-)
FIGUR = 'Big gentle cartoon moose character, low warm round voice, slightly nasal and hollow through a big soft muzzle, cute and friendly, for a toddler picture-book cartoon'
SLUT = 'absolutely no spoken words in any language, only the character\'s vocal sound, close dry recording, no music, no background'
P = {'hmm': (1.2, 'one short thoughtful closed-mouth hum that rises a little at the end, curious and pondering'),
     'hihi': (1.3, 'a short bubbly closed-mouth giggle, three quick soft chuckles, shy and delighted'),
     'ooo': (1.4, 'one long rounded vowel of wonder that glides gently up and then down, amazed and happy'),
     'hmpf': (0.9, 'one short grumpy huff through the nose, pouty and a little offended but funny and harmless'),
     'oj': (0.9, 'one short surprised rounded vocal gasp that jumps up in pitch, startled but cheerful'),
     'aha': (1.2, 'two short vocal notes, the first low and the second higher and longer, a happy moment of understanding'),
     'mums': (1.4, 'a long satisfied closed-mouth hum while enjoying something tasty, content, with a tiny soft smack'),
     'puh': (1.2, 'one breathy tired puff of air blown out through loose lips, relieved after something heavy'),
     'suck': (1.6, 'one long cosy contented sigh with a soft low hum that falls slowly, calm and happy'),
     'gasp': (1.9, 'one slow sleepy yawn, a soft breath in and a long low falling vowel out, cosy and drowsy')}
# Omgång 2 ("d-"): första omgångens oj, aha, ooo, hihi och hmm blev för ljusa (300–560 Hz). Samma figur, djupare
DJUP = 'Very big gentle cartoon moose character, deep low chesty male voice around 150 hertz, slow and warm, never high or squeaky, slightly nasal through a big soft muzzle, cute and friendly, for a toddler picture-book cartoon'
P2 = {'d-hmm': P['hmm'], 'd-ooo': P['ooo'], 'd-oj': (1.0, 'one short low surprised rounded vocal sound, startled but cheerful'),
      'd-hihi': (1.4, 'a short deep closed-mouth chuckle, three soft low laughs, shy and delighted'),
      'd-aha': (1.2, 'two low hums, the second higher and longer, a happy moment of understanding'),
      # hälsningen (Sanna 29/12: "the älg need to respond more at start and say hello"). Inga hälsningsord i prompten: då sägs de högt
      'd-hej': (1.2, 'one short happy two-note call on an open vowel, low then a little higher, warm, greeting a friend')}
FIGURER = {**{k: FIGUR for k in P}, **{k: DJUP for k in P2}}; P.update(P2)
key = os.environ.get('ELEVENLABS_API_KEY') or re.findall(r"^export ELEVENLABS_API_KEY=['\"]?([^'\"\n]+)", open(os.path.expanduser('~/.zshrc')).read(), re.M)[-1]
os.makedirs(UT, exist_ok=True); LOGG = f'{UT}/kostnad.tsv'
brukat = sum(int(l.split('\t')[1]) for l in open(LOGG)) if os.path.exists(LOGG) else 0

def gor(jobb):
    namn, n = jobb; d, text = P[namn]; fil = f'{UT}/{namn}-{n}.mp3'
    r = urllib.request.Request('https://api.elevenlabs.io/v1/sound-generation?output_format=mp3_44100_192', json.dumps({'text': f'{FIGURER[namn]}: {text}, {SLUT}', 'duration_seconds': d,
        'prompt_influence': .55, 'model_id': 'eleven_text_to_sound_v2'}).encode(), {'xi-api-key': key, 'Content-Type': 'application/json'})
    try:
        with urllib.request.urlopen(r, timeout=90) as s: ljud, pris = s.read(), int(s.headers.get('character-cost') or round(d * 40))
    except urllib.error.HTTPError as e: return f'FEL {namn}-{n}: {e.code} {e.read()[:200]}', 0
    open(fil, 'wb').write(ljud); open(LOGG, 'a').write(f'{namn}-{n}\t{pris}\n'); return f'klar {namn}-{n} ({pris})', pris

ko = [(a, n) for a in (sys.argv[1:] or P) for n in range(1, ANTAL + 1 + 2 * (a[:2] == 'd-')) if not os.path.exists(f'{UT}/{a}-{n}.mp3')]
while ko:
    if brukat + 4 * 100 > TAK: sys.exit(f'STOPP: {brukat} av {TAK} krediter använda')
    nu, ko = ko[:4], ko[4:]
    with ThreadPoolExecutor(4) as e: svar = list(e.map(gor, nu))
    for t, p in svar: print(t); brukat += p
    if any(t.startswith('FEL') for t, _ in svar): sys.exit(1)
print(f'{brukat} krediter totalt')
