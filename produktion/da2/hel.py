#!/usr/bin/env python3
"""En hel Dinolandfilm (avsnitt 2–6) med röst, ljud och prenumerera-kort, eller bara en ändrad bit. Snabb väg: LK_KODA=1, se format/dinoland.md.

  python3 produktion/da2/hel.py dinon-vill-bada --ut ny.mp4                        hela filmen, 1920 × 1080, 30 bilder/s
  python3 produktion/da2/hel.py dinon-vill-bada --ut bit.mp4 --fran 60 --till 75   bara biten, med sitt ljud, utan kort
  python3 produktion/da2/hel.py dinon-vill-bada --ut ny.mp4 --fran 60 --till 75 --i forra-bild.mp4
                                                                                   biten renderas och läggs in i den förra filmens bild; ljudet blandas om helt
  --intro   Dinolands nya intro (Flygturen) i stället för filmens gamla; bara hela filmer i 1080p, ljudet och längden är desamma
  --snabb (960 × 540)   --fraga dal (sidans val, som i render.mjs)   --en | --de | --pl

Bredvid ut.mp4 läggs ut-bild.mp4, filmens bild utan ljud, kort och nytt intro: spara den, det är den nästa fix läggs in i med --i.
Ställer sig själv i renderingskön. Skriver aldrig över en film som finns."""
import argparse, json, os, re, subprocess, sys, tempfile, time
from pathlib import Path

ROT = Path(os.path.abspath(__file__)).parents[2]
AVSNITT = {'dinon-sitter-fast': 2, 'dinon-gommer-sig': 3, 'dinorna-gungar': 4, 'dinon-vill-bada': 5, 'god-natt-dinon': 6}; INTRO = 8   # introt är borta vid 6,8 s: bara de första 8 s går genom intro/rendera.mjs
GOP = 2   # koda-i-sidan.js lägger en nyckelruta var 2:e sekund: bitar klipps in där
# filmens höjning och tak, kortets höjning och tak (dB, limit), avskrivna ur filmernas rendera-snabb.sh. 'matcha': kortet på samma nivå som filmens sista minut (den är tyst)
NIVA = {'dinon-sitter-fast': (9.1, 0.88, 10, 0.88),   # dess rendera-snabb.sh har inget kort: kortets nivå är dinon-vill-badas
        'dinon-gommer-sig': (9.1, 0.72, 10, 0.72), 'god-natt-dinon': (9.1, 0.79, 'matcha', 0.75),
        'dinorna-gungar': (7.6, 0.82, 8.5, 0.82), 'dinon-vill-bada': (7.2, 0.8, 10, 0.88)}

p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
p.add_argument('film', choices=NIVA); p.add_argument('--ut', type=Path, required=True); p.add_argument('--fran', type=float); p.add_argument('--till', type=float)
p.add_argument('--i', type=Path); p.add_argument('--snabb', action='store_true'); p.add_argument('--intro', action='store_true'); p.add_argument('--fraga', default='')
for s in ('en', 'de', 'pl'): p.add_argument('--' + s, dest='sprak', action='store_const', const=s, default='')
a = p.parse_args()
KORT = ROT / f'produktion/da2/outro/prenumerera-dinoland{"-" + a.sprak if a.sprak else ""}.mp4'
if not KORT.exists(): p.error(f'{KORT} saknas: bash produktion/da2/outro/rendera.sh {a.sprak or "sv"}')
UT = a.ut.resolve(); BILD = UT.with_name(UT.stem + '-bild.mp4')
if (a.fran is None) != (a.till is None) or (a.i and a.fran is None): p.error('--fran och --till hör ihop, och --i behöver dem')
if a.intro and (a.snabb or a.sprak or (a.fran is not None and not a.i)): p.error('--intro gäller hela svenska filmer i 1080p')
for f in (UT, BILD):
    if f.exists(): p.error(f'{f} finns redan')
if 'LK_HAR_PLATS' not in os.environ:   # hela jobbet är ett tungt jobb i kön
    os.execvp('bash', ['bash', str(ROT / 'verktyg/rendera-plats.sh'), 'env', 'LK_HAR_PLATS=1', sys.executable, os.path.abspath(__file__), *sys.argv[1:]])

SCEN = ROT / 'produktion/da2' / a.film; FPS = 30; START = time.time()
SIDA = ['--fraga', '&'.join(filter(None, ['rost', a.fraga]))] + ([f'--{a.sprak}'] if a.sprak else []) + (['--snabb'] if a.snabb else [])


