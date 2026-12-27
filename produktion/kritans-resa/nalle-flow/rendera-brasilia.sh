#!/bin/bash
# 131: tiderna, nallens tabeller och filmen → film/brasilia-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-brasilia.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-brasilia.sh [snabb] [vagen-in-brasilia tukanen katedralen trebagsbron fika-brasilia kapybaran slut-brasilia]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-brasilia tukanen katedralen trebagsbron fika-brasilia kapybaran slut-brasilia}"
[ -n "$BYGGT" ] || { (cd ../stopp; cargo build --release -q 2>/dev/null); (cd fika; cargo build --release -q 2>/dev/null); }   # BYGGT=1: rendera med binärerna som de är (varje bygge tar 3–7 GB disk)
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
for d in tukanen:tukan katedralen:katedral trebagsbron:bro kapybaran:kapybara; do STOPP=${d%:*} TIDER=1 KAMERA=$P/kamera-brasilia $B/kresa-stopp frame 0s --scale 0.1 -o $T >$T/logg 2>&1; grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/brasilia-${d%:*}.txt; done
STOPP=slut-brasilia TIDER=$P $B/kresa-stopp timeline >/dev/null 2>&1; PLATS=brasilia TIDER=$P $B/kresa-fika timeline >/dev/null 2>&1
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-brasilia':lambda:16.8,'slut-brasilia':lambda:json.load(open('plattor/slut-brasilia.json'))['slut'],'fika-brasilia':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-brasilia-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/brasilia-{n}.txt').read())[1]))*30)+2)
P
}
for d in $D; do python3 nalle-tabell.py $d plattor/brasilia-tabell-$d.txt $(rutor $d) lagg-pa-brasilia.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/brasilia-tabell-$d.txt; unset GLID; [ $d = vagen-in-brasilia ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/brasilia-$d${SNABB:+-snabb}.mp4
  case $d in fika-brasilia) PLATS=brasilia $B/kresa-fika render $SNABB -o $UT;; *) STOPP=$d $B/kresa-stopp render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
