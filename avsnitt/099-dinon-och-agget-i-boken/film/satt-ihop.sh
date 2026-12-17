#!/bin/bash
# Sätter ihop avsnitt 099 (efter renderingen, render-delat.mjs eller molnrender.sh): dalen med dess effekter (Malins repliker, rörelsens ljud
# och mattan i scener/boken/boken-effekter.wav) och sist prenumerera-kortet. Ingen logotyp och ingen bok före: titeln i himlen är introt,
# och scenen slutar själv med kritringen runt lila dinon. Bokens musik E i introt och slutet (musik.sh). Mixen som 100: effekterna +6 dB,
# −14 LUFS / −1,5 dBTP, AAC 192k → film/avsnitt-099.mp4. Förhandsvisningen: scenfilmen från --snabb skalas upp till 1920×1080.
set -e
cd "$(dirname "$0")/.."
UT=${1:-film/avsnitt-099.mp4}
R=../..; PREN=$R/produktion/youtube/prenumerera
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp; mkdir -p $T
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i scener/boken/boken.mp4 -vf "scale=1920:1080:out_range=tv,fps=30,setsar=1,format=yuv420p" -color_range tv $V $T/01.mp4
ffmpeg -loglevel error -y -i $PREN/prenumerera.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/02.mp4
printf "file '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4); PS=$(awk "BEGIN{printf \"%d\", $SC*1000}")
F=aformat=sample_rates=48000:channel_layouts=stereo
ffmpeg -loglevel error -y -i scener/boken/boken-effekter.wav -i $PREN/prenumerera-effekter.wav -filter_complex \
  "[0:a]$F,volume=6dB[e];[1:a]$F,volume=6dB,adelay=$PS|$PS[p];[e][p]amix=inputs=2:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/utan-musik.wav
bash $R/produktion/three-rum/popupbok/musik.sh $T/utan-musik.wav $SC $T/mix.wav   # bokens musik i introt och slutet
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
