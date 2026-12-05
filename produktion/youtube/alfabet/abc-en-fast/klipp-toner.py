#!/usr/bin/env python3
"""Klipper bokstavens fem engelska toner ur en tagning till scenens x-filer (engelska ABC, 2026-12-05).

  python3 klipp-toner.py <tagning.mp3> <utmapp>      t.ex. … olivia-b.mp3 assets/ljud/roster/alfabet/abc-b-recept-3-en

Tagningen säger i ordning: glad "Bee!", hälsar "Bee-bee!", ja "Bee! Bee!", undrar "Bee?", nej "Bee-bee." (lågt),
med tystnad emellan (texten i bokstav-prov). Tystnaderna hittas med silencedetect (−40 dB, 0,18 s); x-hejda är samma som x-ja.
Varje fil: 0,03 s marginal, toppen −3 dBFS, m4a.
"""
import re, subprocess, sys

tagning, ut = sys.argv[1:3]
err = subprocess.run(['ffmpeg', '-hide_banner', '-i', tagning, '-af', 'silencedetect=n=-40dB:d=0.18', '-f', 'null', '-'], capture_output=True, text=True).stderr
starts = [float(x) for x in re.findall(r'silence_start: ([\d.]+)', err)]
ends = [float(x) for x in re.findall(r'silence_end: ([\d.]+)', err)]
langd = float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', tagning], capture_output=True, text=True).stdout)
if ends and starts and ends[0] < starts[0]: ends = ends[1:]   # tystnad i början
bitar = list(zip([0.0] + ends, starts + [langd]))
bitar = [(a, b) for a, b in bitar if b - a > 0.12]
if len(bitar) != 5:
    sys.exit(f'väntade 5 toner, hittade {len(bitar)}: {bitar}')
namn = ['x-glad', 'x-halsar', 'x-ja', 'x-undrar', 'x-nej']
for n, (a, b) in zip(namn + ['x-hejda'], bitar + [bitar[2]]):
    a, b = max(0, a - 0.03), min(langd, b + 0.03)
    topp = float(re.search(r'max_volume: (-?[\d.]+)', subprocess.run(['ffmpeg', '-ss', str(a), '-to', str(b), '-i', tagning, '-af', 'volumedetect', '-f', 'null', '-'],
                                                                    capture_output=True, text=True).stderr)[1])
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-ss', str(a), '-to', str(b), '-i', tagning, '-af', f'volume={-3 - topp}dB,afade=t=in:d=0.01,areverse,afade=t=in:d=0.03,areverse',
                    '-c:a', 'aac', '-b:a', '160k', f'{ut}/{n}.m4a'], check=True)
    print(f'{n:9} {a:.2f}–{b:.2f}')
