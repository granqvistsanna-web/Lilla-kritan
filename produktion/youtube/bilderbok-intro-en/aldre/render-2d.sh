#!/bin/bash
# Engelska bilderboksintrot "Little Animal Stories!" för ett djur, med 023:s render.mjs.
#   ./render.sh raven-rut            → ../bilderbok-intro/intro-en-raven-rut.mp4 + -effekter.wav
#   ./render.sh raven-rut rod        → röda bokstäver i stället för turkos
#   ./render.sh raven-rut turkos 0.4 2.6 4.1   → stillbilder i stills/
set -e -o pipefail
cd "$(dirname "$0")"
R=../../../avsnitt/023-bjornen-tvattar-handerna/scener/render.mjs
DJUR=${1:?djur, t.ex. raven-rut}; FARG=${2:-turkos}; shift; [ $# -gt 0 ] && shift
[ -f ../bilderbok-intro/djur/$DJUR.png ] || { echo "saknar ../bilderbok-intro/djur/$DJUR.png"; exit 1; }
printf '{ "djur": "%s", "farg": "%s" }\n' "$DJUR" "$FARG" > djur.json
if [ $# -gt 0 ]; then node $R . "$@"; exit; fi
node $R . > /dev/null
D=$(basename "$PWD")
mv "$D.mp4" ../bilderbok-intro/intro-en-$DJUR.mp4; mv "$D-effekter.wav" ../bilderbok-intro/intro-en-$DJUR-effekter.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 ../bilderbok-intro/intro-en-$DJUR.mp4
