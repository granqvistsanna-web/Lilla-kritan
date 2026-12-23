#!/bin/bash
# 104: plattorna utan nallen, två åt gången (utifrån också masken: samma bild med svart respektive vit yta i stället för nallen).
#   bash ../../../verktyg/rendera-plats.sh bash rendera-plattor.sh [bara dessa: vagen-in giraffen lejonet zebran fika elefanten slut]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor; mkdir -p $P/lager
en() { d=${1%:*}; m=${1#*:}; l=; [ $m = 1 ] && l=$P/lage-$d.txt
  case $d in
  giraffen|lejonet|zebran|elefanten) i=1; for x in giraffen lejonet zebran elefanten; do [ $x = $d ] && break; i=$((i+1)); done
    cd ../stopp; UTAN_NALLE=1 KAMERA=$P/kamera STOPP=$i cargo run --release -q -- render -o $P/$d-utan-nalle.mp4;;
  fika) cd fika; UTAN_NALLE=1 TIDER=$P cargo run --release -q -- render -o $P/fika-utan-nalle.mp4;;      # UTAN_NALLE=1, annars syns den gamla nallen bakom Flow-nallen
  vagen-in) cd ../utsidan; env GLID=1 UTAN_NALLE=$m ${l:+NALLE_LAGE=$l} cargo run --release -q -- render -o $P/lager/$d-$m.mp4;;
  slut) cd ../stopp; env UTAN_NALLE=$m STOPP=slut ${l:+NALLE_LAGE=$l} cargo run --release -q -- render -o $P/lager/$d-$m.mp4;; esac >$P/savann-$d-$m.log 2>&1 && echo "platta $1 klar"; }
export -f en; D="${*:-vagen-in giraffen lejonet zebran fika elefanten slut}"
for d in $D; do case $d in vagen-in|slut) rm -f $P/lage-$d.txt; printf '%s\n' $d:1 $d:svart $d:vitt;; *) echo $d:1;; esac; done | xargs -P 2 -I{} bash -c 'en {}'
for d in $D; do f=$P/lage-$d.txt; [ ! -f $f ] || sort -n -u -o $f $f; done
