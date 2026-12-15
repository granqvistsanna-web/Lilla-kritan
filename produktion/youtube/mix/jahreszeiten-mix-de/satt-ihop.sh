#!/bin/bash
# Bygger tyska Die vier Jahreszeiten-mixen (ordningen i delar.sh) och ljudets toppar (AAC gav −0,8 dBTP, ska vara högst −1,5). Bilden kopieras orörd.
# Kör genom: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/jahreszeiten-mix-de/satt-ihop.sh
set -e
cd "$(dirname "$0")"; UT=jahreszeiten-mix-de.mp4
bash ../scenmix.sh jahreszeiten-mix-de
ffmpeg -loglevel error -y -i $UT -map 0:v -map 0:a -c:v copy -af "alimiter=limit=0.66:level=false:attack=2:release=40" -c:a aac -b:a 256k -movflags +faststart ny.mp4 && mv ny.mp4 $UT
