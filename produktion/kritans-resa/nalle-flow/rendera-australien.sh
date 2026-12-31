#!/bin/bash
# 138: tiderna, nallens tabeller och stoppen → film/australien-<del>.mp4 (bara bild). Som rendera-polen.sh; vägen in, fikan och slutet är inte byggda.
#   bash rendera-australien.sh tider                                    tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-australien.sh [snabb] [koalan sjon nabbdjuret kangurun]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 KVINNA=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-koalan sjon nabbdjuret kangurun}"
# programmet byggs bara så här: bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh d stopp
[ -x "$B/kresa-stopp-d" ] || { echo "FEL: kresa-stopp-d är inte byggt (bygg-resor.sh d stopp)"; exit 1; }
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
STOPP=sjon TIDER=1 KAMERA=$P/kamera $B/kresa-stopp-d frame 0s --scale 0.1 -o $T >$T/logg 2>&1 || { tail -5 $T/logg; exit 1; }
for d in koalan:koala sjon:rosa-sjo nabbdjuret:nabbdjur kangurun:kanguru; do grep -m1 "^${d#*:} vem" $T/logg > $P/australien-${d%:*}.txt; done; cp $P/kamera-sjo-ute.txt $P/australien-sjo-ute.txt
for d in $D; do python3 nalle-tabell.py $d plattor/australien-tabell-$d.txt $(python3 -c "import re;print(round(float(re.search(r' slut ([\d.]+)',open('plattor/australien-$d.txt').read())[1])*30)+2)") lagg-pa-australien.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do UT=film/australien-$d${SNABB:+-snabb}.mp4
  NALLE_TABELL=$P/australien-tabell-$d.txt STOPP=$d $B/kresa-stopp-d render $SNABB -o $UT >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
