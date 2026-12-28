#!/bin/bash
# 128: tiderna, nallens tabeller och filmen → film/berlin-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-berlin.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-berlin.sh [snabb] [vagen-in-berlin sparven sparvagnen vildsvinet fika-berlin stenbjornen slut-berlin]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 KVINNA=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-berlin sparven sparvagnen vildsvinet fika-berlin stenbjornen slut-berlin}"
[ -n "$BYGGT" ] || { (cd ../stopp; cargo build --release -q 2>/dev/null); (cd fika; cargo build --release -q 2>/dev/null); }   # BYGGT=1: rendera med binärerna som de är (varje bygge tar 3–7 GB disk)
# kresa-stopp är så stort (2,09 GB, bygge 4 27/12) att det ibland krockar med macOS systembibliotek och kraschar direkt vid starten (kod 134): starta om då
om() { local k n; for n in $(seq 30); do k=0; "$@" || k=$?; [ $k = 134 ] || return $k; done; return 134; }
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
STOPP=stenbjornen TIDER=1 KAMERA=$P/kamera om $B/kresa-stopp frame 0s --scale 0.1 -o $T >$T/logg 2>&1
for d in sparven:sparv sparvagnen:sparvagn vildsvinet:vildsvin stenbjornen:stenbjorn; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/berlin-${d%:*}.txt; done
STOPP=slut-berlin TIDER=$P om $B/kresa-stopp timeline >/dev/null 2>&1
case "$D" in *fika*) PLATS=berlin TIDER=$P om $B/kresa-fika timeline >/dev/null 2>&1;; esac   # fikans tider ligger kvar när den inte renderas
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-berlin':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/berlin_vag.rs').read())[1]),'slut-berlin':lambda:json.load(open('plattor/slut-berlin.json'))['slut'],'fika-berlin':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-berlin-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/berlin-{n}.txt').read())[1]))*30)+2)
P
}
for d in $D; do python3 nalle-tabell.py $d plattor/berlin-tabell-$d.txt $(rutor $d) lagg-pa-berlin.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/berlin-tabell-$d.txt; unset GLID; [ $d = vagen-in-berlin ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/berlin-$d${SNABB:+-snabb}.mp4
  case $d in fika-berlin) PLATS=berlin om $B/kresa-fika render $SNABB -o $UT;; *) STOPP=$d om $B/kresa-stopp render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
