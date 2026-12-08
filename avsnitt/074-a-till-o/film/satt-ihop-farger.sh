#!/bin/bash
# 074 A till Ö, färgversionen ("Färg, bara bokstaven", scener/farger): sångintrot (8,7 s, hela jingeln, titeln "A till Ö"), kritan-ritar (7,6 s: kritan
# ritar skivan och A, länk till farger/index.html), hela sången (farger, sångtid 0–138,4, till efter "Bra jobbat!"), prenumerera-kortet och outrot under sångens slutmusik (138,4–149,6).
# Avsnittstid = sångtid + 16,3. Sången oklippt. Kör efter: node scener/render.mjs intro  och  node verktyg/render-delat.mjs för kritan-ritar, farger, outro.
set -e
cd "$(dirname "$0")/.."
X=; JINGEL=intro/jingel.m4a; SANG=sang.m4a; IL=8.7
UT=${1:-film/avsnitt-074-farger-forhandsvisning.mp4}; BREDD=${2:-1280}; HOJD=$((BREDD*9/16))
PREN=../../produktion/youtube/prenumerera; SD=$(python3 -c "print(round(($IL+7.6)*1000))")   # sången börjar efter introt och kritan-ritar
DELAR=(intro/intro:8.7 scener/kritan-ritar/kritan-ritar:7.6 scener/farger/farger:138.4 $PREN/prenumerera:6.7 scener/outro/outro:4.5)

T=film/.tmp; rm -rf $T; mkdir -p $T; ST="aformat=sample_rates=48000:channel_layouts=stereo"
vin=(); vf=""; vl=""; ain=(); fx=""; al=""; n=0; t=0
for d in "${DELAR[@]}"; do f=${d%%:*}; l=${d##*:}; ms=$(python3 -c "print(round($t*1000))")
  vin+=(-i $f.mp4); vf="$vf[$n:v]scale=$BREDD:$HOJD:out_range=tv,fps=30,tpad=stop_mode=clone:stop_duration=1,trim=0:$l,setpts=PTS-STARTPTS,format=yuv420p,setsar=1[v$n];"; vl="$vl[v$n]"
  case $f in intro/*) db=6 e=",afade=t=out:st=$(python3 -c "print($IL-0.35)"):d=0.35";; *prenumerera*) db=0 e="";; *) db=3 e="";; esac
  ain+=(-i $f-effekter.wav); fx="$fx[$n:a]$ST,atrim=0:$l$e,volume=${db}dB,adelay=$ms|$ms[a$n];"; al="$al[a$n]"; n=$((n+1)); t=$(python3 -c "print(round($t+$l,3))"); done
ffmpeg -loglevel error -y "${vin[@]}" -filter_complex "${vf}${vl}concat=n=$n:v=1:a=0[v]" -map "[v]" -c:v libx264 -preset veryfast -crf 20 $T/bild.mp4
ffmpeg -loglevel error -y "${ain[@]}" -i $JINGEL -i $SANG -filter_complex "${fx}[$n:a]$ST,atrim=0:$IL,afade=t=out:st=$(python3 -c "print($IL-0.35)"):d=0.35[j];[$((n+1)):a]$ST,adelay=$SD|$SD[s];${al}[j][s]amix=inputs=$((n+2)):duration=longest:normalize=0,apad,atrim=0:$t[a]" -map "[a]" -c:a pcm_s24le $T/mix.wav
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false:attack=2:release=60[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
rm -rf $T; ffprobe -v error -show_entries format=duration -of csv=p=0 $UT
