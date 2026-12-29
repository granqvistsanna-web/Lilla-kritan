#!/bin/bash
# 124: tiderna, nallens tabeller och filmen → film/paris-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-paris.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-paris.sh [snabb] [vagen-in-paris duvan katten karusellen fika-paris tornet slut-paris]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 KVINNA=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-paris duvan katten karusellen fika-paris tornet slut-paris}"
[ -n "$BYGGT" ] || { bash ../bygg-resor.sh a; }   # BYGGT=1: rendera med binärerna som de är (varje bygge tar 3–7 GB disk)
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
STOPP=tornet TIDER=1 KAMERA=$P/kamera $B/kresa-stopp frame 0s --scale 0.1 -o $T >$T/logg 2>&1
for d in duvan:duva katten:katt karusellen:karusell tornet:torn; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/paris-${d%:*}.txt; done
cp $P/kamera-torn-ute.txt $P/paris-torn-ute.txt
STOPP=slut-paris TIDER=$P $B/kresa-stopp timeline >/dev/null 2>&1; PLATS=paris TIDER=$P $B/kresa-fika timeline >/dev/null 2>&1
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-paris':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/paris_vag.rs').read())[1]),'slut-paris':lambda:json.load(open('plattor/slut-paris.json'))['slut'],'fika-paris':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-paris-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/paris-{n}.txt').read())[1]))*30)+2)
P
}
for d in $D; do python3 nalle-tabell.py $d plattor/paris-tabell-$d.txt $(rutor $d) lagg-pa-paris.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/paris-tabell-$d.txt; unset GLID; [ $d = vagen-in-paris ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/paris-$d${SNABB:+-snabb}.mp4
  case $d in fika-paris) PLATS=paris $B/kresa-fika render $SNABB -o $UT;; *) STOPP=$d $B/kresa-stopp render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
