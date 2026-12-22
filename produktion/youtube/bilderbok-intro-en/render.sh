#!/bin/bash
# Engelska bilderboksintrot "Little Animal Stories!" för ett djur (three.js). Djurets vinkrutor: node verktyg/figur-vink.mjs produktion/youtube/bilderbok-intro/djur/vink <djur>
#   ./render.sh raven-rut            → ../bilderbok-intro/intro-en-raven-rut.mp4 + -effekter.wav
#   ./render.sh raven-rut rod        → röda bokstäver i stället för turkos
#   ./render.sh musen-mille jul      → julintrot (rött omslag, snö, paket) → ../bilderbok-intro/intro-en-jul-musen-mille.mp4
#   ./render.sh raven-rut turkos 0.4 2.6 4.1   → stillbilder i stills/
#   SPRAK=de ./render.sh raven-rut   → tyska "Kleine Tiergeschichten!": ../bilderbok-intro/intro-de-raven-rut.mp4 + -effekter.wav
#   SPRAK=pl ./render.sh raven-rut   → polska "Bajki o zwierzątkach!" (Mała Kredka, 2026-12-22): ../bilderbok-intro/intro-pl-raven-rut.mp4 + -effekter.wav
set -e -o pipefail
cd "$(dirname "$0")"
R=../../three-rum/render.mjs   # three.js-versionen (4/12); 2D-versionen: aldre/index-2d.html med 023:s render.mjs
DJUR=${1:?djur, t.ex. raven-rut}; FARG=${2:-turkos}; shift; [ $# -gt 0 ] && shift
[ -f ../bilderbok-intro/djur/vink/$DJUR/ruta.json ] || { echo "saknar ../bilderbok-intro/djur/vink/$DJUR/ (verktyg/figur-vink.mjs)"; exit 1; }
SPRAK=${SPRAK:-en}; printf '{ "djur": "%s", "farg": "%s", "sprak": "%s" }\n' "$DJUR" "$FARG" "$SPRAK" > djur.json
if [ $# -gt 0 ]; then node $R . "$@"; exit; fi
node $R . > /dev/null
D=$(basename "$PWD"); UT=intro-$SPRAK-$DJUR; [ "$FARG" = jul ] && UT=intro-$SPRAK-jul-$DJUR
mv "$D.mp4" ../bilderbok-intro/$UT.mp4; mv "$D-effekter.wav" ../bilderbok-intro/$UT-effekter.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 ../bilderbok-intro/$UT.mp4
