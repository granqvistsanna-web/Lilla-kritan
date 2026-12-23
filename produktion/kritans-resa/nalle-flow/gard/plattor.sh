#!/bin/bash
# Plattorna till 108 utan nallen, med tider och kamera till lagg-pa-gard.py och ../ljud/bygg-gard.py. Bara vissa: bash plattor.sh kon slut
#   bash ../../../../verktyg/rendera-plats.sh bash plattor.sh       (kör bash bygg.sh först)
cd "$(dirname "$0")"; P=$(cd ../plattor && pwd); K=./kor.sh
en() { d=$1; case $d in
  vagen-in|lamm-ute|slut) for m in 1 svart vitt; do l=; [ $m = 1 ] && { l=NALLE_LAGE=$P/lage-gard-$d.txt; rm -f $P/lage-gard-$d.txt; }
      env GLID=1 DEL=$d UTAN_NALLE=$m $l TIDER=$P bash $K render -o $P/lager/gard-$d-$m.mp4 >$P/gard-$d.log 2>&1 || echo "FEL $d $m"; done; sort -n -u -o $P/lage-gard-$d.txt $P/lage-gard-$d.txt ;;
  *) DEL=$d UTAN_NALLE=1 TIDER=$P bash $K render -o $P/gard-$d-utan-nalle.mp4 >$P/gard-$d.log 2>&1 || echo "FEL $d" ;; esac; echo "$d klar $(date +%T)"; }
export -f en; export P K
printf '%s\n' ${@:-vagen-in kon grisen honan fika lamm-a lamm-ute lamm-b slut} | xargs -P 2 -I{} bash -c 'en {}'
