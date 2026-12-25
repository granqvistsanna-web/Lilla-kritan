#!/usr/bin/env python3
# ABC-mixen A–J (ombyggd 8/12): bokstavsfilmerna klipps vid sångens slut. Efter A–I en Gissa teckningen på samma bokstav
# (kritövergång in, klossbytet ut till nästa bokstav), efter J bokstavspusslen och alfabetssången 074, sist prenumerera-kortet.
#   bash ../../../../verktyg/rendera-plats.sh python3 satt-ihop.py a-d    -> ../mix-abc-a-d/mix-abc-a-d.mp4, kapitel.txt och skarvar.txt
# Ca 20 min per mix (Sanna 2026-12-08: 49 min för långt): fyra bokstäver, A–D med pusslen (ambulansen, bananen, delfinen), sedan E–H, I–L …
# Delar som inte finns än (gissa, pussel, 074) hoppas över, så mixen går att bygga i varje steg.
# Varje rad: bokstav, film, filmens väntade längd (stoppar om filmen är en annan version: mät då om ur window.LJUD), in, sångens slut, ramfärg, övrigt.
import os, re, shutil, sys, subprocess as sp
from concurrent.futures import ThreadPoolExecutor
os.chdir(os.path.dirname(os.path.abspath(__file__)))
AL, LJ, T, KO = '../../alfabet', '../../../../assets/ljud', '.tmp', '../../../../verktyg/kritovergang'
film = lambda l: f'{AL}/abc-{l}-recept-3/abc-{l}-recept-3.mp4'
gissa = lambda o: f'../../shorts/gissa/bokstaver/{o}/{o}-liggande-mix.mp4'
HALL, BYTE, KRIT = 0.6, 2.1, 0.9    # bokstäverna står kvar efter sången; klossbytets längd; kritövergången täcker sista 0,9 s före klippet
# Slutrenderingarna 8/12. Sångens slut = Malins "Hej då!" (B, C: bokstavens hej då) i LJUD minus 0,1 s; sången är slut där (t + langd ur LJUD).
DELAR = [
 ('A', film('a'), 260.30, 0, 247.10, '#E5302A', {'gissa': gissa('ankunge')}),
 ('B', film('b'), 256.97, 2.1, 244.78, '#2E78D2', {'gissa': gissa('buss')}),   # bussen i stället för badankan: ankungen är Gissa A (feedback mix-abc-a-d 7:59, 2026-12-09)
 ('C', film('c'), 249.91, 2.1, 237.86, '#8E5BD0', {'gissa': gissa('cykelhjalm')}),
 ('D', film('d'), 259.70, 2.1, 246.85, '#E0803A', {'gissa': gissa('drake-gron'), 'krit': 244.7}),   # sista slaget 244,6, sedan 2 s svans (som E, 2026-12-09)
 ('E', film('e'), 257.73, 2.1, 245.14, '#3E9E4F', {'gissa': gissa('eka'), 'krit': 242.2}),   # krit: kritövergången börjar på sista slaget (E:s sång klingar av 3 s före hej då; feedback mix-abc-e-h 4:00, 2026-12-09)
 ('F', film('f'), 266.71, 2.1, 253.82, '#1C9C9A', {'gissa': gissa('fisk'), 'krit': 253.0}),   # bokstäverna krymper och klossarna kommer upp från 253,4 (QA mix-abc-e-h 8:40, 2026-12-10)
 ('G', film('g'), 267.30, 3.4, 253.90, '#E9B021', {'YTA': '896,553', 'gissa': gissa('gurka')}),
 ('H', film('h'), 286.80, 2.1, 273.65, '#D8719C', {'gissa': gissa('helikopter'), 'krit': 272.75}),   # sista slaget 272,8, bokstäverna krymper från 273,3 (QA mix-abc-e-h 18:21, 2026-12-10)
 ('I', film('i'), 264.57, 2.1, 251.43, '#DE8878', {'gissa': gissa('isbjorn')}),
 ('J', film('j'), 295.60, 2.1, 282.26, '#86B52C', {'gissa': gissa('jojo')}),
 # K och L (ABC Mix 3, 2026-12-25): sångens slut mätt ur LJUD. krit saknas: lyssna på sista slaget (K 258,76, L 269,00) när mixen är byggd
 ('K', film('k'), 272.43, 2.1, 259.39, '#8B4A7E', {'gissa': gissa('katt')}),
 ('L', film('l'), 282.83, 2.1, 269.63, '#4FB3E6', {'gissa': gissa('lok')}),
]
SPANN = (sys.argv[1] if len(sys.argv) > 1 else 'a-j').lower()
DELAR = [d for d in DELAR if SPANN[0] <= d[0].lower() <= SPANN[-1]]
NAMN_UT = f'mix-abc-{SPANN}'; os.makedirs(f'../{NAMN_UT}', exist_ok=True)
PUSSEL = {'a-d': '../../pussel/pussel-abc-mix.mp4'}.get(SPANN, f'../../pussel/pussel-abc-{SPANN}.mp4')   # tre pussel på mixens bokstäver
PROV = os.environ.get('PROV')   # PROV=1: bara A, ankungen (gamla Shorten) och B, till prov-a-b.mp4
if PROV: DELAR = DELAR[:2]; DELAR[0][6]['gissa'] = '../../shorts/gissa/bokstaver/ankunge/ankunge-liggande.mp4'
SANG = ('../../../../avsnitt/074-a-till-o/film/avsnitt-074-bilen-mix.mp4', 0, 149.6)   # (film, in, ut): 074 bilen, hela sången + Malins hej då, utan eget kort/outro (avsnitt/074-a-till-o/film/satt-ihop-bilen-mix.sh, 9/12)
PREN = '../../prenumerera/prenumerera.mp4'
V = '-c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -color_range tv -r 30 -an'.split()
W = '-ar 48000 -ac 2 -c:a pcm_s16le -vn'.split()
SKALA = 'fps=30,scale=1920:1080:flags=lanczos:out_range=tv,setsar=1'
def ff(*a): sp.run(['ffmpeg', '-loglevel', 'error', '-y', *map(str, a)], check=True)
def langd(f): return float(sp.check_output(['ffprobe', '-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]))
def lufs(f, a, l): return float(re.findall(r'^ +I: +(\S+)', sp.run(['ffmpeg', '-nostats', '-ss', str(a), '-t', str(l), '-i', f, '-vn', '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr, re.M)[-1])
def rutor(s): return round(s * 30)
finns = lambda f: f and os.path.exists(f)

for l, f, L, *_ in DELAR: assert abs(langd(f) - L) < 0.25, f'{l}: {f} är {langd(f)} s, väntade {L}; mät om in/slut'
shutil.rmtree(T, ignore_errors=True); os.makedirs(T)

def klipp(namn, f, inn, ut, tal=None, fadein=True, fadeut=0):
    """Bild inn–ut i 30 fps, ljudet till −15 LUFS. tal: ljudet klipps där (tonas 0,15 s), resten tyst. fadeut: tona ut sista sekunderna."""
    n = rutor(ut - inn); sek = n / 30; tal = sek if tal is None else tal
    ff('-ss', inn, '-i', f, '-vf', SKALA + ',tpad=stop_mode=clone:stop_duration=1', '-frames:v', n, *V, f'{T}/{namn}.mp4')
    fk = f'[0:a]volume={-15 - lufs(f, inn, tal):.2f}dB,aresample=192000,alimiter=limit=0.74:level=false,aresample=48000'
    if tal < sek: fk += f',afade=t=out:st={tal - 0.15:.3f}:d=0.15'
    if fadein: fk += ',afade=t=in:d=0.1'
    if fadeut and tal >= sek: fk += f',afade=t=out:st={tal - fadeut:.3f}:d={fadeut}'
    ff('-ss', inn, '-t', f'{tal:.3f}', '-i', f, '-filter_complex', fk + f',apad,atrim=0:{sek:.6f}[o]', '-map', '[o]', *W, f'{T}/{namn}.wav')
    return sek

def klossbyte(namn, f, ut, i, sida):
    """Klossen i bokstav i:s färg in över f (från ut), sedan kameran ut till bokstav i:s första bild."""
    nl, nf, _, ninn, _, nfarg, no = DELAR[i]
    sp.run(['node', 'klossbyte/klossbyte.mjs', f, f'{ut:.3f}', nf, str(ninn), nfarg, str(sida), f'{T}/{namn}-r.mp4'], check=True, env={**os.environ, 'YTA': no.get('YTA', '917,552')})
    assert langd(f'{T}/{namn}-r.mp4') > BYTE - 0.01
    ff('-i', f'{T}/{namn}-r.mp4', '-vf', 'scale=out_range=tv', *V, f'{T}/{namn}.mp4')
    ff('-i', f'{LJ}/effekter/swoosh/swoosh-1.m4a', '-i', f'{LJ}/effekter/pop/pop-1.m4a', '-ss', ninn - BYTE, '-i', f'{LJ}/musik/abc-bad-lang.m4a', '-filter_complex',
       f'[0:a]volume=-9dB,adelay=50:all=1[w];[1:a]volume=-8dB,adelay=1900:all=1[p];[2:a]atrim=0:{BYTE},afade=t=in:d=0.8,volume=-9.4dB[m];[w][p][m]amix=inputs=3:normalize=0,apad,atrim=0:{BYTE}[o]', '-map', '[o]', *W, f'{T}/{namn}.wav')

def krit(fore, efter, farg):
    """Kritövergång (skillen kritovergang, typ A klotter) mellan två färdiga klipp: täcker slutet av före och början av efter."""
    mov = f'{KO}/bilder/a-{farg.lstrip("#").lower()}.mov'
    if not os.path.exists(mov): sp.run(['node', f'{KO}/render.mjs', f'a-{farg.lstrip("#").lower()}'], check=True)
    L = langd(f'{T}/{fore}.mp4'); S = L - KRIT
    # före: repeat, annars släpps sista bildrutan omålad när övergången tar slut (blinkade fram i mix-abc-e-h 4:03, 2026-12-09)
    for x, fk in ((fore, f'[1:v]trim=end_frame=27,setpts=PTS+{S:.3f}/TB[o]'), (efter, '[1:v]trim=start_frame=27,setpts=PTS-STARTPTS[o]')):
        n = rutor(langd(f'{T}/{x}.mp4'))
        ff('-i', f'{T}/{x}.mp4', '-i', mov, '-filter_complex', f'{fk};[0:v][o]overlay=eof_action=' + ('repeat' if x == fore else 'pass') + '[v]', '-map', '[v]', '-frames:v', n, *V, f'{T}/{x}-k.mp4'); os.replace(f'{T}/{x}-k.mp4', f'{T}/{x}.mp4')
    E = f'{LJ}/effekter'   # fyra kritdrag medan bilden färgläggs, ett swoosh när den öppnas (som skarv.sh)
    ff(*[a for k in (1, 2, 3, 4) for a in ('-i', f'{E}/skrrrrt-kort/skrrrrt-kort-{k}.m4a')], '-i', f'{E}/swoosh/swoosh-1.m4a', '-filter_complex',
       '[1]adelay=185:all=1[b];[2]adelay=370:all=1[c];[3]adelay=555:all=1[d];[4]adelay=980:all=1,volume=0.6[h];[0][b][c][d][h]amix=inputs=5:normalize=0,volume=-10dB,aformat=sample_rates=48000:channel_layouts=stereo', *W, f'{T}/s-{fore}.wav')
    lf, le = langd(f'{T}/{fore}.wav'), langd(f'{T}/{efter}.wav')
    ff('-i', f'{T}/{fore}.wav', '-i', f'{T}/s-{fore}.wav', '-filter_complex', f'[0:a]afade=t=out:st={lf - 0.5:.3f}:d=0.5[x];[1:a]adelay={int(S * 1000)}:all=1[s];[x][s]amix=inputs=2:duration=first:normalize=0[o]', '-map', '[o]', *W, f'{T}/{fore}-k.wav')
    ff('-i', f'{T}/{efter}.wav', '-ss', KRIT, '-i', f'{T}/s-{fore}.wav', '-filter_complex', '[1:a]apad[s];[0:a][s]amix=inputs=2:duration=first:normalize=0[o]', '-map', '[o]', *W, f'{T}/{efter}-k.wav')
    for x in (fore, efter): os.replace(f'{T}/{x}-k.wav', f'{T}/{x}.wav')

def del_(i):
    l, f, L, inn, slut, farg, o = DELAR[i]
    if i == 0: inn = 0   # mixens första bokstav börjar med filmens "Hej hej!" (Sanna 2026-12-10, Mix 2 började på "Titta!")
    ut = o['krit'] + KRIT if 'krit' in o else slut + HALL
    sek = klipp(f'{i}a', f, inn, ut, tal=min(slut, ut) - inn, fadein=i > 0)
    g, sist = o.get('gissa'), i + 1 == len(DELAR)
    if finns(g):   # Gissa teckningen: hela filmen utom sista 1,1 s tomt papper, som klossen kommer in över
        gu = langd(g) - 1.1; klipp(f'{i}g', g, 0, gu, fadeut=0.3); krit(f'{i}a', f'{i}g', farg)   # fadeut: bädden klipptes tvärt med ett klick vid klossbytet (QA mix-abc-e-h, 2026-12-10)
        if not sist: klossbyte(f'{i}b', g, gu, i + 1, 1 if i % 2 == 0 else -1)
    elif not sist: klossbyte(f'{i}b', f, inn + sek, i + 1, 1 if i % 2 == 0 else -1)
    return l

with ThreadPoolExecutor(3) as p: list(p.map(del_, range(len(DELAR))))
efter_j = []
if finns(PUSSEL): klipp('pussel', PUSSEL, 0, langd(PUSSEL)); efter_j.append('pussel')
if finns(SANG[0]) and SANG[2]: klipp('sang', SANG[0], SANG[1], SANG[2]); efter_j.append('sang')
sista = f'{len(DELAR) - 1}g' if os.path.exists(f'{T}/{len(DELAR) - 1}g.mp4') else f'{len(DELAR) - 1}a'
for a, b in zip([sista] + efter_j, efter_j): krit(a, b, DELAR[-1][5] if a == sista else '#E5302A')
ff('-i', PREN, '-vf', 'fps=30,scale=1920:1080:out_range=tv,setsar=1', *V, f'{T}/pren.mp4'); pl = langd(f'{T}/pren.mp4')
ff('-i', PREN, '-af', f'apad,atrim=0:{pl:.6f}', *W, f'{T}/pren.wav')
ordn = [f'{i}{x}' for i in range(len(DELAR)) for x in 'agb' if os.path.exists(f'{T}/{i}{x}.mp4')] + efter_j + ['pren']
t, kap, sk = 0, [], []
NAMN = {'g': 'Gissa teckningen', 'pussel': 'Pussel', 'sang': 'Alfabetssången A till Ö'}
for x in ordn:
    rubrik = f'Bokstaven {DELAR[int(x[:-1])][0]}' if x[-1] == 'a' and x[:-1].isdigit() else f'{NAMN["g"]} {DELAR[int(x[:-1])][0]}' if x[-1] == 'g' and x[:-1].isdigit() else NAMN.get(x)
    if rubrik: kap.append(f'{int(t) // 60}:{int(t) % 60:02d} {rubrik}')
    if x.endswith('b') or x.endswith('g') or x in efter_j: sk.append(f'{t:.2f} {x}')
    d, w = langd(f'{T}/{x}.mp4'), langd(f'{T}/{x}.wav'); assert abs(d - w) < 0.02, (x, d, w); t += d
open(f'../{NAMN_UT}/kapitel.txt', 'w').write('\n'.join(kap) + '\n'); open(f'../{NAMN_UT}/skarvar.txt', 'w').write('\n'.join(sk) + '\n')
for e in ('mp4', 'wav'): open(f'{T}/{e}.txt', 'w').write(''.join(f"file '{x}.{e}'\n" for x in ordn))
ff('-f', 'concat', '-safe', 0, '-i', f'{T}/mp4.txt', '-c', 'copy', f'{T}/hel.mp4'); ff('-f', 'concat', '-safe', 0, '-i', f'{T}/wav.txt', '-c', 'copy', f'{T}/hel.wav')
UT = 'prov-a-b.mp4' if PROV else f'../{NAMN_UT}/{NAMN_UT}.mp4'
if not PROV: os.makedirs(f'../{NAMN_UT}/aldre', exist_ok=True); os.path.exists(UT) and os.replace(UT, f'../{NAMN_UT}/aldre/{NAMN_UT}-forra.mp4')
ff('-i', f'{T}/hel.mp4', '-i', f'{T}/hel.wav', '-map', '0:v', '-map', '1:a', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', UT)
shutil.rmtree(T); print(langd(UT)); print(open(f'../{NAMN_UT}/kapitel.txt').read())
