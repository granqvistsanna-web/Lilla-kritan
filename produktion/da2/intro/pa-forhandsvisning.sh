#!/bin/bash
# Flygturen på en färdig film som har det gamla introt (titeln i himlen från bild 1), i filmens egen storlek och takt.
# De första 8 s går genom rendera.mjs --har-intro, resten av bilden kodas om, ljudet och längden rörs inte. Samma väg som ../hel.py --intro.
#   bash produktion/da2/intro/pa-forhandsvisning.sh in.mp4 "Avsnitt 3" ut.mp4      (in.mp4 rörs inte; "Episode 1", "Folge 1", "Odcinek 1" för de andra språken)
#   bash produktion/da2/intro/pa-forhandsvisning.sh in.mp4 "Avsnitt 3" ut.mp4 in-bild.mp4      in.mp4 har redan Flygturen (ett äldre flygklipp): de första 8 s av bilden tas ur
#       underlaget in-bild.mp4, filmens bild med det gamla introt (hel.py lägger den bredvid). Utan underlaget syns den förra titeln som en spökbild när kameran går ner.
# Ställer sig själv i renderingskön; LK_HAR_PLATS=1 när den som anropar redan har en plats.
set -euo pipefail
IN=$(realpath "$1"); UNDER=$2; UT=$3; BAS=$(realpath "${4:-$1}"); ROT=$(cd "$(dirname "$0")/../../.." && pwd)
[ -e "$UT" ] && { echo "$UT finns redan"; exit 1; }
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
IFS=, read -r W H F < <(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,r_frame_rate -of csv=p=0 "$IN"); F=${F%/1}; N=$((8 * F))
ffmpeg -v error -y -t 8 -i "$BAS" -t 8 -i "$IN" -map 0:v -map 1:a -c:v libx264 -crf 12 -c:a aac "$T/i0.mp4"
PLATS=(bash "$ROT/verktyg/rendera-plats.sh"); [ -z "${LK_HAR_PLATS:-}" ] || PLATS=()
${PLATS[@]+"${PLATS[@]}"} node "$ROT/produktion/da2/intro/rendera.mjs" "$T/i0.mp4" --har-intro --avsnitt "$UNDER" -o "$T/i1.mp4"
ffmpeg -v error -y -i "$IN" -i "$T/i1.mp4" -filter_complex "
  [1:v]fps=$F,scale=$W:$H,trim=end_frame=$N,setpts=PTS-STARTPTS,setsar=1,format=yuv420p[i];
  [0:v]trim=start_frame=$N,setpts=PTS-STARTPTS,setsar=1,format=yuv420p[r];[i][r]concat=n=2:v=1:a=0[v]" \
  -map "[v]" -map 0:a -c:v libx264 -crf 17 -pix_fmt yuv420p -r "$F" -c:a copy -movflags +faststart "$T/ut.mp4"
mv -n "$T/ut.mp4" "$UT"; echo "klar: $UT"
