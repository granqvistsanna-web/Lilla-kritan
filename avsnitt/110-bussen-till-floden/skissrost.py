#!/usr/bin/env python3
"""Skissröst (macOS egen röst Alva, gratis och lokal) på varje rad som Malin inte har spelat in, lika lång som i langder.py. Bara för tiderna i förhandsvisningen, aldrig i en färdig film."""
import subprocess
from pathlib import Path
from langder import rader
UT = Path(__file__).resolve().parent / 'skissrost'; UT.mkdir(exist_ok=True); W = UT / 'tmp.wav'
langd = lambda f: float(subprocess.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True, check=True).stdout)
for _, namn, text, l, fin in rader():
    subprocess.run(['say', '-v', 'Alva', '-r', '150', '-o', W, '--data-format=LEI16@22050', text], check=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', W, '-af', 'silenceremove=start_periods=1:start_threshold=-45dB,areverse,silenceremove=start_periods=1:start_threshold=-45dB,areverse,aresample=48000', UT / 'tmp2.wav'], check=True)
    k = langd(UT / 'tmp2.wav') / l      # bara snabbare, aldrig långsammare
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-i', UT / 'tmp2.wav', '-af', f'atempo={min(max(k, 1), 2):.4f},loudnorm=I=-19:TP=-3', '-ar', '48000', '-ac', '2', '-c:a', 'aac', UT / f'{namn}.m4a'], check=True); print(namn, l, round(k, 2))
for f in UT.glob('tmp*'): f.unlink()
