#!/bin/bash
# 070 Turkosa sången: introt (8,7 s, hela jingeln), ritintrot (8,6 s; sången börjar 4,5 s in), sju sångscener + discot och prenumerera-kortet, som 008:s satt-ihop.sh.
# Avsnittstid = sångtid + 13,2. Sången (../sang.m4a, 3:01,2) oklippt. Kritövergångar (skillen kritovergang): sångintrot → ritintrot (a klotter, turkost), in i discot på 96,2 (a klotter från höger), alla turkosa (Sanna 2026-12-02: "turkosa crayon transitions") och ut (b snurra, havsblått, ubåten i mitten; klippet 126,2 så att "Blås en bubbla!" syns):
# skarv.sh kortar inga klipp, så alla scengränser ligger kvar på sångens tider. Effekterna +3 dB, introts +6 dB, −14 LUFS / −1,5 dBTP.
# Kör efter: node scener/render.mjs intro   och   node verktyg/render-delat.mjs avsnitt/070-turkosa-ubaten/scener/<scen> [--snabb] för varje scen.
set -e
cd "$(dirname "$0")/.."
UT=${1:-film/turkosa-sangen-forhandsvisning.mp4}
FORE=(ritintro stranden refrang1 vers2 refrang2)          # klipp rakt efter varandra
SVEP=(missodet discot sista-refrangen)                     # fogas med kritsvep
EFTER=(hejda)
PREN=../../produktion/youtube/prenumerera
SKARV=../../verktyg/kritovergang/skarv.sh
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp; rm -rf $T; mkdir -p $T
KORT_IN=0.75
ffmpeg -loglevel error -y -ss $KORT_IN -i $PREN/prenumerera.mp4 -an -c:v libx264 -preset veryfast -crf 18 $T/kort.mp4
# Sångintrot → ritintrot med kritovergang (a klotter, turkost). Introts eget kritsvep (från ca 8,0 s) syns inte: bilden fryses
# från 7,9 s, så jingeln får hela sina 8,7 s (korta-inte-sangintrot) och bara kritövergången syns ("inget dubbelt"). Ljudlösa kopior,
# så att skarvens ljud bara är kritdragen; jingeln, effekterna och Malin läggs i mixen nedan.
FRYS=7.9
ffmpeg -loglevel error -y -i intro/intro.mp4 -an -vf "trim=0:$FRYS,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=$(python3 -c "print(round($(langd intro/intro.mp4) - $FRYS, 3))"),fps=30,format=yuv420p" -c:v libx264 -preset veryfast -crf 18 $T/intro-fryst.mp4
ffmpeg -loglevel error -y -i scener/ritintro/ritintro.mp4 -an -c:v copy $T/rit-tyst.mp4
bash $SKARV $T/intro-fryst.mp4 $T/rit-tyst.mp4 a-33cbbc $T/intro-rit.mp4
# missödet → discot → sista refrängen med två kritsvep (bilden och svepets ljud; scenernas effekter läggs i mixen nedan)
bash $SKARV scener/missodet/missodet.mp4 scener/discot/discot.mp4 a-33cbbc-h $T/svep1.mp4
# Svepet ut ur discot får inte täcka "Blås en bubbla!" (124,59–125,3), så klippet läggs 0,7 s in i sista refrängen (126,2):
# skarv.sh täcker de sista 0,9 s av klippet före, alltså 125,3–126,2, och öppnar 126,2–127,4.
S=scener/sista-refrangen/sista-refrangen.mp4
ffmpeg -loglevel error -y -i $S -t 0.7 -an -vf scale=1920:1080 -r 30 -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p $T/sista-a.mp4
ffmpeg -loglevel error -y -ss 0.7 -i $S -an -vf scale=1920:1080 -r 30 -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p $T/sista-b.mp4
ffmpeg -loglevel error -y -i $T/svep1.mp4 -i $T/sista-a.mp4 -f lavfi -t 0.7 -i anullsrc=r=48000:cl=stereo -filter_complex \
  "[0:v]fps=30,format=yuv420p,setsar=1[v0];[1:v]fps=30,format=yuv420p,setsar=1[v1];[0:a]aformat=sample_rates=48000:channel_layouts=stereo[a0];[v0][a0][v1][2:a]concat=n=2:v=1:a=1[v][a]" \
  -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 18 -c:a pcm_s16le $T/fore2.mov
bash $SKARV $T/fore2.mov $T/sista-b.mp4 b-33cbbc $T/svep.mp4   # turkos, som alla kritövergångar i 070 (Sanna 2026-12-02)
DELAR=($T/intro-rit.mp4); for s in "${FORE[@]:1}"; do DELAR+=(scener/$s/$s.mp4); done; DELAR+=($T/svep.mp4)
for s in "${EFTER[@]}"; do DELAR+=(scener/$s/$s.mp4); done; DELAR+=($T/kort.mp4)
vin=(); vf=""; vl=""; m=0
for f in "${DELAR[@]}"; do vin+=(-i "$f"); vf="$vf[$m:v]scale=1920:1080:out_range=tv,fps=30,format=yuv420p,setsar=1[v$m];"; vl="$vl[v$m]"; m=$((m+1)); done
ffmpeg -loglevel error -y "${vin[@]}" -filter_complex "${vf}${vl}concat=n=$m:v=1:a=0[v]" -map "[v]" -c:v libx264 -preset veryfast -crf 20 $T/bild.mp4
TOT=$(langd $T/bild.mp4)
ST="aformat=sample_rates=48000:channel_layouts=stereo"
SD=$(python3 -c "print(round(($(langd intro/intro.mp4) + 4.5) * 1000))")
in=(-i intro/jingel.m4a -i intro/intro-effekter.wav -i sang.m4a -i $T/intro-rit.mp4)
fx="[0:a]$ST,atrim=0:8.7,afade=t=out:st=8.35:d=0.35[j];[1:a]$ST,atrim=0:$FRYS,afade=t=out:st=$(python3 -c "print($FRYS - 0.3)"):d=0.3,volume=6dB[ie];[2:a]$ST,adelay=$SD|$SD[s];[3:a]$ST[k0];"
fl="[j][ie][s][k0]"; n=4; start=$(langd intro/intro.mp4)
for s in "${FORE[@]}" "${SVEP[@]}" "${EFTER[@]}" pren; do
  [ $s = pren ] && w=$PREN/prenumerera-effekter.wav v=$T/kort.mp4 || w=scener/$s/$s-effekter.wav v=scener/$s/$s.mp4
  [ $s = pren ] && trim="atrim=start=$KORT_IN,asetpts=PTS-STARTPTS," || trim=""
  [ $s = missodet ] && { d=$(python3 -c "print(round($start*1000))"); in+=(-i $T/svep.mp4); fx="$fx[$n:a]$ST,adelay=$d|$d[e$n];"; fl="$fl[e$n]"; n=$((n+1)); }   # svepens kritljud
  d=$(python3 -c "print(round($start*1000))"); in+=(-i $w); fx="$fx[$n:a]$ST,${trim}volume=3dB,adelay=$d|$d[e$n];"; fl="$fl[e$n]"; n=$((n+1))
  start=$(python3 -c "print($start + $(langd $v))")
done
ffmpeg -loglevel error -y "${in[@]}" -filter_complex "${fx}${fl}amix=inputs=$n:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" -map "[a]" -c:a pcm_s24le $T/mix.wav
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false:attack=2:release=60[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
