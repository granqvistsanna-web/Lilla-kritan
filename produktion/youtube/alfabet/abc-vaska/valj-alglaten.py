#!/usr/bin/env python3
"""Väljer och trimmar älgens stämningsljud: tagningar i produktion/ljud-original/effekter/alg-lynne → assets/ljud/effekter/alg-<namn>/ och verktyg/algljud.json.
  uv run --with librosa --with numpy --with soundfile python3 valj-alglaten.py"""
import json, os, re, subprocess
import librosa, numpy as np, soundfile as sf
os.chdir(os.path.join(os.path.dirname(os.path.abspath(__file__)), '../../../..')); SR = 44100; MAL = -23
O, U = 'produktion/ljud-original/effekter/alg-lynne', 'assets/ljud/effekter'
def l(n, st=0):   # tystnad bort, mjuk kant in och ut, ev. halvtoner
    y, _ = librosa.load(f'{O}/{n}.mp3', sr=SR); t = np.flatnonzero(abs(y) > abs(y).max() * .03); y = y[max(0, t[0] - 900):t[-1] + 2200]
    if st: y = librosa.effects.pitch_shift(y, sr=SR, n_steps=st)
    y[:400] *= np.linspace(0, 1, 400); y[-2600:] *= np.linspace(1, 0, 2600) ** 1.5; return y / abs(y).max() * .7
def kort(y, s): y = y[:int(s * SR)].copy(); b = int(.07 * SR); y[-b:] *= np.linspace(1, 0, b); return y * .8
aha = lambda a, s, b: np.concatenate([kort(a, s), np.zeros(int(.07 * SR)), b])   # låg ton, sedan högre: inget eget ljud gick uppåt
V = [('hmm', 'älgen funderar: vad ska den hämta, vad blir det?', [l('hmm-3'), l('d-hmm-1'), l('d-hmm-4')]),
     ('hihi', 'något är roligt eller kittlas', [l('d-hihi-1'), l('d-hihi-2'), l('d-hihi-4')]),
     ('ooo', 'älgen förundras: kritan ritar, något stort eller fint syns', [l('d-ooo-2'), l('d-ooo-5'), l('ooo-3')]),
     ('hmpf', 'missnöjd: fel sak, den får inte plats, något går snett', [l('hmpf-2'), l('hmpf-4'), l('hmpf-3')]),
     ('oj', 'överraskad: något faller, låter eller dyker upp', [l('d-oj-5'), l('d-oj-3')]),
     ('aha', 'älgen kommer på det, saken hittas', [aha(l('d-hmm-4'), .28, l('d-oj-5', 3)), aha(l('d-ooo-2', -1), .25, l('d-ooo-5', 3))]),
     ('mums', 'mat', [l('mums-2'), l('mums-4')]),
     ('puh', 'något är tungt, eller allt är klart', [l('puh-1'), l('puh-3')]),
     ('suck', 'nöjd: väskan är full, framme, mysigt', [l('suck-2'), l('suck-1')]),
     ('gasp', 'sömnig: kväll och god natt', [l('gasp-3'), l('gasp-4')]),
     ('hej', 'älgen hälsar: svarar på Malins hej och hej då', [l('d-hej-2'), l('d-hej-1')])]
ut = []
for namn, nar, ljud in V:
    m = f'{U}/alg-{namn}'; os.makedirs(m, exist_ok=True); filer = []
    for i, y in enumerate(ljud, 1):
        f = f'{m}/alg-{namn}-{i}.m4a'; sf.write('/tmp/alg.wav', y, SR)
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', '/tmp/alg.wav', '-c:a', 'aac', '-b:a', '160k', f], check=True)
        e = subprocess.run(['ffmpeg', '-hide_banner', '-i', f, '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
        lufs = float(re.findall(r'I:\s+(-?[\d.]+) LUFS', e)[-1]); filer.append({'fil': f'alg-{namn}/alg-{namn}-{i}', 'lufs': lufs, 'db': round(MAL - lufs, 1), 'langd': round(len(y) / SR, 2)})
    ut.append({'namn': namn, 'nar': nar, 'filer': filer}); print(namn, [(x['db'], x['langd']) for x in filer])
json.dump({'mal_lufs': MAL, 'om': 'Älgens stämningsljud (Sanna 2026-12-28). db = höjning till −23 LUFS i mixen. 5–8 per film, aldrig över Malins röst, aldrig samma fil två gånger i rad. Godkända av Sanna 2026-12-28 (sounds good).', 'reaktioner': ut}, open('verktyg/algljud.json', 'w'), ensure_ascii=False, indent=1)
