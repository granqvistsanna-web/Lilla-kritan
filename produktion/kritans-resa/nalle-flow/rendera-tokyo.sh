#!/bin/bash
# 129: tiderna, nallens tabeller och filmen → film/tokyo-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-tokyo.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-tokyo.sh [snabb] [vagen-in-tokyo karpen taget glasogonfageln fika-tokyo korsbarstraden slut-tokyo]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-tokyo karpen taget glasogonfageln fika-tokyo korsbarstraden slut-tokyo}"
[ -n "$BYGGT" ] || { (cd ../stopp; cargo build --release -q 2>/dev/null); (cd fika; cargo build --release -q 2>/dev/null); }   # BYGGT=1: rendera med binärerna som de är (varje bygge tar 3–7 GB disk)
# programmen är 2 GB och krockar ibland med macOS bibliotek vid start (kod 134, före första bilden): kör om, högst 15 gånger
om() { local i r; for i in $(seq 15); do r=0; "$@" || r=$?; [ $r = 134 ] || return $r; done; return 134; }
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
STOPP=korsbarstraden TIDER=1 KAMERA=$P/kamera om $B/kresa-stopp frame 0s --scale 0.1 -o $T >$T/logg 2>&1
for d in karpen:karp taget:tag glasogonfageln:fagel korsbarstraden:trad; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/tokyo-${d%:*}.txt; done
cp $P/kamera-trad-ute.txt $P/tokyo-trad-ute.txt
STOPP=slut-tokyo TIDER=$P om $B/kresa-stopp timeline >/dev/null 2>&1; PLATS=tokyo TIDER=$P om $B/kresa-fika timeline >/dev/null 2>&1
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-tokyo':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/tokyo_vag.rs').read())[1]),'slut-tokyo':lambda:json.load(open('plattor/slut-tokyo.json'))['slut'],'fika-tokyo':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-tokyo-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/tokyo-{n}.txt').read())[1]))*30)+2)
P
}
for d in $D; do python3 nalle-tabell.py $d plattor/tokyo-tabell-$d.txt $(rutor $d) lagg-pa-tokyo.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/tokyo-tabell-$d.txt; unset GLID; [ $d = vagen-in-tokyo ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/tokyo-$d${SNABB:+-snabb}.mp4
  case $d in fika-tokyo) PLATS=tokyo om $B/kresa-fika render $SNABB -o $UT;; *) STOPP=$d om $B/kresa-stopp render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
