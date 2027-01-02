#!/bin/bash
# Bygger polska resa-mixen Autobusem w świat: först spelen (../resa-mix/spel.sh på polska), sedan mixen, sist ljudets toppar under −1,5 dBTP. Bilden kopieras orörd.
# Kör från repots rot genom: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/autobusem-mix-pl/satt-ihop.sh      BARA_MIX=1 hoppar över spelen
set -e
cd "$(dirname "$0")"; UT=autobusem-mix-pl.mp4; R=$(cd ../../../.. && pwd)
[ -n "$BARA_MIX" ] || SPR=pl D=../autobusem-mix-pl F108=$R/produktion/kritans-resa/nalle-flow/film/avsnitt-108-pl.mp4 bash ../resa-mix/spel.sh
bash ../scenmix.sh autobusem-mix-pl
ffmpeg -loglevel error -y -i $UT -map 0:v -map 0:a -c:v copy -af "alimiter=limit=0.66:level=false:attack=2:release=40" -c:a aac -b:a 256k -movflags +faststart ny.mp4 && mv ny.mp4 $UT
