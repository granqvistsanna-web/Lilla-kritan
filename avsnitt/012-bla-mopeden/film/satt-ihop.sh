#!/bin/bash
# 012 Blå sången: sångintrot (8,7 s, hela jingeln), kritan-ritar (10,6 s), sången och prenumerera-kortet + outrot under sångens instrumentala slut.
# Avsnittstid = sångtid + 19,3. Sången (../sang.m4a) oklippt. Effekterna +3 dB (kortet 0 dB, sången ligger under), introts +6 dB, −14 LUFS / −1,5 dBTP.
# Kör efter: node scener/render.mjs intro   och   node scener/render.mjs scener/<scen> [--snabb] för kritan-ritar, ralsen, discot, slutet och outro.
set -e
cd "$(dirname "$0")/.."
UT=${1:-film/avsnitt-012-forhandsvisning.mp4}; BREDD=${2:-1280}; HOJD=$((BREDD*9/16))
PREN=../../produktion/youtube/prenumerera
DELAR=(intro/intro:8.7 scener/kritan-ritar/kritan-ritar:10.6 scener/ralsen/ralsen:88.9 scener/discot/discot:28.5 scener/slutet/slutet:35.8 $PREN/prenumerera:6.7 scener/outro/outro:6.9)
T=film/.tmp; rm -rf $T; mkdir -p $T; ST="aformat=sample_rates=48000:channel_layouts=stereo"
vin=(); vf=""; vl=""; ain=(); fx=""; al=""; n=0; t=0
for d in "${DELAR[@]}"; do f=${d%%:*}; l=${d##*:}; ms=$(python3 -c "print(round($t*1000))")
  vin+=(-i $f.mp4); vf="$vf[$n:v]scale=$BREDD:$HOJD:out_range=tv,fps=30,tpad=stop_mode=clone:stop_duration=1,trim=0:$l,setpts=PTS-STARTPTS,format=yuv420p,setsar=1[v$n];"; vl="$vl[v$n]"
  case $f in intro/*) db=6 e=",afade=t=out:st=8.35:d=0.35";; *prenumerera) db=0 e="";; *) db=3 e="";; esac
  ain+=(-i $f-effekter.wav); fx="$fx[$n:a]$ST,atrim=0:$l$e,volume=${db}dB,adelay=$ms|$ms[a$n];"; al="$al[a$n]"; n=$((n+1)); t=$(python3 -c "print(round($t+$l,3))"); done
ffmpeg -loglevel error -y "${vin[@]}" -filter_complex "${vf}${vl}concat=n=$n:v=1:a=0[v]" -map "[v]" -c:v libx264 -preset veryfast -crf 20 $T/bild.mp4
ffmpeg -loglevel error -y "${ain[@]}" -i intro/jingel.m4a -i sang.m4a -filter_complex "${fx}[$n:a]$ST,atrim=0:8.7,afade=t=out:st=8.35:d=0.35[j];[$((n+1)):a]$ST,adelay=19300|19300[s];${al}[j][s]amix=inputs=$((n+2)):duration=longest:normalize=0,apad,atrim=0:$t[a]" -map "[a]" -c:a pcm_s24le $T/mix.wav
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false:attack=2:release=60[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
rm -rf $T; ffprobe -v error -show_entries format=duration -of csv=p=0 $UT
