#!/bin/bash
# 012 Blå sången: sångintrot (8,7 s, hela jingeln), kritan-ritar (10,6 s), sången och prenumerera-kortet + outrot under sångens instrumentala slut.
# Avsnittstid = sångtid + 19,3. Sången (../sang.m4a) oklippt. Effekterna +3 dB (kortet 0 dB, sången ligger under), introts +6 dB, −14 LUFS / −1,5 dBTP.
# Kör efter: node scener/render.mjs intro   och   node scener/render.mjs scener/<scen> [--snabb] för kritan-ritar, ralsen, discot, slutet och outro.
set -e
cd "$(dirname "$0")/.."
# Engelska (The Blue Song, 2026-12-05): film/satt-ihop.sh en [ut] [bredd], efter render.mjs intro --en och render.mjs scener/<scen> --en [--snabb] för alla fem.
# en/sang.m4a oklippt från 19,3 s, den engelska jingeln, -en-filerna och prenumerera-en. Scenlängderna följer KARTA_EN i scener/varld.js. Sången (2:16) tar slut
# 3,4 s före slutet-scenen, så kortet och outrot går bara med sina effekter. Utan en är allt som förut.
X=; JINGEL=intro/jingel.m4a; SANG=sang.m4a; IL=8.7; [ "$1" = en ] && { X=-en; JINGEL=../../format/jingel-en.m4a; SANG=en/sang.m4a; IL=7.733; shift; }   # IL: introts längd (det engelska är 7,73 s)
UT=${1:-film/avsnitt-012$X-forhandsvisning.mp4}; BREDD=${2:-1280}; HOJD=$((BREDD*9/16))
PREN=../../produktion/youtube/prenumerera; SD=$(python3 -c "print(round(($IL+10.6)*1000))")   # sången börjar efter introt och kritan-ritar
DELAR=(intro/intro:8.7 scener/kritan-ritar/kritan-ritar:10.6 scener/ralsen/ralsen:88.9 scener/discot/discot:28.5 scener/slutet/slutet:35.8 $PREN/prenumerera:6.7 scener/outro/outro:6.9)
[ -n "$X" ] && DELAR=(intro/intro-en:$IL scener/kritan-ritar/kritan-ritar-en:10.6 scener/ralsen/ralsen-en:71.8 scener/discot/discot-en:32.856 scener/slutet/slutet-en:33.844 $PREN/prenumerera-en:6.7 scener/outro/outro-en:6.9)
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
