#!/usr/bin/env python3
"""Jämnar de tio gissningsljuden till ljud/<sak>.m4a (högst -15,5 LUFS, topp ca -2 dB) och skriver ljud.json.
Openverse-inspelningarna är svaga med höga toppar: höjda rakt av slog de i taket (dörren mest). Originalen i effekter/ är orörda."""
import json, subprocess as sp, sys
S = 'dorr telefon nycklar klocka dammsugare kran tandborste tvattmaskin bok sang'.split(); MAL = -15.5; ut = json.load(open('ljud.json'))   # python3 ljud.py [telefon …]: bara de nämnda
VAL = dict(telefon=5, nycklar=2, kran=3, tandborste=2, tvattmaskin=3, bok=3, sang=3)   # Sannas val 2026-12-22 (ElevenLabs, lyssna.html: Ny A = 2, Ny B = 3); telefon: ringsignal.py (Sanna 2026-12-24: klassisk ringklocka, rrrr); resten är tagning 1
VATTEN = "volume='if(lt(t,1.28),1,min(1+(t-1.28)*20,3.2))':eval=frame,"   # kranen: vattnet efter dropparna är 15 dB svagare än dem, höj det 10 dB
def kor(f, af, *u): return sp.run(['ffmpeg', '-y', '-nostats', '-i', f, '-af', af, *u], capture_output=True, text=True).stderr
def matt(f): o = kor(f, 'apad=pad_dur=1,ebur128=peak=true', '-f', 'null', '-').rsplit('Summary', 1)[1]; return float(o.split('I:')[1].split()[0]), float(o.split('Peak:')[1].split()[0])
for n in sys.argv[1:] or S:
    f = f'../../../../assets/ljud/effekter/gissa-{n}/gissa-{n}-{VAL.get(n, 1)}.m4a'; u = f'ljud/{n}.m4a'; l0, p0 = matt(f)
    g = min(MAL - l0, -2 - p0 + 6)   # topparna tas ner högst 6 dB: korta knackningar och tick får ligga lägre i medel än en motor
    kor(f, f'aresample=48000,{VATTEN if n == "kran" and n not in VAL else ""}volume={g}dB,alimiter=limit=0.75:attack=2:release=60:level=disabled', '-c:a', 'aac', '-b:a', '192k', u); l, p = matt(u)
    ut[n] = dict(fil=f'produktion/youtube/mix/gissa-ljudet-hemma/{u}', langd=round(float(sp.run(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f], capture_output=True, text=True).stdout), 2),
                 x=round(10 ** ((l - MAL) / 20), 3))   # koden höjer till -15,5: x tar tillbaka det, filen spelas som den är
    print(f'{n:12} +{g:.1f} dB -> {l} LUFS, topp {p}')
json.dump(ut, open('ljud.json', 'w'), indent=2)
