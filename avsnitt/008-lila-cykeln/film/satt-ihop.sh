#!/bin/bash
# 008 Lila sången: introt (8,7 s, hela jingeln), kritan-ritar (9,7 s), sången (scenens 0 = sångtid 6,5: förspelet, första sekunderna lyfta 4 dB, ligger under ritandet) och prenumerera-kortet, som 006 v2:s satt-ihop.sh.
# Avsnittstid = sångtid + 12,0 (introt + kritan-ritar − 6,5, räknas ut ur filmerna); sången (../sang.m4a) oklippt. Effekterna +3 dB, introts +6 dB, −14 LUFS / −1,5 dBTP.
# Kör efter: node scener/render.mjs intro   och   node verktyg/render-delat.mjs <scen> [--snabb] för kritan-ritar och sangen.
set -e
cd "$(dirname "$0")/.."
UT=${1:-film/lila-sangen-forhandsvisning.mp4}
SCENER=(kritan-ritar sangen)
PREN=../../produktion/youtube/prenumerera
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp; rm -rf $T; mkdir -p $T
KORT_IN=0.75
ffmpeg -loglevel error -y -ss $KORT_IN -i $PREN/prenumerera.mp4 -an -c:v libx264 -preset veryfast -crf 18 $T/kort.mp4
# Varje del räknas om för sig till begränsat färgomfång: introt är yuvj420p (fullt), molnets scener yuv420p (begränsat). Concat-demuxern
# läste alla som introt och gjorde molnets scener grå (slutrenderingen 2026-11-28).
DELAR=(intro/intro.mp4); for s in "${SCENER[@]}"; do DELAR+=(scener/$s/$s.mp4); done; DELAR+=($T/kort.mp4)
vin=(); vf=""; vl=""; m=0
for f in "${DELAR[@]}"; do vin+=(-i "$f"); vf="$vf[$m:v]scale=1920:1080:out_range=tv,fps=30,format=yuv420p,setsar=1[v$m];"; vl="$vl[v$m]"; m=$((m+1)); done
ffmpeg -loglevel error -y "${vin[@]}" -filter_complex "${vf}${vl}concat=n=$m:v=1:a=0[v]" -map "[v]" -c:v libx264 -preset veryfast -crf 20 $T/bild.mp4
TOT=$(langd $T/bild.mp4)
ST="aformat=sample_rates=48000:channel_layouts=stereo"
SD=$(python3 -c "print(round(($(langd intro/intro.mp4) + $(langd scener/kritan-ritar/kritan-ritar.mp4) - 6.5) * 1000))")
in=(-i intro/jingel.m4a -i intro/intro-effekter.wav -i sang.m4a)
fx="[0:a]$ST,atrim=0:8.7,afade=t=out:st=8.35:d=0.35[j];[1:a]$ST,atrim=0:8.7,afade=t=out:st=8.35:d=0.35,volume=6dB[ie];[2:a]$ST,volume='if(lt(t,1),1.6,if(lt(t,4),1.6-0.6*(t-1)/3,1))':eval=frame,adelay=$SD|$SD[s];"
fl="[j][ie][s]"; n=3; start=$(langd intro/intro.mp4)
for s in "${SCENER[@]}" pren; do
  [ $s = pren ] && w=$PREN/prenumerera-effekter.wav v=$PREN/prenumerera.mp4 || w=scener/$s/$s-effekter.wav v=scener/$s/$s.mp4
  [ $s = pren ] && trim="atrim=start=$KORT_IN,asetpts=PTS-STARTPTS," || trim=""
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
