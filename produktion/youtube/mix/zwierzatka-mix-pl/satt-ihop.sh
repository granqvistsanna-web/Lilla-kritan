#!/bin/bash
# Bygger mixen (ordningen i delar.sh) och håller ljudets toppar under −1,5 dBTP efter AAC. Bilden kopieras orörd.
# Kör genom: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/zwierzatka-mix-pl/satt-ihop.sh
set -e
cd "$(dirname "$0")"; UT=zwierzatka-mix-pl.mp4
bash ../scenmix.sh zwierzatka-mix-pl
ffmpeg -loglevel error -y -i $UT -map 0:v -map 0:a -c:v copy -af "alimiter=limit=0.66:level=false:attack=2:release=40" -c:a aac -b:a 256k -movflags +faststart ny.mp4 && mv ny.mp4 $UT
