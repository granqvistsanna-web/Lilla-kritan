#!/bin/bash
# Förhandsvisning av tyska H i fyra bitar, två åt gången: bash abc-de/forhandsvisning-h.sh   (render-delat.mjs går inte: alfabet/render.mjs saknar --snabb)
set -euo pipefail; S=$(cd "$(dirname "$0")" && pwd)/$(basename "$0"); cd "$(dirname "$S")/../../../.."; M=produktion/youtube/alfabet/abc-h-recept-3; R=avsnitt/020-grisen-badar/scener/render.mjs
if [ "${1:-}" = bit ]; then node $R $M --snabb --de --fran $2 --till $3 --ut $5/del-$4.mp4 & a=$!; node $R $M --snabb --de --fran $3 --till $6 --ut $5/del-$(($4+1)).mp4; wait $a; exit; fi
T=$(mktemp -d); node $R $M --bara-ljud --de; L=$(node $R $M --snabb --de --langd | tail -1 | python3 -c "import json,sys,math; print(math.floor(json.load(sys.stdin)['langd']*15+.5)/15)")
bash verktyg/rendera-plats.sh bash "$S" bit 0 64 1 $T 128; bash verktyg/rendera-plats.sh bash "$S" bit 128 192 3 $T $L
for i in 1 2 3 4; do echo "file '$T/del-$i.mp4'"; done > $T/l.txt; ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -an -c copy $T/b.mp4
ffmpeg -v error -y -i $T/b.mp4 -i $M/abc-h-recept-3-de-effekter.wav -c:v copy -c:a aac -b:a 192k $M/abc-h-recept-3-de.mp4
bash verktyg/rendera-plats.sh bash produktion/youtube/alfabet/satt-ihop.sh abc-h-recept-3 --de
