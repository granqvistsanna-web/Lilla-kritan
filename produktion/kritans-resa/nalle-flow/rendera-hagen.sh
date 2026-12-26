#!/bin/bash
# 122: tiderna, nallens tabeller och filmen → film/hage-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-hagen.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-hagen.sh [snabb] [vagen-in-hagen hasten ankan hunden fika-hagen geten slut-hagen]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 B=${CARGO_TARGET_DIR:-$PWD/../../../target-rust}/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-hagen hasten ankan hunden fika-hagen geten slut-hagen}"
(cd ../stopp; cargo build --release -q 2>/dev/null); (cd fika; cargo build --release -q 2>/dev/null)
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
STOPP=hasten TIDER=1 KAMERA=$P/kamera $B/kresa-stopp frame 0s --scale 0.1 -o $T >$T/logg 2>&1
for d in hasten:hast ankan:anka hunden:hund geten:get; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/hage-${d%:*}.txt; done
STOPP=slut-hagen TIDER=$P $B/kresa-stopp timeline >/dev/null 2>&1; PLATS=hagen TIDER=$P $B/kresa-fika timeline >/dev/null 2>&1
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-hagen':lambda:14.6,'slut-hagen':lambda:json.load(open('plattor/slut-hagen.json'))['slut'],'fika-hagen':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-hagen-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/hage-{n}.txt').read())[1]))*30)+2)
P
}
for d in $D; do python3 nalle-tabell.py $d plattor/hage-tabell-$d.txt $(rutor $d) lagg-pa-hagen.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/hage-tabell-$d.txt; unset GLID; [ $d = vagen-in-hagen ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/hage-$d${SNABB:+-snabb}.mp4
  case $d in fika-hagen) PLATS=hagen $B/kresa-fika render $SNABB -o $UT;; *) STOPP=$d $B/kresa-stopp render $SNABB -o $UT;; esac >$P/hg-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/hg-$d.log; exit 1; }; done
