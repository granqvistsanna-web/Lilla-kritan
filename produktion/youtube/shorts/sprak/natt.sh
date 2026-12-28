#!/bin/bash
# Nattkö: väntar till klockslaget (HHMM eller nu), kör listan med två arbetare och sedan qa.sh. Loggen är en länk till ko1.txt.logg.
# bash natt.sh ko-natt-en.txt 2200
cd "$(dirname "$0")/../../../.." || exit 1; S=produktion/youtube/shorts/sprak L=$S/$1
if [ "$2" != nu ]; then T=$(date -j -f %H%M%S "${2}00" +%s); while [ "$(date +%s)" -lt "$T" ]; do sleep 20; done; fi
[ ! -e /tmp/lk-render-paus ] || { echo "Renderpaus är satt, startar inte"; exit 1; }
sed -i '' 's/^SLUT/DELSLUT/' $S/ko1.txt.logg
echo "NATTKÖ $1 STARTAR $(date '+%d/%m %T')" >> $S/ko1.txt.logg
nice bash $S/ko.sh $L & sleep 5; ARB=2 nice bash $S/ko.sh $L & wait
bash $S/qa.sh $L.logg
echo "KLART $(date +%T)"; while read -r r; do grep "^KLAR $r " $L.logg | tail -1 | cut -c1-140 | grep . || echo "SAKNAS $r"; done < $L
