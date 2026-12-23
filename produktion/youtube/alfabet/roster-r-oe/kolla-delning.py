#!/usr/bin/env python3
"""Hittar ord som hamnat i fel klipp: whisper på varje klipp för sig, första och sista ordet mot manus. python3 kolla-delning.py <b> [...]"""
import difflib, os, re, subprocess, sys, tempfile
T = tempfile.mkdtemp(); W = lambda s: re.findall(r'[a-zåäöé0-9]+', s.lower())
lik = lambda a, b: difflib.SequenceMatcher(None, a, b).ratio()
for b in sys.argv[1:]:
    m = f'assets/ljud/roster/alfabet/abc-{b}-recept-3'; r = [re.match(r'(\S+)\s+\[[^\]]*\]\s*(.+)', l).groups() for l in open(f'produktion/youtube/alfabet/abc-{b}-recept-3/malin-{b}-recept-3.txt') if l.strip()]
    r = [x for x in r if os.path.exists(f'{m}/{x[0]}.m4a')]
    for n, _ in r: subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', f'{m}/{n}.m4a', '-af', 'adelay=300,apad=pad_dur=1', '-ar', '16000', '-ac', '1', f'{T}/{n}.wav'], check=True)
    subprocess.run(['whisper-cli', '-m', os.path.expanduser('~/.flow-mcp/models/ggml-large-v3-turbo-q5_0.bin'), '-l', 'sv', '-nt', '-np', '-otxt'] + [f'{T}/{n}.wav' for n, _ in r], capture_output=True)
    for n, x in r:
        h = W(open(f'{T}/{n}.wav.txt').read()); a = W(x)
        if not h or abs(len(h) - len(a)) >= 1 and (lik(h[-1], a[-1]) < .6 or lik(h[0], a[0]) < .6): print(f'  {b} {n}: manus "{x}" | hörs "{" ".join(h)}"')
    print(b, len(r), 'klipp kontrollerade', flush=True)
