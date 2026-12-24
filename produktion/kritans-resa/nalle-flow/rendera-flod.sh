#!/bin/bash
# 110: plattorna till alla sju delar (två åt gången), och sedan nallen → film/flod-<del>.mp4 (bara bild). Kör inte rendera-is.sh för 110.
#   bash ../../../verktyg/rendera-plats.sh bash rendera-flod.sh [bara dessa: vagen-in-floden strutsen noshorningen krokodilen fika-floden flodhasten slut-floden]
# EN_KONTEXT=1: en GPU-kontext i taget, annars förväxlar `render` dockornas delar (jämfört ruta för ruta med `frame` 24/12)
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export RUSTLIB="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; export DYLD_LIBRARY_PATH=$RUSTLIB; mkdir -p $P/lager film
D="${*:-vagen-in-floden strutsen noshorningen krokodilen fika-floden flodhasten slut-floden}"
(cd ../stopp; cargo build --release -q 2>/dev/null); (cd fika; cargo build --release -q 2>/dev/null)
# tiderna och kameran till de fyra stoppen, och samma buss och kamera i vägen in som i 104
cp $P/lage-vagen-in.txt $P/lage-vagen-in-floden.txt; T=$(mktemp -d); trap 'rm -r "$T"' EXIT
STOPP=strutsen TIDER=1 KAMERA=$P/kamera $B/kresa-stopp frame 0s --scale 0.1 -o $T >$T/logg 2>&1
for d in strutsen:struts noshorningen:noshorning krokodilen:krokodil flodhasten:flodhast; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/flod-${d%:*}.txt; done
en() { export DYLD_LIBRARY_PATH=$RUSTLIB; L=$P/lager;      # xargs släpper inte igenom DYLD_*
  case $1 in
  vagen-in-floden-*) UTAN_NALLE=${1##*-} GLID=1 STOPP=vagen-in-floden $B/kresa-stopp render -o $L/$1.mp4;;
  slut-floden-1) rm -f $P/lage-slut-floden.txt; NALLE_LAGE=$P/lage-slut-floden.txt TIDER=$P UTAN_NALLE=1 STOPP=slut-floden $B/kresa-stopp render -o $L/$1.mp4; sort -n -u -o $P/lage-slut-floden.txt $P/lage-slut-floden.txt;;
  slut-floden-*) UTAN_NALLE=${1##*-} STOPP=slut-floden $B/kresa-stopp render -o $L/$1.mp4;;
  fika-floden) UTAN_NALLE=1 PLATS=floden TIDER=$P $B/kresa-fika render -o $P/$1-utan-nalle.mp4;;
  *) UTAN_NALLE=1 STOPP=$1 $B/kresa-stopp render -o $P/flod-$1-utan-nalle.mp4;; esac >$P/fl-$1.log 2>&1 && echo "platta $1 klar $(date +%T)" || { echo "FEL $1"; exit 255; }; }
export -f en; for d in $D; do case $d in vagen-in-*|slut-*) printf '%s\n' $d-1 $d-svart $d-vitt;; *) echo $d;; esac; done | xargs -P 2 -I{} bash -c 'en {}'
[ -n "$BARA_PLATTOR" ] || bash rendera-nalle-flod.sh $D
