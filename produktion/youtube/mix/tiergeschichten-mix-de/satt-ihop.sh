#!/bin/bash
# Bygger hela tyska mixen: tvättbjörnens klipp, mixen (delar.sh) och ljudets toppar (AAC gav −0,8 dBTP, ska vara högst −1,5). Bilden kopieras orörd.
# Rate mal-klippen renderas före: node avsnitt/004-bussen-badar/scener/render.mjs produktion/youtube/shorts/gissa/<tema>/<ord> --liggande --mix --de
set -e
cd "$(dirname "$0")"; UT=tiergeschichten-mix-de.mp4
bash klipp-061.sh
bash ../scenmix.sh tiergeschichten-mix-de
ffmpeg -loglevel error -y -i $UT -map 0:v -map 0:a -c:v copy -af "alimiter=limit=0.66:level=false:attack=2:release=40" -c:a aac -b:a 256k -movflags +faststart ny.mp4 && mv ny.mp4 $UT
