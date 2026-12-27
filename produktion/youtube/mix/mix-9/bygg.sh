#!/bin/bash
# Mix 9, utkast 13 (utkast 12 utan Gissa blomman, jublet efter pusslen helt): den uppladdade, https://youtu.be/PHH1R1E2pCQ. Bygger hela mixen. Från repots rot:
#   UT=mix-9-utkast-15.mp4 bash verktyg/rendera-plats.sh bash produktion/youtube/mix/mix-9/bygg.sh
# Skriver aldrig över ett utkast: mix-9-utkast-13.mp4 är filen som ligger på YouTube.
set -e
cd "$(dirname "$0")"; KO=../../../../verktyg/kritovergang
UT=${UT:-mix-9-utkast-13.mp4}; [ ! -e $UT ] || { echo "$UT finns redan: välj ett nytt namn med UT=" >&2; exit 1; }
[ -f $KO/bilder/a-3f9b3c.mov ] || node $KO/render.mjs a-3f9b3c   # övergången i introts gröna
for f in 075-ny 076-ny 077-ny 081-hel 082-hel 084-hel 015-ren; do [ -s kallor/$f.mp4 ] || { bash bygg-utkast-12.sh; break; }; done
for f in ljud-hona ljud-tag ljud-bi ljud-mus ljud-tandborste; do [ -s kallor/$f.mp4 ] || { bash bygg-utkast-9.sh; break; }; done
UT=$UT bash ../scenmix.sh mix-9
bash jubel.sh $UT   # resten av pusslens jubel över nästa del
