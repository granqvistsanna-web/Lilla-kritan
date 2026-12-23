#!/usr/bin/env python3
"""Mobilens ringsignal till Gissa ljudet: hemma (Sanna 2026-12-23: modern telefon). Egen liten signal i kod: samma sex marimbatoner två gånger,
i musikbäddens tonart (C-dur), och telefonens mjuka vibration under.   python3 ringsignal.py -> effekter/gissa-telefon/gissa-telefon-4.m4a"""
import subprocess
import numpy as np
SR = 48000; N = int(2.4 * SR); t = np.arange(N) / SR; x = np.zeros(N)
TON = [79, 84, 88, 84, 91, 88]; STEG = .125; STARTER = (.02, 1.16)   # G5 C6 E6 C6 G6 E6
for s in STARTER:
    for i, n in enumerate(TON):
        a = s + i * STEG; f = 440 * 2 ** ((n - 69) / 12); d = np.clip(t - a, 0, None); pa = (t >= a) * np.minimum(1, d / .003)
        x += pa * (np.sin(2 * np.pi * f * d) * np.exp(-d / .22) + .35 * np.sin(2 * np.pi * 3.93 * f * d) * np.exp(-d / .05) + .25 * np.sin(2 * np.pi * 2 * f * d) * np.exp(-d / .12))   # marimba: grundton och fjärde deltonen
    d = t - s; hylla = np.clip(d / .04, 0, 1) * np.clip((.80 - d) / .08, 0, 1)
    x += .16 * hylla * np.tanh(2.5 * np.sin(2 * np.pi * 165 * t)) * (.75 + .25 * np.sin(2 * np.pi * 24 * t))   # vibrationen
x *= np.clip((2.4 - t) / .15, 0, 1); x *= .5 / np.abs(x).max()
ut = '../../../../assets/ljud/effekter/gissa-telefon/gissa-telefon-4.m4a'
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'aac', '-b:a', '192k', ut], input=x.astype(np.float32).tobytes(), check=True); print(ut)
