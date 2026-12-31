#!/usr/bin/env python3
"""Malins sex tagningar av rost.txt (samma anrop som inspelning-2026-12-28/alla.py). Kostar tecken. Det som finns hoppas över.
  python3 produktion/youtube/alfabet/abc-vaska-ae/skript/spela-in.py [kor]        utan kor: visar bara
"""
import os, re, subprocess, sys, time
from pathlib import Path
R = Path(__file__).resolve().parents[5]; os.chdir(R)
UT = Path("produktion/ljud-original/roster/alfabet/abc-vaska-ae"); DEL = ((1, 12), (13, 17), (18, 23), (24, 32), (33, 50), (51, 60))
L = [l.strip() for l in open("produktion/youtube/alfabet/abc-vaska-ae/rost.txt") if l.strip()]; assert len(L) == 60 == DEL[-1][1]
summa = 0
for k, (a, b) in enumerate(DEL, 1):
    rader = L[a - 1:b]; n = len("\n\n".join(re.match(r"\S+\s+(.+)", l)[1] for l in rader)); fil = UT / f"tagning-{k}.mp3"; finns = fil.exists() and fil.stat().st_size > 0
    print(f"tagning {k}: rad {a}–{b}, {n} tecken{' (finns)' if finns else ''}", flush=True); summa += n
    if finns or sys.argv[1:] != ["kor"]: continue
    UT.mkdir(parents=True, exist_ok=True); txt = fil.with_suffix(".txt"); txt.write_text("\n".join(rader) + "\n"); tmp = fil.with_suffix(".mp3.del")
    if subprocess.run(["python3", "verktyg/eleven-tagning.py", txt, tmp, "--sprak", "sv", "--rost", "zyfJspwEDo0sxPeFmtsn"]).returncode or not tmp.stat().st_size: tmp.unlink(missing_ok=True); sys.exit(f"STOPP vid tagning {k}")
    tmp.rename(fil); open("produktion/youtube/inspelning-2026-12-28/logg.tsv", "a").write(f"{time.strftime('%Y-%m-%d %H:%M')}\tABC väska Ä {k}/6\t{n}\t{fil}\n")
print("summa", summa)
