#!/bin/bash
# 123: tiderna, nallens tabeller och filmen → film/mada-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-mada.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-mada.sh [snabb] [vagen-in-madagaskar lemuren flamingon geckon fika-madagaskar kameleonten slut-madagaskar]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-madagaskar lemuren flamingon geckon fika-madagaskar kameleonten slut-madagaskar}"
[ -n "$BYGGT" ] || bash ../bygg-resor.sh a   # BYGGT=1: rendera med binärerna som de är
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
STOPP=lemuren TIDER=1 KAMERA=$P/kamera $B/kresa-stopp frame 0s --scale 0.1 -o $T >$T/logg 2>&1
for d in lemuren:lemur flamingon:flamingo geckon:gecko kameleonten:kameleont; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/mada-${d%:*}.txt; done
STOPP=slut-madagaskar TIDER=$P $B/kresa-stopp timeline >/dev/null 2>&1; PLATS=madagaskar TIDER=$P $B/kresa-fika timeline >/dev/null 2>&1
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-madagaskar':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/mada.rs').read())[1]),'slut-madagaskar':lambda:json.load(open('plattor/slut-madagaskar.json'))['slut'],'fika-madagaskar':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-madagaskar-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/mada-{n}.txt').read())[1]))*30)+2)
P
}
for d in $D; do python3 nalle-tabell.py $d plattor/mada-tabell-$d.txt $(rutor $d) lagg-pa-mada.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/mada-tabell-$d.txt; unset GLID; [ $d = vagen-in-madagaskar ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/mada-$d${SNABB:+-snabb}.mp4
  case $d in fika-madagaskar) PLATS=madagaskar $B/kresa-fika render $SNABB -o $UT;; *) STOPP=$d $B/kresa-stopp render $SNABB -o $UT;; esac >$P/md-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/md-$d.log; exit 1; }; done
