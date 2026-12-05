#!/bin/bash
# Grovklipp av avsnitt 006 (efter 005:s satt-ihop.sh): en animatic av storyboardens bilder, var och en så länge som SHOTS i
# storyboard/bygg.py säger, ovanpå dem de kodscener som är renderade, på sina platser, och under allt den klippta sången
# (sang-klippt.m4a, se klipp-sang.sh) från introts slut (11 s). Introt är 005:s med nytt nummer och ny titel (intro/, med
# jingeln, kapat till 11 s). Slutet (17) är scener/slutet/, kritirisen runt Disa som i 005; inget fast outro efter, som 005.
# Kodscenernas ljudeffekter (<scen>-effekter.wav från render.mjs) läggs in på scenens plats, ovanpå sången.
# Kör från var som helst (film/satt-ihop.sh [--snabb]) efter `python -I storyboard/bygg.py` och `node scener/render.mjs <scen>`.
# Engelska versionen: `film/satt-ihop.sh en [--snabb]` efter `node scener/render.mjs scener/<scen> --en` för varje scen (och
# `node scener/render.mjs intro --en`) → film/avsnitt-006-en.mp4, med en/sang.m4a (oklippt, bara slutet tonas ut som i den svenska)
# och scenernas -en-filer. Storyboardens tider görs om till den engelska tagningen med samma karta som kit.js (paren i en/rader.txt);
# bilder i ett hopp i kartan (15e, klappet, som den engelska tagningen saknar) faller bort. Utan `en` är allt som förut.
# Sedan 2026-12-05 är den engelska tagningen funkversionen (en/sang.m4a, en/rader.txt). Den gamla reggaen (publicerad 4 dec):
# `film/satt-ihop.sh en-reggae [--snabb]` efter `render.mjs … --en=reggae` → film/avsnitt-006-en-reggae.mp4, med
# en/sang-reggae.m4a, en/rader-reggae.txt och scenernas -en-reggae-filer (introt är det engelska).
set -e
cd "$(dirname "$0")/.."
X=; SANG=sang-klippt.m4a; UT=film/avsnitt-006-grovklipp.mp4
RADER=en/rader.txt; ENSANG=en/sang.m4a; IX=-en
[ "$1" = en ] && { X=-en; UT=film/avsnitt-006-en.mp4; shift; }
[ "$1" = en-reggae ] && { X=-en-reggae; UT=film/avsnitt-006-en-reggae.mp4; RADER=en/rader-reggae.txt; ENSANG=en/sang-reggae.m4a; shift; }
T=film/.tmp$X; rm -rf $T; mkdir -p $T
V="-c:v libx264 -pix_fmt yuv420p -r 30"; S=1920:1080
# --snabb: förhandsvisning i 960 × 540 med snabb kodning (scenerna gärna renderade med render.mjs --snabb)
[ "$1" = --snabb ] && { V="-c:v libx264 -preset veryfast -crf 24 -pix_fmt yuv420p -r 30"; S=960:540; }
# kodscener: filen och den storyboardbild scenen börjar på
# Engelska introt (tiny crayon tv): intro/intro-en.mp4 med den engelska jingeln ../../format/jingel-en.m4a (de första 9,9 s, som
# den svenska jingel.m4a) → intro/intro-med-jingel-en.mp4, som i 005 och 007. Utan jingelfil: lågt fågelkvitter som platshållare.
if [ -n "$X" ]; then
  J=../../format/jingel-en.m4a; F=aformat=sample_rates=48000:channel_layouts=stereo,atrim=0:9
  if [ -f $J ]; then JF="[1:a]$F,afade=t=out:st=8.6:d=0.4,apad[a]"
  else J=../../assets/ljud/effekter/fagelkvitter/fagelkvitter-3.m4a; JF="[1:a]$F,afade=t=in:d=0.4,afade=t=out:st=8.4:d=0.6,volume=0.35,apad[a]"; fi
  ffmpeg -loglevel error -y -i intro/intro-en.mp4 -i $J -filter_complex "$JF" -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -shortest intro/intro-med-jingel-en.mp4
