#!/bin/bash
# Slutversion 2026-11-30: bara den godkända bokscenen, utan prenumerera-kort.
# Bokens gemensamma musik vid öppningen och stängningen, sänkt under Malin.
# Tvåpassmastring till −14 LUFS / −1,5 dBTP, AAC 192k; molnets bild behålls.
set -euo pipefail
cd "$(dirname "$0")/.."
UT=film/avsnitt-062.mp4
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=$(mktemp -d film/.slutmix-XXXXXX)
trap 'rm -rf "$T"' EXIT
SC=$(langd scener/boken/boken.mp4)
ffmpeg -loglevel error -y -i scener/boken/boken-effekter.wav -af \
  "aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad,atrim=0:$SC" \
  -c:a pcm_s24le $T/utan-musik.wav
bash ../../produktion/three-rum/popupbok/musik.sh $T/utan-musik.wav $SC $T/mix.wav   # bokens musik i introt och slutet
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i scener/boken/boken.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -t "$SC" -movflags +faststart $T/slut.mp4
if [ -f "$UT" ]; then
  mkdir -p film/aldre
  cp "$UT" "film/aldre/avsnitt-062-fore-slutmix-$(date +%Y%m%d%H%M%S).mp4"
fi
mv "$T/slut.mp4" "$UT"
langd $UT
