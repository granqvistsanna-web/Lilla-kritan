#!/bin/bash
# Bygger mixen (ordningen i delar.sh) och håller ljudets toppar under −1,5 dBTP efter AAC. Bilden kopieras orörd.
# Kör genom: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/tiergeschichten-2-mix-de/satt-ihop.sh
set -e
cd "$(dirname "$0")"; UT=tiergeschichten-2-mix-de.mp4
bash ../scenmix.sh tiergeschichten-2-mix-de
ffmpeg -loglevel error -y -i $UT -map 0:v -map 0:a -c:v copy -af "alimiter=limit=0.66:level=false:attack=2:release=40" -c:a aac -b:a 256k -movflags +faststart ny.mp4 && mv ny.mp4 $UT
