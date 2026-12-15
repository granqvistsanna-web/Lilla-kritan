#!/usr/bin/env python3
# Crayon's ABC, engelska långmixarna (Tiny Crayon TV, 2026-12-15): bokstavsfilmerna efter varandra, bara filmerna (ingen Gissa, inga pussel, ingen sång).
#   bash ../../../../verktyg/rendera-plats.sh python3 satt-ihop.py a-h   -> ../abc-a-h-en/abc-a-h-en.mp4, kapitel.txt, skarvar.txt
#   bash ../../../../verktyg/rendera-plats.sh python3 satt-ihop.py i-p   -> ../abc-i-p-en/abc-i-p-en.mp4
# Första filmen behåller sitt intro, de andra börjar på den tomma klossen (2,1 s), alla utom den sista klipps strax före kritirisen (sista 8,7 s: iris, prenumerera-kort, outro).
# Sista filmen behåller sitt slut: kritirisen, prenumerera-kortet och outrot. Skarvarna är kritövergångar (skillen kritovergang, typ A klotter) i nästa bokstavs ramfärg.
# Förberedelse (ur kritövergång): node verktyg/kritovergang/render.mjs a-<färg>[-h] för varje färg som saknas; skriptet gör det själv om filen saknas.
import os, re, shutil, sys, subprocess as sp
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__)))
AL, LJ, KO = '../../alfabet', '../../../../assets/ljud', '../../../../verktyg/kritovergang'
film = lambda l: f'{AL}/abc-{l}-recept-3/abc-{l}-recept-3-en.mp4'
KRIT, INN, FORE_IRIS = 0.9, 2.1, 0.4   # kritövergången täcker sista 0,9 s; nästa film börjar 2,1 s in; klippet sker 0,4 s före kritirisen
# bokstav: (filmens längd, där kritirisen börjar (mätt 15/12), ramfärg)
D = {
 'a': (273.03, 264.33, '#e5302a'), 'b': (276.63, 267.93, '#2e78d2'), 'c': (267.54, 258.84, '#8e5bd0'), 'd': (273.77, 265.07, '#e0803a'),
 'e': (272.80, 264.00, '#3e9e4f'), 'f': (275.75, 267.15, '#1c9c9a'), 'g': (288.40, 279.60, '#e9b021'), 'h': (303.94, 295.14, '#d8719c'),
 'i': (269.57, 260.87, '#de8878'), 'j': (294.23, 285.63, '#86b52c'), 'k': (286.77, 277.97, '#884275'), 'l': (295.70, 286.90, '#43aad5'),
 'm': (287.51, 278.71, '#ea8f62'), 'n': (266.77, 257.97, '#df6095'), 'o': (268.20, 259.50, '#849033'), 'p': (276.93, 268.23, '#515ab9'),
}
TITEL = open('titlar.txt').read().split('\n') if os.path.exists('titlar.txt') else []
SPANN = (sys.argv[1] if len(sys.argv) > 1 else 'a-h').lower()
L = [c for c in D if SPANN[0] <= c <= SPANN[-1]]
T = f'.tmp-{SPANN}'; NAMN_UT = f'abc-{SPANN}-en'; UTD = f'../{NAMN_UT}'; os.makedirs(UTD, exist_ok=True)
PREN_SLUT = None
V = '-c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -color_range tv -r 30 -an'.split()
W = '-ar 48000 -ac 2 -c:a pcm_s16le -vn'.split()
SKALA = 'fps=30,scale=1920:1080:flags=lanczos:out_range=tv,setsar=1'
def ff(*a): sp.run(['ffmpeg', '-loglevel', 'error', '-y', *map(str, a)], check=True)
def langd(f): return float(sp.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
def lufs(f, a, l): return float(re.findall(r'^ +I: +(\S+)', sp.run(['ffmpeg', '-nostats', '-ss', str(a), '-t', str(l), '-i', f, '-vn', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr, re.M)[-1])
rutor = lambda s: round(s * 30)
for c in L: assert abs(langd(film(c)) - D[c][0]) < 0.25, f'{c}: {langd(film(c))} s, väntade {D[c][0]}'
shutil.rmtree(T, ignore_errors=True); os.makedirs(T)

def klipp(namn, f, inn, ut, fadein=True):
    n = rutor(ut - inn); sek = n / 30
    ff('-ss', inn, '-i', f, '-vf', SKALA + ',tpad=stop_mode=clone:stop_duration=1', '-frames:v', n, *V, f'{T}/{namn}.mp4')
    fk = f'[0:a]volume={-15 - lufs(f, inn, sek):.2f}dB,aresample=192000,alimiter=limit=0.74:level=false,aresample=48000' + (',afade=t=in:d=0.1' if fadein else '')
    ff('-ss', inn, '-t', f'{sek:.3f}', '-i', f, '-filter_complex', fk + f',apad,atrim=0:{sek:.6f}[o]', '-map', '[o]', *W, f'{T}/{namn}.wav')

def krit(fore, efter, mov):
    """Kritövergång mellan två färdiga klipp (som mix-abc-a-j/satt-ihop.py): täcker slutet av före och början av efter."""
    mov = f'{KO}/bilder/{mov}.mov'
    Lf = langd(f'{T}/{fore}.mp4'); S = Lf - KRIT
    for x, fk in ((fore, f'[1:v]trim=end_frame=27,setpts=PTS+{S:.3f}/TB[o]'), (efter, '[1:v]trim=start_frame=27,setpts=PTS-STARTPTS[o]')):
        n = rutor(langd(f'{T}/{x}.mp4'))
        ff('-i', f'{T}/{x}.mp4', '-i', mov, '-filter_complex', f'{fk};[0:v][o]overlay=eof_action=' + ('repeat' if x == fore else 'pass') + '[v]', '-map', '[v]', '-frames:v', n, *V, f'{T}/{x}-k.mp4'); os.replace(f'{T}/{x}-k.mp4', f'{T}/{x}.mp4')
    E = f'{LJ}/effekter'
    ff(*[a for k in (1, 2, 3, 4) for a in ('-i', f'{E}/skrrrrt-kort/skrrrrt-kort-{k}.m4a')], '-i', f'{E}/swoosh/swoosh-1.m4a', '-filter_complex',
       '[1]adelay=185:all=1[b];[2]adelay=370:all=1[c];[3]adelay=555:all=1[d];[4]adelay=980:all=1,volume=0.6[h];[0][b][c][d][h]amix=inputs=5:normalize=0,volume=-10dB,aformat=sample_rates=48000:channel_layouts=stereo', *W, f'{T}/s-{fore}.wav')
    lf = langd(f'{T}/{fore}.wav')
    ff('-i', f'{T}/{fore}.wav', '-i', f'{T}/s-{fore}.wav', '-filter_complex', f'[0:a]afade=t=out:st={lf - 0.5:.3f}:d=0.5[x];[1:a]adelay={int(S * 1000)}:all=1[s];[x][s]amix=inputs=2:duration=first:normalize=0[o]', '-map', '[o]', *W, f'{T}/{fore}-k.wav')
    ff('-i', f'{T}/{efter}.wav', '-ss', KRIT, '-i', f'{T}/s-{fore}.wav', '-filter_complex', '[1:a]apad[s];[0:a][s]amix=inputs=2:duration=first:normalize=0[o]', '-map', '[o]', *W, f'{T}/{efter}-k.wav')
    for x in (fore, efter): os.replace(f'{T}/{x}-k.wav', f'{T}/{x}.wav')

def del_(i):
    c = L[i]; inn = 0 if i == 0 else INN
    ut = D[c][0] if i + 1 == len(L) else D[c][1] - FORE_IRIS
    klipp(f'{i}', film(c), inn, ut, fadein=i > 0)
with ThreadPoolExecutor(3) as p: list(p.map(del_, range(len(L))))
for i in range(len(L) - 1): krit(f'{i}', f'{i + 1}', f'a-{D[L[i + 1]][2].lstrip("#")}' + ('-h' if (i + 1) % 2 else ''))
t, kap, sk = 0, [], []
for i, c in enumerate(L):
    kap.append(f'{int(t) // 60}:{int(t) % 60:02d} {c.upper()}')
    if i: sk.append(f'{t:.2f} {i}')
    d, w = langd(f'{T}/{i}.mp4'), langd(f'{T}/{i}.wav'); assert abs(d - w) < 0.02, (i, d, w); t += d
open(f'{UTD}/kapitel.txt', 'w').write('\n'.join(kap) + '\n'); open(f'{UTD}/skarvar.txt', 'w').write('\n'.join(sk) + '\n')
for e in ('mp4', 'wav'): open(f'{T}/{e}.txt', 'w').write(''.join(f"file '{i}.{e}'\n" for i in range(len(L))))
ff('-f', 'concat', '-safe', 0, '-i', f'{T}/mp4.txt', '-c', 'copy', f'{T}/hel.mp4'); ff('-f', 'concat', '-safe', 0, '-i', f'{T}/wav.txt', '-c', 'copy', f'{T}/hel.wav')
UT = f'{UTD}/{NAMN_UT}.mp4'
if os.path.exists(UT): os.makedirs(f'{UTD}/aldre', exist_ok=True); os.replace(UT, f'{UTD}/aldre/{NAMN_UT}-forra.mp4')
ff('-i', f'{T}/hel.mp4', '-i', f'{T}/hel.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', UT)
shutil.rmtree(T); print(langd(UT)); print(open(f'{UTD}/kapitel.txt').read())
