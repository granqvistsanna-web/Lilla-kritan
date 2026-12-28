#!/bin/bash
# Sätter ihop en färdig Kritans musik-film (sången ligger redan i filmen, den läggs aldrig på igen och klipps inte) med prenumerera-kortet, som 081 och 082:
# inget intro före och inget outro efter kortet. Ljudet får en jämn höjning till −14 LUFS och en topp under −1,5 dBTP (ingen dynamisk loudnorm på sången).
# 105 är en vaggvisa och får kvällskortet, som i God natt-mixen: bash produktion/youtube/prenumerera/render.sh sv --kvall
#   bash verktyg/rendera-plats.sh bash avsnitt/105-blunda-blunda/film/satt-ihop.sh [film] [kort] [utfil]   → film/avsnitt-105.mp4 (den gamla flyttas till film/aldre/)
set -e
ffmpeg() { command ffmpeg -nostdin "$@"; }
R=$(cd "$(dirname "$0")/../../.." && pwd); H=$R/avsnitt/105-blunda-blunda/film; K=$R/produktion/youtube/prenumerera
SCEN=${1:-$H/blunda-blunda.mp4}; KORT=${2:-$K/ny/prenumerera-kvall}; UT=${3:-$H/avsnitt-105.mp4}
T=$(mktemp -d); trap 'rm -rf $T' EXIT
V="scale=1920:1080:out_range=tv,fps=30,setsar=1,format=yuv420p"; A="aformat=sample_rates=48000:channel_layouts=stereo"
SC=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$SCEN")
ffmpeg -loglevel error -y -i "$SCEN" -i "$KORT.mp4" -i "$KORT-effekter.wav" -filter_complex \
  "[0:v]$V[a];[1:v]$V[b];[a][b]concat=n=2:v=1:a=0[v];[0:a]$A,apad,atrim=0:$SC[s];[2:a]$A,volume=6dB,apad,atrim=0:6.7[p];[s][p]concat=n=2:v=0:a=1[l]" \
  -map "[v]" -map "[l]" -c:v libx264 -crf 18 -color_range tv -c:a pcm_s24le "$T/mix.mov"
I=$(ffmpeg -hide_banner -i "$T/mix.mov" -vn -af ebur128 -f null - 2>&1 | awk '/ I:/{x=$2} END{print x}')
mkdir -p "$(dirname "$UT")/aldre"; [ ! -f "$UT" ] || mv "$UT" "$(dirname "$UT")/aldre/$(basename "$UT" .mp4)-$(date +%Y%m%d%H%M).mp4"
ffmpeg -loglevel error -y -i "$T/mix.mov" -c:v copy -af "volume=$(awk "BEGIN{print -14-($I)}")dB,alimiter=limit=0.76:level=false" -c:a aac -b:a 192k -movflags +faststart "$UT"
ffprobe -v error -show_entries format=duration -of csv=p=0 "$UT"
