#!/bin/bash
# 106 slutet: de tre plattorna (utan nalle, svart, vitt), två åt gången, och sedan nallen → film/del-slut-is.mp4
#   bash ../../../verktyg/rendera-plats.sh bash rendera-slut-is.sh
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1; rm -f $P/lage-slut-is.txt; mkdir -p $P/lager
en() { cd ../stopp; if [ $1 = 1 ]; then export NALLE_LAGE=$P/lage-slut-is.txt TIDER=$P; fi; UTAN_NALLE=$1 STOPP=slut-isen cargo run --release -q -- render -o $P/lager/slut-is-$1.mp4 >$P/slut-is-$1.log 2>&1; }
export -f en; printf '%s\n' 1 svart vitt | xargs -P 2 -I{} bash -c 'en {}'
sort -n -u -o $P/lage-slut-is.txt $P/lage-slut-is.txt; wc -l $P/lage-slut-is.txt
bash rendera-nalle.sh slut-is
