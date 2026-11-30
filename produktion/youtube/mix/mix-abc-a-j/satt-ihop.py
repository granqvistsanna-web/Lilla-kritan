#!/usr/bin/env python3
# ABC-mixen A–J: filmerna klipps vid sångens slut, klossbytet (klossbyte/klossbyte.mjs) binder ihop dem, prenumerera-kortet sist.
#   python3 satt-ihop.py    -> mix-abc-a-j.mp4, kapitel.txt och skarvar.txt
# Varje rad: bokstav, film, filmens väntade längd (stoppar om filmen är en annan version: mät då om ur window.LJUD), in, sångens slut, ramfärg, övrigt.
import json, os, re, shutil, subprocess as sp
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__)))
AL, LJ, T = '../../alfabet', '../../../../assets/ljud', '.tmp'
film = lambda l: f'{AL}/abc-{l}-recept-3/abc-{l}-recept-3.mp4'
HALL, BYTE = 0.6, 2.1    # bokstäverna står kvar efter sången; klossbytets längd
DELAR = [   # slutrenderingarna 30/11 (1080p, kritiris och prenumerera-kort sist). Sångens slut = "Hej då!" i LJUD minus 0,1 s.
 ('A', film('a'), 266.10, 0, 252.58, '#E5302A', {}),
 ('B', film('b'), 264.77, 2.1, 251.06, '#2E78D2', {}),
 ('C', film('c'), 258.34, 2.1, 244.79, '#8E5BD0', {}),
 ('D', film('d'), 263.37, 2.1, 250.50, '#E0803A', {}),
 ('E', film('e'), 260.60, 2.1, 248.00, '#3E9E4F', {}),
 ('F', film('f'), 273.77, 2.1, 260.86, '#1C9C9A', {}),
 ('G', film('g'), 275.23, 3.4, 261.83, '#E9B021', {'YTA': '896,553'}),
 ('H', film('h'), 270.13, 2.1, 256.99, '#D8719C', {}),
 ('I', film('i'), 264.03, 2.1, 250.86, '#DE8878', {}),
 ('J', film('j'), 289.53, 2.1, None, '#86B52C', {'ut': 282.8}),     # J har kvar sitt hej då och kritirisen; filmens eget kort klipps bort (mixens kort kommer sist)
]
PREN = '../../prenumerera/prenumerera.mp4'
V = '-c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -color_range tv -r 30 -an'.split()
W = '-ar 48000 -ac 2 -c:a pcm_s16le -vn'.split()
def ff(*a): sp.run(['ffmpeg', '-loglevel', 'error', '-y', *map(str, a)], check=True)
def langd(f): return float(sp.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
def lufs(f, a, l): return float(re.findall(r'^ +I: +(\S+)', sp.run(['ffmpeg', '-nostats', '-ss', str(a), '-t', str(l), '-i', f, '-vn', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr, re.M)[-1])
def rutor(s): return round(s * 30)

for l, f, L, *_ in DELAR: assert abs(langd(f) - L) < 0.25, f'{l}: {f} är {langd(f)} s, väntade {L}; mät om in/slut'
shutil.rmtree(T, ignore_errors=True); os.makedirs(T)

def del_(i):
    l, f, L, inn, slut, farg, o = DELAR[i]
    ut = o['ut'] if slut is None else slut + HALL
    n = rutor(ut - inn); sek = n / 30
    ff('-ss', inn, '-i', f, '-vf', 'fps=30,scale=1920:1080:flags=lanczos:out_range=tv,setsar=1,tpad=stop_mode=clone:stop_duration=1', '-frames:v', n, *V, f'{T}/{i}a.mp4')
    tal = sek if slut is None else slut - inn
    db = -15 - lufs(f, inn, tal)
    ton = '' if slut is None else f',afade=t=out:st={tal - 0.15:.3f}:d=0.15'
    ing, fk = ['-ss', inn, '-t', f'{tal:.3f}', '-i', f], f'[0:a]volume={db:.2f}dB,aresample=192000,alimiter=limit=0.77:level=false,aresample=48000{ton}'
    if i: fk += ',afade=t=in:d=0.1'
    ff(*ing, '-filter_complex', fk + f',apad,atrim=0:{sek:.6f}[o]', '-map', '[o]', *W, f'{T}/{i}a.wav')
    if i + 1 < len(DELAR):   # klossbytet in i nästa film, varannan från höger och vänster
        nl, nf, _, ninn, _, nfarg, no = DELAR[i + 1]
        sp.run(['node', 'klossbyte/klossbyte.mjs', f, f'{inn + sek:.3f}', nf, str(ninn), nfarg, str(1 if i % 2 == 0 else -1), f'{T}/{i}b-r.mp4'], check=True, env={**os.environ, 'YTA': no.get('YTA', '917,552')})
        assert langd(f'{T}/{i}b-r.mp4') > BYTE - 0.01
        ff('-i', f'{T}/{i}b-r.mp4', '-vf', 'scale=out_range=tv', *V, f'{T}/{i}b.mp4')
        ff('-i', f'{LJ}/effekter/swoosh/swoosh-1.m4a', '-i', f'{LJ}/effekter/pop/pop-1.m4a', '-ss', ninn - BYTE, '-i', f'{LJ}/musik/abc-bad-lang.m4a', '-filter_complex',
           f'[0:a]volume=-9dB,adelay=50:all=1[w];[1:a]volume=-8dB,adelay=1900:all=1[p];[2:a]atrim=0:{BYTE},afade=t=in:d=0.8,volume=-9.4dB[m];[w][p][m]amix=inputs=3:normalize=0,apad,atrim=0:{BYTE}[o]', '-map', '[o]', *W, f'{T}/{i}b.wav')
    return l

with ThreadPoolExecutor(3) as p: list(p.map(del_, range(len(DELAR))))
ff('-i', PREN, '-vf', 'fps=30,scale=1920:1080:out_range=tv,setsar=1', *V, f'{T}/pren.mp4'); pl = langd(f'{T}/pren.mp4')
ff('-i', PREN, '-af', f'apad,atrim=0:{pl:.6f}', *W, f'{T}/pren.wav')
ordn = [f'{i}{x}' for i in range(len(DELAR)) for x in 'ab' if os.path.exists(f'{T}/{i}{x}.mp4')] + ['pren']
t, kap, sk = 0, [], []
for x in ordn:
    if x.endswith('a'): b = DELAR[int(x[:-1])][0]; kap.append(f'{int(t) // 60}:{int(t) % 60:02d} Bokstaven {b}')
    if x.endswith('b'): sk.append(f'{t:.2f}')
    d, w = langd(f'{T}/{x}.mp4'), langd(f'{T}/{x}.wav'); assert abs(d - w) < 0.02, (x, d, w); t += d
open('kapitel.txt', 'w').write('\n'.join(kap) + '\n'); open('skarvar.txt', 'w').write('\n'.join(sk) + '\n')
for e in ('mp4', 'wav'): open(f'{T}/{e}.txt', 'w').write(''.join(f"file '{x}.{e}'\n" for x in ordn))
ff('-f', 'concat', '-safe', 0, '-i', f'{T}/mp4.txt', '-c', 'copy', f'{T}/hel.mp4'); ff('-f', 'concat', '-safe', 0, '-i', f'{T}/wav.txt', '-c', 'copy', f'{T}/hel.wav')
os.makedirs('aldre', exist_ok=True); os.path.exists('mix-abc-a-j.mp4') and os.replace('mix-abc-a-j.mp4', 'aldre/mix-abc-a-j-forra.mp4')
ff('-i', f'{T}/hel.mp4', '-i', f'{T}/hel.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', 'mix-abc-a-j.mp4')
shutil.rmtree(T); print(langd('mix-abc-a-j.mp4')); print(open('kapitel.txt').read())
