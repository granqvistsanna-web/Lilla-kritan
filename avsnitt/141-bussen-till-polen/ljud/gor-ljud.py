#!/usr/bin/env python3
"""Ljudförslagen till 141: python3 ljud/gor-ljud.py -> ljud/<namn>.wav (mono 48 kHz, topp -9 dBFS) och prov/ljud-att-lyssna-pa.m4a.
Allt är byggt av ljud som redan finns i assets/ljud/effekter/, utom drakpust-b som är brus format i kod. Källor och licenser står i effekternas README."""
import subprocess
from pathlib import Path
import numpy as np
H = Path(__file__).resolve().parent; E = H.parents[2] / 'assets/ljud/effekter'; SR = 48000
def las(n, af='anull'):
    f = E / n.rsplit('-', 1)[0] / f'{n}.m4a'; assert f.exists(), f
    return np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(f), '-af', af, '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], check=True, capture_output=True).stdout, np.float32)
def ner(k): return f'aresample={SR},asetrate={round(SR * k)},aresample={SR}'          # k < 1: mörkare och långsammare
def topp(x, db=-9):
    x = np.trim_zeros(np.where(np.abs(x) < 1e-4 * np.abs(x).max(), 0, x)).copy(); n = min(240, len(x) // 4); x[:n] *= np.linspace(0, 1, n); m = min(1900, len(x) // 4); x[-m:] *= np.linspace(1, 0, m); return x * 10 ** (db / 20) / np.abs(x).max()
def fffuh():
    """mjuk låga: mörkt brus som sväller på 0,12 s, fladdrar lite och dör ut på 0,9 s, diskanten försvinner först"""
    r = np.random.default_rng(141); n = int(SR * 1.1); t = np.arange(n) / SR; F = np.fft.rfftfreq(n, 1 / SR)
    b = lambda lo, hi: np.fft.irfft(np.fft.rfft(r.standard_normal(n)) / (1 + (F / hi) ** 4) * (F / lo) ** 2 / (1 + (F / lo) ** 2), n); s = lambda x: x / x.std()
    fladder = 1 + .22 * np.interp(t, np.arange(0, 1.2, .045), r.standard_normal(27)); upp = np.clip(t / .12, 0, 1) ** 1.5
    return (s(b(90, 420)) * np.exp(-np.maximum(t - .12, 0) / .30) + .45 * s(b(500, 2200)) * np.exp(-np.maximum(t - .1, 0) / .13)) * upp * fladder * np.clip((1.1 - t) / .2, 0, 1)
G = [('klapper', [('klapper-a', lambda: las('albatross-klapper-1')), ('klapper-b', lambda: las('albatross-klapper-1', 'atempo=1.35'))]),
     ('frustning', [('frust-a', lambda: las('noshorning-puff-3')), ('frust-b', lambda: las('fnys-6', ner(.68) + ',lowpass=f=2600')), ('frust-c', lambda: las('triceratops-puff-1', ner(.75)))]),
     ('drakens pust', [('drakpust-a', lambda: las('dinon-pust-3', ner(.8) + ',lowpass=f=3500')), ('drakpust-b', fffuh), ('drakpust-c', lambda: las('moln-puff-1'))]),
     ('trägnissel', [('gnissel-a', lambda: las('garderob-knarr-1')), ('gnissel-b', lambda: las('tra-knarr-1', ner(.85)))]),
     ('visentens steg', [('steg-a', lambda: las('triceratops-steg-1')), ('steg-b', lambda: las('steg-stor-1'))])]
ut = [np.zeros(SR // 2)]; T = .5
for g, V in G:
    for n, f in V:
        x = topp(f()); subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', str(H / f'{n}.wav')], input=x.astype(np.float32).tobytes(), check=True)
        S = np.abs(np.fft.rfft(x)) ** 2; F = np.fft.rfftfreq(len(x), 1 / SR); print(f'{int(T // 60)}:{T % 60:04.1f}  {g}: {n}  {len(x) / SR:.2f} s, tyngdpunkt {(S * F).sum() / S.sum():.0f} Hz, medel {20 * np.log10(np.sqrt((x ** 2).mean())):.1f} dB')
        ut += [x, np.zeros(SR)]; T += len(x) / SR + 1
    ut.append(np.zeros(int(SR * 1.5))); T += 1.5
subprocess.run(['ffmpeg', '-y', '-v', 'error', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'aac', '-b:a', '160k', str(H.parent / 'prov/ljud-att-lyssna-pa.m4a')], input=np.concatenate(ut).astype(np.float32).tobytes(), check=True)
