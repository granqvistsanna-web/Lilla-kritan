#!/bin/bash
# Mix 9, utkast 11: bygger hela mixen till mix-9-utkast-11.mp4. Rör inte mix-9.mp4 (den uppladdade). Från repots rot:
#   bash verktyg/rendera-plats.sh bash produktion/youtube/mix/mix-9/bygg.sh
set -e
cd "$(dirname "$0")"; KO=../../../../verktyg/kritovergang
[ -f $KO/bilder/a-3f9b3c.mov ] || node $KO/render.mjs a-3f9b3c   # övergången i introts gröna
for f in 075-oppnad ljud-hona ljud-tag ljud-bi ljud-mus ljud-tandborste; do [ -s kallor/$f.mp4 ] || { bash bygg-utkast-9.sh; break; }; done
UT=mix-9-utkast-11.mp4 bash ../scenmix.sh mix-9
