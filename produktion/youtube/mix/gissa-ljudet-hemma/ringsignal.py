#!/usr/bin/env python3
"""Telefonens ringsignal till Gissa ljudet: hemma (Sanna 2026-12-24: "more classic ring tone rrrr"): en gammal telefon med två klockor, "rrrring … rrrring".
Inspelningen är "Old style phone ringer" av MPTSound (CC0, freesound.org/people/MPTSound/sounds/552484, via Openverse): klockorna ligger på 1 283 och 1 656 Hz
och hammaren slår 20 gånger/s. Här: två ringningar med 0,55 s paus i stället för 1,5, rullningen lite tydligare och diskanten mjukare.
python3 ringsignal.py -> effekter/gissa-telefon/gissa-telefon-5.m4a   (4 är marimbasignalen från 2026-12-23)"""
import subprocess
import numpy as np
SR = 48000; M = '../../../../assets/ljud/effekter/gissa-telefon/'
RING = ((0., 1.62), (2.5, 1.62)); STARTER = (.02, 1.72); LANGD = 3.3   # (var i originalet, hur länge med utklangen); var de läggs
x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', M + 'ringklocka-original.mp3', '-af', 'highpass=f=350,treble=g=-5:f=6000', '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout, np.float32)
snitt = lambda y, s: np.convolve(y, np.ones(int(s * SR)) / int(s * SR), 'same')
g = snitt(np.abs(x), .008) / (snitt(np.abs(x), .05) + 1e-4)   # hammarslagen mot medelnivån kring dem
x = x * np.clip(g, .4, 1.8) ** 1.2                            # lyfter slagen och sänker mellan dem: rrrr
ut = np.zeros(int(LANGD * SR))
for (a, l), s in zip(RING, STARTER):
    d = x[int(a * SR):int((a + l) * SR)].copy(); t = np.arange(len(d)) / SR
    d *= np.clip(t / .005, 0, 1) * np.clip((l - t) / .35, 0, 1); i = int(s * SR); n = min(len(d), len(ut) - i); ut[i:i + n] += d[:n]
ut *= .5 / np.abs(ut).max()
subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'aac', '-b:a', '192k', M + 'gissa-telefon-5.m4a'], input=ut.astype(np.float32).tobytes(), check=True); print(M + 'gissa-telefon-5.m4a')