fi
SCENER=("intro/intro-med-jingel.mp4 01" "scener/kritan-ritar/kritan-ritar.mp4 02" "scener/sjon-1/sjon-1.mp4 03" "scener/sjon-2/sjon-2.mp4 06" "scener/bryggan/bryggan.mp4 10" "scener/discot/discot.mp4 15a" "scener/slutet/slutet.mp4 17")

# bildlistan ur SHOTS: ("02", "0:11.0–0:16.5", ...) → file + duration
python3 -I - storyboard/bygg.py "$X" $T $RADER > $T/bilder.txt <<'PY'
import re, sys
s0 = lambda t: (lambda m, x: int(m) * 60 + float(x))(*t.split(":"))
src = open(sys.argv[1]).read()
shots = re.findall(r'\("(\w+)", "(\d+:\d+(?:\.\d+)?)–(\d+:\d+(?:\.\d+)?)"', src)
# refrängerna (*refräng("05")) står som tidslistor i REFRÄNG_TID och bokstäver i REFRÄNG_ID
ids = re.findall(r'"(\w+)"', re.search(r'REFRÄNG_ID = \[(.*?)\]', src)[1])
for n, lista in re.findall(r'"(\d+)": \[([^\]]*)\]', re.search(r'REFRÄNG_TID = \{(.*?)\}', src, re.S)[1]):
    t = re.findall(r'"([\d:.]+)"', lista)
    shots += [(n + k, t[i], t[i + 1]) for i, k in enumerate(ids)]
shots = sorted((n, s0(a), s0(b)) for n, a, b in shots)
shots.sort(key=lambda r: r[1])
# Bitarna (svensk avsnittstid → engelsk avsnittstid) i engelsk ordning, som kit.js: paren i rader-filen ("M:SS.s … [sv M:SS.s]"),
# sångtid + 11 s; introt (de första 11 s) är oförändrat. Två par med samma engelska tid: hopp (bilderna emellan faller bort,
# engelska 15e) eller repris (svensk tid bakåt: samma bilder en gång till, funkens andra danspaus). Svenska: en bit, lutning 1.
INF = 1e9
if sys.argv[2]:
    K = [(s0(sv) + 11, s0(en) + 11) for en, sv in re.findall(r"^(\d+:\d+(?:\.\d+)?)≈?\s.*\[sv (\d+:\d+(?:\.\d+)?)\]\s*$", open(sys.argv[4]).read(), re.M)]
    bitar = [(-INF, 11, -INF, 11), (11, K[0][0], 11, K[0][1])]
    bitar += [(p[0], q[0], p[1], q[1]) for p, q in zip(K, K[1:]) if q[1] > p[1]]
    bitar += [(K[-1][0], INF, K[-1][1], INF)]
else: bitar = [(-INF, INF, -INF, INF)]
SKIFT = 11 - 9   # introt kortat 11 → 9 s (2026-11-09): storyboardens tider från 0:11 flyttas 2 s tidigare
ut = lambda x: x - SKIFT if x >= 11 - 1e-9 else x
def till_en(x, b):
    sa, sb, ea, eb = b
    if sa == -INF or sb == INF: return x - (sb if sa == -INF else sa) + (eb if sa == -INF else ea)
    return ea + (x - sa) * (eb - ea) / (sb - sa)
lista, start = [], {}
for b in bitar:
    for n, a, e in shots:
        a2, e2 = max(a, b[0]), min(e, b[1])
        if e2 - a2 > 0.001:
            ra, re_ = ut(till_en(a2, b)), ut(till_en(e2, b))
            if re_ - ra > 0.001: lista.append((n, ra, re_))
        if b[0] <= a < b[1]: start.setdefault(n, ut(till_en(a, b)))   # scenerna läggs där deras första bild börjar första gången
