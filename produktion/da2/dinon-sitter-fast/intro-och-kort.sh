#!/bin/bash
# Flygturen-introt och Dinolands prenumerera-kort på en förhandsvisning (960 × 540, 15 bilder/s) som har filmens gamla intro.
# Samma väg som ../hel.py --intro (som bara tar 1080p): de första 8 s går genom ../intro/rendera.mjs --har-intro, kortet läggs sist på hel.py:s nivå.
#   bash produktion/da2/dinon-sitter-fast/intro-och-kort.sh in.mp4 ut.mp4      (in.mp4 rörs inte; spara den, det är den nästa fixbit läggs in i)
set -euo pipefail
IN=$(realpath "$1"); UT=$2; ROT=$(cd "$(dirname "$0")/../../.." && pwd); KORT=$ROT/produktion/da2/outro/prenumerera-dinoland.mp4
[ -e "$UT" ] && { echo "$UT finns redan"; exit 1; }
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; F=15; N=$((8 * F)); FORM=aformat=sample_rates=48000:channel_layouts=stereo
ffmpeg -v error -y -t 8 -i "$IN" -c:v libx264 -crf 12 -c:a aac "$T/i0.mp4"
bash "$ROT/verktyg/rendera-plats.sh" node "$ROT/produktion/da2/intro/rendera.mjs" "$T/i0.mp4" --har-intro --avsnitt "Avsnitt 2" -o "$T/i1.mp4"
ffmpeg -v error -y -i "$IN" -i "$T/i1.mp4" -i "$KORT" -filter_complex "
  [1:v]fps=$F,scale=960:540,trim=end_frame=$N,setpts=PTS-STARTPTS,setsar=1,format=yuv420p[i];
  [0:v]trim=start_frame=$N,setpts=PTS-STARTPTS,setsar=1,format=yuv420p[r];[i][r]concat=n=2:v=1:a=0[a];[0:a]$FORM[fa];
  [2:v]scale=960:540:out_range=tv,fps=$F,setsar=1,format=yuv420p[b];[2:a]$FORM,volume=10dB,alimiter=limit=0.88:level=false[k];
  [a][fa][b][k]concat=n=2:v=1:a=1[v][l]" -map "[v]" -map "[l]" -c:v libx264 -crf 18 -pix_fmt yuv420p -r $F -c:a aac -b:a 192k -movflags +faststart "$T/ut.mp4"
mv -n "$T/ut.mp4" "$UT"; echo "klar: $UT"
