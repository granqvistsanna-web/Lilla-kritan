"""Munnen följer ljudet (Sanna 2026-11-30 'improve mouth movements'): styrkan i tvättbjörnens ljud, 30 värden/s, 0–1 → mun.json. Kör om när ett ljud byts."""
import glob, json, os, subprocess
import numpy as np
D = os.path.dirname(os.path.abspath(__file__)); R = os.path.abspath(f'{D}/../../../..'); ut = {}
for f in sorted(glob.glob(f'{R}/assets/ljud/effekter/tvattbjorn-gullig/tvattbjorn-gullig-*.m4a') + glob.glob(f'{R}/assets/ljud/effekter/tvattbjorn-gullig-en/tvattbjorn-gullig-*.m4a') + glob.glob(f'{R}/assets/ljud/effekter/tvattbjorn-gullig-de/tvattbjorn-gullig-*.m4a')):   # -en: engelska hej/hej då, nycklarna 'en-1' … (2026-12-04)
    a = np.frombuffer(subprocess.run(['ffmpeg', '-loglevel', 'error', '-i', f, '-ac', '1', '-ar', '24000', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    e = np.array([np.sqrt((a[i:i + 800] ** 2).mean()) for i in range(0, len(a), 800)])
    e = np.clip((e / np.percentile(e, 97)) ** 0.7, 0, 1); e[e < 0.12] = 0
    e = np.convolve(np.pad(e, 1), [0.25, 0.5, 0.25], 'valid')   # mjukt, så att munnen inte hackar
    ut[('en-' if '-en/' in f else 'de-' if '-de/' in f else '') + os.path.basename(f)[len('tvattbjorn-gullig-'):-4]] = [round(float(v), 2) for v in e]
json.dump(ut, open(f'{D}/mun.json', 'w')); print(len(ut))
