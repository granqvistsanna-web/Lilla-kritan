#!/bin/bash
# 106: plattorna till vägen in, de fyra stoppen och fikapausen (två åt gången), och sedan nallen → film/del-<del>.mp4. Slutet: rendera-slut-is.sh
#   bash ../../../verktyg/rendera-plats.sh bash rendera-is.sh [bara dessa: vagen-in-is salen raven valen fika-is isbjornen]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1; mkdir -p $P/lager; cp $P/lage-vagen-in.txt $P/lage-vagen-in-is.txt     # samma buss och kamera som i 104
D="${*:-vagen-in-is salen raven valen fika-is isbjornen}"
(cd ../stopp; UTAN_NALLE=1 KAMERA=$P/kamera STOPP=salen cargo run --release -q -- frame 0 -o $(mktemp -d) >/dev/null 2>&1); (cd fika; cargo build --release -q 2>/dev/null)
en() { case $1 in
  vagen-in-is-*) cd ../stopp; UTAN_NALLE=${1##*-} GLID=1 STOPP=vagen-in-isen cargo run --release -q -- render -o $P/lager/$1.mp4;;
  fika-is) cd fika; UTAN_NALLE=1 PLATS=isen TIDER=$P cargo run --release -q -- render -o $P/fika-is-utan-nalle.mp4;;
  *) cd ../stopp; UTAN_NALLE=1 STOPP=$1 cargo run --release -q -- render -o $P/$1-utan-nalle.mp4;; esac >$P/is-$1.log 2>&1 && echo "platta $1 klar"; }
export -f en; for d in $D; do case $d in vagen-in-is) printf '%s\n' $d-1 $d-svart $d-vitt;; *) echo $d;; esac; done | xargs -P 2 -I{} bash -c 'en {}'
bash rendera-nalle.sh $D