def kor(*k, **kw): return subprocess.run([str(x) for x in k], check=True, text=True, **kw)
def ff(*k): kor('ffmpeg', '-y', '-loglevel', 'error', *k)
def sida(*k): return kor('node', ROT / 'produktion/three-rum/render.mjs', SCEN, *SIDA, *k, cwd=ROT, env={**os.environ, 'LK_KODA': '1', 'LK_FPS': str(FPS)}, stdout=subprocess.PIPE).stdout
def rutor(f): return int(kor('ffprobe', '-v', 'error', '-count_packets', '-select_streams', 'v', '-show_entries', 'stream=nb_read_packets', '-of', 'csv=p=0', f, stdout=subprocess.PIPE).stdout.strip().strip(','))
def lufs(*k): return float(re.findall(r'I:\s+(-?[\d.]+) LUFS', subprocess.run(['ffmpeg', '-hide_banner', *map(str, k), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr)[-1])


with tempfile.TemporaryDirectory() as T:
    T = Path(T); L = json.loads(sida('--langd').strip().splitlines()[-1])['langd']; N = round(L * FPS)
    fran, till = (0, L) if a.fran is None else (a.fran, min(a.till, L))
    if a.i:   # utåt till närmaste nyckelruta
        if rutor(a.i) != N: sys.exit(f'{a.i} har {rutor(a.i)} rutor men filmen är {N}: längden har ändrats, rendera hela')
        fran, till = fran // GOP * GOP, min(L, -(-till // GOP) * GOP)
    ny = T / 'ny.mp4'; sida('--fran', fran, '--till', till, '--ut', ny)
    n0, n1 = round(fran * FPS), round(till * FPS)
    if a.i:
        snitt = [n for n in (n0, n1) if 0 < n < N]
        ff('-i', a.i, '-map', '0:v', '-c', 'copy', '-f', 'segment', '-segment_frames', ','.join(map(str, snitt)), '-reset_timestamps', 1, T / 'g%d.mp4') if snitt else None
        ff('-i', ny, '-map', '0:v', '-c', 'copy', T / 'bit.mp4')
        delar = ([T / 'g0.mp4'] if n0 else []) + [T / 'bit.mp4'] + ([T / f'g{len(snitt)}.mp4'] if n1 < N else [])
        (T / 'l.txt').write_text(''.join(f"file '{d}'\n" for d in delar)); ff('-f', 'concat', '-safe', 0, '-i', T / 'l.txt', '-c', 'copy', '-movflags', '+faststart', T / 'bild.mp4')
        fran, till, n0, n1 = 0, L, 0, N
    else: ff('-i', ny, '-map', '0:v', '-c', 'copy', '-movflags', '+faststart', T / 'bild.mp4')
    if rutor(T / 'bild.mp4') != n1 - n0: sys.exit(f"bilden har {rutor(T / 'bild.mp4')} rutor, väntade {n1 - n0}")

    db, tak, kdb, ktak = NIVA[a.film]; wav = sida('--bara-ljud').strip().splitlines()[-1]; form = 'aformat=sample_rates=48000:channel_layouts=stereo'
    ff('-ss', fran, '-i', wav, '-af', f'{form},volume={db}dB,alimiter=limit={tak}:attack=5:release=80:level=false,apad,atrim=0:{till - fran}', T / 'film.wav')
    if fran or till < L:   # bara en bit: inget kort
        ff('-i', T / 'bild.mp4', '-i', T / 'film.wav', '-c:v', 'copy', '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', T / 'ut.mp4')
    else:
        if kdb == 'matcha': kdb = round(lufs('-ss', L - 60, '-i', T / 'film.wav') - lufs('-i', KORT), 1)
        W, H, bv = (960, 540, '6M') if a.snabb else (1920, 1080, '16M')
        inled, forst = f'[0:v]setsar=1,format=yuv420p[a];', []
        if a.intro:
            ff('-t', INTRO, '-i', T / 'bild.mp4', '-t', INTRO, '-i', T / 'film.wav', '-c:v', 'copy', '-c:a', 'aac', T / 'i0.mp4');   # rendera.mjs vill ha ett ljudspår; det används inte
            kor('node', ROT / 'produktion/da2/intro/rendera.mjs', T / 'i0.mp4', '--har-intro', '--avsnitt', f'Avsnitt {AVSNITT[a.film]}', '-o', T / 'i1.mp4')
            inled = f'[3:v]trim=end_frame={INTRO * FPS},setsar=1,format=yuv420p[i];[0:v]trim=start_frame={INTRO * FPS},setpts=PTS-STARTPTS,setsar=1,format=yuv420p[r];[i][r]concat=n=2:v=1:a=0[a];'; forst = ['-i', T / 'i1.mp4']
        ff('-i', T / 'bild.mp4', '-i', T / 'film.wav', '-i', KORT, *forst, '-filter_complex',
           inled + f'[2:v]scale={W}:{H}:out_range=tv,fps={FPS},setsar=1,format=yuv420p[b];[2:a]{form},volume={kdb}dB,alimiter=limit={ktak}:level=false[k];[a][1:a][b][k]concat=n=2:v=1:a=1[v][l]',
           '-map', '[v]', '-map', '[l]', '-c:v', 'h264_videotoolbox', '-b:v', bv, '-c:a', 'aac', '-b:a', '192k', '-movflags', '+faststart', T / 'ut.mp4')
        if abs(rutor(T / 'ut.mp4') - N - rutor(KORT)) > 1: sys.exit('filmen med kort har fel antal rutor')
    kor('mv', '-n', T / 'bild.mp4', BILD); kor('mv', '-n', T / 'ut.mp4', UT)
print(f'klar: {UT} ({till - fran:.1f} s{"" if fran or till < L else " + kortet"}) på {time.time() - START:.0f} s utan kö, bilden för nästa fix: {BILD}')
