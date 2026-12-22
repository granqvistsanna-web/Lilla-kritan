#!/bin/bash
# Plattorna utan nallen (och masken utifrån: samma bild med svart respektive vit yta i stället för nallen). Kör genom rendera-plats.sh
set -e
cd "$(dirname "$0")/.."; P=$PWD/nalle-flow/plattor; mkdir -p $P/lager
i=1; for d in giraffen lejonet zebran elefanten; do
  (cd stopp && UTAN_NALLE=1 KAMERA=$P/kamera STOPP=$i cargo run --release -q -- render -o $P/$d-utan-nalle.mp4 2>/dev/null); i=$((i+1)); done
rm -f $P/lage-*.txt
for m in 1 svart vitt; do
  l=; [ $m = 1 ] && l=$P/lage
  (cd utsidan && env GLID=1 UTAN_NALLE=$m ${l:+NALLE_LAGE=$l-vagen-in.txt} cargo run --release -q -- render -o $P/lager/vagen-in-$m.mp4 2>/dev/null)
  (cd stopp && env UTAN_NALLE=$m STOPP=slut ${l:+NALLE_LAGE=$l-slut.txt} cargo run --release -q -- render -o $P/lager/slut-$m.mp4 2>/dev/null)
done
for f in $P/lage-*.txt; do sort -n -u -o $f $f; done
# fikapausen: UTAN_NALLE=1, annars syns den gamla nallen bakom Flow-nallen
(cd nalle-flow/fika && UTAN_NALLE=1 TIDER=$P cargo run --release -q -- render -o $P/fika-utan-nalle.mp4 2>/dev/null)