for n, a, e in shots: start.setdefault(n, lista[-1][2])
open(sys.argv[3] + "/start.txt", "w").write("".join(f"{n} {t:.3f}\n" for n, t in start.items()))
for n, a, e in lista:
    print(f"file '../../storyboard/frames/{n}.jpg'\nduration {e - a:.3f}")
print(f"file '../../storyboard/frames/{lista[-1][0]}.jpg'\n# slut {lista[-1][2] - lista[0][1]:.3f}")   # concat behöver sista bilden två gånger; -t kapar
PY
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bilder.txt -vf "scale=$S,fps=30" -t $(sed -n 's/^# slut //p' $T/bilder.txt) $V $T/animatic.mp4

# kodscenerna läggs över animaticen där deras första bild börjar
in=(); fk=""; prev="[0:v]"; n=0; fx=(); fxs=()
for rad in "${SCENER[@]}"; do
  set -- $rad; f=$1; [ $2 = 01 ] || f=${f%.mp4}$X.mp4; [ $2 = 01 ] && f=intro/intro-med-jingel${X:+$IX}.mp4; [ -f $f ] || continue
  start=$(awk -v id=$2 '$1 == id {print $2}' $T/start.txt)
  n=$((n+1)); in+=(-itsoffset $start -i $f)
  w=${f%.mp4}-effekter.wav; [ -f $w ] && fx+=(-i $w) && fxs+=($start)
  # mjuka scenbyten (polishen 2026-11-06): den ritade båten blir Disas båt (02 → 03) och sjon-1 → sjon-2 (03 → 06) tonas
  # över på 0,35 s i stället för att hoppa; scenen före står kvar på sin sista bild under toningen
  ex=""; case $2 in 02) ex=",tpad=stop_mode=clone:stop_duration=0.4";; 03) ex=",tpad=stop_mode=clone:stop_duration=0.4,format=yuva420p,fade=t=in:st=$start:d=0.35:alpha=1";;
    06) ex=",format=yuva420p,fade=t=in:st=$start:d=0.35:alpha=1";; esac
  fk="$fk[$n:v]scale=$S,trim=0:$([ $2 = 01 ] && echo 9 || echo 9999)$ex[s$n];${prev}[s$n]overlay=eof_action=pass[m$n];"; prev="[m$n]"
done
TOT=$(sed -n 's/^# slut //p' $T/bilder.txt)
if [ -n "$X" ]; then   # den engelska tagningen oklippt, bara slutet tonas ut de sista 2 s där bilden slutar (som sang-klippt.m4a)
  L=$(awk "BEGIN{print $TOT - 9}"); SANG=$T/sang-en.m4a
  ffmpeg -loglevel error -y -i $ENSANG -af "atrim=0:$L,afade=t=out:st=$(awk "BEGIN{print $L - 2}"):d=2" -c:a aac -b:a 192k $SANG
else [ -f sang-klippt.m4a ] || film/klipp-sang.sh; fi
k=$((n + 1)); [ $n -gt 0 ] || prev=0:v
fa=""; fl=""; for i in "${!fxs[@]}"; do d=$(python3 -c "print(round(${fxs[$i]}*1000))"); fa="$fa[$((k + 1 + i)):a]adelay=$d|$d[e$i];"; fl="$fl[e$i]"; done
ffmpeg -loglevel error -y -i $T/animatic.mp4 "${in[@]}" -i $SANG "${fx[@]}" \
  -filter_complex "${fk}${fa}[$k:a]adelay=9000|9000[s];[1:a]atrim=0:9[j];[j][s]${fl}amix=inputs=$((2 + ${#fxs[@]})):duration=longest:normalize=0,apad,atrim=0:$TOT[a]" -map "$prev" -map "[a]" $V -c:a aac -b:a 192k $UT
rm -rf $T
ffprobe -v error -show_entries format=duration -of csv=p=0 $UT
