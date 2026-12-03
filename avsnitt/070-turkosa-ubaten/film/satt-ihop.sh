#!/bin/bash
# 070 Turkosa sången: introt (8,7 s, hela jingeln), ritintrot (8,6 s; sången börjar 4,5 s in), sju sångscener + discot och prenumerera-kortet, som 008:s satt-ihop.sh.
# Avsnittstid = sångtid + 13,2. Sången v5 (../sang.m4a, "Turkåas i havet", 3:21,2, 2026-12-03; v4 i sang-v4/, v3 i sang-v3/, v2 i sang-v2/) oklippt.
# v5: scenerna spelas i v5-tid genom V54 i scener/varp.js (v5 → v4 ord för ord). Svepet ut ur discot: klippet v5 156,81, "Tre" 158,26, UT_IN 0,15 öppnar 158,16.
# Scenerna är byggda för v2 och spelas i v4-tid genom scener/varp.js. v4 har en refräng till: scener/refrang3/ (kopia av refrang2) mellan bubblor2 och discot. Kritövergångar (skillen kritovergang), alla turkosa (Sanna 2026-12-02):
# sångintrot → ritintrot (a klotter), refrang3 → discot (a klotter från höger, före "Nu ska vi dansa!" 103,4 i v4) och discot → sista refrängen (b snurra; UT_IN s in i sista refrängen så att svepet är öppet före "Tre" 120,9):
# skarv.sh kortar inga klipp, så alla scengränser ligger kvar på sångens tider. Effekterna +3 dB, introts +6 dB, −14 LUFS / −1,5 dBTP.
# Kör efter: node scener/render.mjs intro   och   node verktyg/render-delat.mjs avsnitt/070-turkosa-ubaten/scener/<scen> [--snabb] för varje scen.
set -e
ffmpeg() { command ffmpeg -nostdin "$@"; }   # läs aldrig terminalen (mixen hängde i bakgrunden, 2026-12-03)
cd "$(dirname "$0")/.."
UT=${1:-film/turkosa-sangen-forhandsvisning.mp4}
FORE=(ritintro stranden refrang1 bubblor1 refrang2 bubblor2)   # klipp rakt efter varandra
SVEP=(refrang3 discot sista-refrangen)                     # fogas med kritsvep
UT_IN=${UT_IN:-0.15}                                       # klippet ut ur discot ligger så här långt in i sista refrängen (v4: 0,15, se nedan)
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
# refrang3 → discot → sista refrängen med två kritsvep (bilden och svepets ljud; scenernas effekter läggs i mixen nedan)
bash $SKARV scener/refrang3/refrang3.mp4 scener/discot/discot.mp4 a-33cbbc-h $T/svep1.mp4
# Svepet ut ur discot får inte täcka "Tre" (v4 120,9; märket "3" ritas från 120,75), så klippet läggs UT_IN = 0,15 s in i sista refrängen
# (Sanna 2026-12-03): svepet täcker 118,7–120,8. Det täcker då en del av sista "Hoppa upp!" (118,9–119,3); hela svepet (2,1 s) ryms inte
# mellan hoppet och "Tre" (1,6 s). Förut 0,9 (v3: "Hoppa upp!" fick inte täckas). Klippet läggs UT_IN s in i sista refrängen:
# skarv.sh täcker de sista 0,9 s av klippet före och öppnar 1,2 s efter klippet.
S=scener/sista-refrangen/sista-refrangen.mp4
ffmpeg -loglevel error -y -i $S -t $UT_IN -an -vf scale=1920:1080 -r 30 -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p $T/sista-a.mp4
ffmpeg -loglevel error -y -ss $UT_IN -i $S -an -vf scale=1920:1080 -r 30 -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p $T/sista-b.mp4
ffmpeg -loglevel error -y -i $T/svep1.mp4 -i $T/sista-a.mp4 -f lavfi -t $UT_IN -i anullsrc=r=48000:cl=stereo -filter_complex \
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
  [ $s = refrang3 ] && { d=$(python3 -c "print(round($start*1000))"); in+=(-i $T/svep.mp4); fx="$fx[$n:a]$ST,adelay=$d|$d[e$n];"; fl="$fl[e$n]"; n=$((n+1)); }   # svepens kritljud
  d=$(python3 -c "print(round($start*1000))"); in+=(-i $w); fx="$fx[$n:a]$ST,${trim}volume=3dB,adelay=$d|$d[e$n];"; fl="$fl[e$n]"; n=$((n+1))
  start=$(python3 -c "print($start + $(langd $v))")
done
ffmpeg -loglevel error -y "${in[@]}" -filter_complex "${fx}${fl}amix=inputs=$n:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" -map "[a]" -t $TOT -c:a pcm_s24le $T/mix.wav
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false:attack=2:release=60[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
