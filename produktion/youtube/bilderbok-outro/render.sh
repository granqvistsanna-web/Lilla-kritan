#!/bin/bash
# Renderar det gemensamma bilderboksoutrot för ett djur (Sanna 2026-12-05). Djurets vinkrutor: node verktyg/figur-vink.mjs produktion/youtube/bilderbok-intro/djur/vink <djur>
#   ./render.sh pandan-pim              → outro-pandan-pim.mp4 + outro-pandan-pim-effekter.wav (1920×1080, 30 fps)
#   ./render.sh pandan-pim 0.4 1.5 3 4.5 → stillbilder i stills/
# Använder 023:s render.mjs (samma som bilderbok-intro/render.sh).
set -e -o pipefail
cd "$(dirname "$0")"
R=../../../avsnitt/023-bjornen-tvattar-handerna/scener/render.mjs
DJUR=${1:?djur, t.ex. pandan-pim}; shift
[ -f ../bilderbok-intro/djur/vink/$DJUR/ruta.json ] || { echo "saknar ../bilderbok-intro/djur/vink/$DJUR/ (verktyg/figur-vink.mjs)"; exit 1; }
printf '{ "djur": "%s" }\n' "$DJUR" > djur.json
if [ $# -gt 0 ]; then node $R . "$@"; exit; fi
node $R . > /dev/null
D=$(basename "$PWD")
mv "$D.mp4" outro-$DJUR.mp4; mv "$D-effekter.wav" outro-$DJUR-effekter.wav
ffprobe -v error -show_entries format=duration -of csv=p=0 outro-$DJUR.mp4
