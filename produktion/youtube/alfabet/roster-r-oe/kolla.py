#!/usr/bin/env python3
"""Lägger bokstavens klipp på rad med 0,8 s tystnad mellan och låter whisper läsa: python3 kolla.py <b> → rader där det hörda skiljer sig."""
import difflib, os, re, subprocess, sys, tempfile
b = sys.argv[1]; m = f'assets/ljud/roster/alfabet/abc-{b}-recept-3'; T = tempfile.mkdtemp(); N = lambda s: ''.join(c for c in s.lower() if c.isalpha())
for vem in ('malin', 'olivia'):
    r = [re.match(r'(\S+)\s+\[[^\]]*\]\s*(.+)', l).groups() for l in open(f'produktion/youtube/alfabet/abc-{b}-recept-3/{vem}-{b}-recept-3.txt') if l.strip()]
    t, tider, lst = 0.0, [], ''
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'lavfi', '-i', 'anullsrc=r=16000:cl=mono', '-t', '0.8', f'{T}/s.wav'])
    for i, (n, x) in enumerate(r):
        subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{m}/{n}.m4a', '-ar', '16000', '-ac', '1', f'{T}/{i}.wav'], check=True)
        d = (os.path.getsize(f'{T}/{i}.wav') - 78) / 32000; tider.append((t, t + d)); t += d + 0.8; lst += f"file '{T}/{i}.wav'\nfile '{T}/s.wav'\n"
    open(f'{T}/l', 'w').write(lst); subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'concat', '-safe', '0', '-i', f'{T}/l', f'{T}/a.wav'], check=True)
    o = subprocess.run(['whisper-cli', '-m', os.path.expanduser('~/.flow-mcp/models/ggml-large-v3-turbo-q5_0.bin'), '-l', 'sv', '-ml', '1', '-sow', '-np', '-f', f'{T}/a.wav'], capture_output=True, text=True).stdout
    s = lambda q: sum(float(v) * k for v, k in zip(q.split(':'), (3600, 60, 1)))
    ord_ = [((s(a) + s(c)) / 2, w.strip()) for a, c, w in re.findall(r'\[(\S+) --> (\S+)\]\s*(.*)', o)]
    fel = 0
    for (n, x), (a, c) in zip(r, tider):
        h = ' '.join(w for q, w in ord_ if a - 0.4 <= q < c + 0.4)
        if difflib.SequenceMatcher(None, N(x), N(h)).ratio() < 0.8: fel += 1; print(f'  {b} {n}: manus "{x}" hörs "{h}"')
    print(f'{b} {vem}: {len(r) - fel}/{len(r)} stämmer')
