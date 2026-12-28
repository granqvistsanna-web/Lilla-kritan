#!/bin/bash
# Sätter ihop avsnitt 091 (kopia av 099:s, 2026-12-23) efter den lokala fframes-renderingen (fframes ritar med Metal och kan inte köras i molnet, Sanna 2026-12-18):
# scenfilmen med sitt eget ljud (Malin och effekterna) och sist prenumerera-kortet, bokens musik (popupbok/musik.sh) i introt och slutet,
# mastrad till −14 LUFS / −1,5 dBTP, AAC 192k, som 076.
#   bash avsnitt/091-leoparden-bygger-en-lekplats-i-boken/film/satt-ihop.sh [scenfilm]   → film/avsnitt-091.mp4 (den gamla flyttas till film/aldre/)
set -e
cd "$(dirname "$0")/.."
X=""; case "$1" in --en|--de|--pl) X=-${1#--}; shift;; esac   # --en, --de, --pl: språkversionen, prenumerera-<språk>
[ -n "$X" ] && STD=film/scen-091$X.mp4 || STD=fframes/film/091-1219-v6.mp4
SCEN=${1:-$STD}; UT=film/avsnitt-091$X.mp4
PREN=../../produktion/youtube/prenumerera
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=$(mktemp -d); trap 'rm -rf $T' EXIT
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i "$SCEN" -vf scale=1920:1080:out_range=tv -color_range tv $V $T/01.mp4
ffmpeg -loglevel error -y -i $PREN/prenumerera$X.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/02.mp4
printf "file '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4); PS=$(awk "BEGIN{printf \"%d\", $SC*1000}")
ST=aformat=sample_rates=48000:channel_layouts=stereo
ffmpeg -loglevel error -y -i "$SCEN" -i $PREN/prenumerera$X-effekter.wav -filter_complex \
  "[0:a]$ST,apad,atrim=0:$SC[s];[1:a]$ST,adelay=$PS|$PS[p];[s][p]amix=inputs=2:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/utan-musik.wav
bash ../../produktion/three-rum/popupbok/musik.sh $T/utan-musik.wav $SC $T/mix.wav   # bokens musik i introt och slutet
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
[ -f "$UT" ] && { mkdir -p film/aldre; mv "$UT" "film/aldre/avsnitt-091$X-$(date +%Y%m%d%H%M).mp4"; }
if [ -z "$X" ]; then   # svenska (2026-12-27): fast nivå och limiter. loudnorm blir dynamisk här (mixens LRA 14,7 > 11) och höjde Malins repliker olika mycket, 2,5–9 dB
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]volume=1dB,aresample=192000,alimiter=limit=0.76:level=false:attack=5:release=80,aresample=48000[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
else
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.68:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
fi
langd $UT
