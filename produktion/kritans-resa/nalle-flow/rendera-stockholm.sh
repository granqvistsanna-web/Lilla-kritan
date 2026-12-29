#!/bin/bash
# 127: tiderna, nallens tabeller och filmen → film/stockholm-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-stockholm.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-stockholm.sh [snabb] [vagen-in-stockholm koltrasten globen bavern fika-stockholm farjan slut-stockholm]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 KVINNA=1 EN_KONTEXT=1 UTAN_NALLE=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-stockholm koltrasten globen bavern fika-stockholm farjan slut-stockholm}"
[ -n "$BYGGT" ] || { bash ../bygg-resor.sh a; }   # BYGGT=1: rendera med binärerna som de är (varje bygge tar 3–7 GB disk)
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
STOPP=farjan TIDER=1 KAMERA=$P/kamera $B/kresa-stopp frame 0s --scale 0.1 -o $T >$T/logg 2>&1
for d in koltrasten:koltrast globen:globen bavern:baver farjan:farja; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/stockholm-${d%:*}.txt; done
cp $P/kamera-farja-ute.txt $P/stockholm-farja-ute.txt
STOPP=slut-stockholm TIDER=$P $B/kresa-stopp timeline >/dev/null 2>&1; PLATS=stockholm TIDER=$P $B/kresa-fika timeline >/dev/null 2>&1
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-stockholm':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/stockholm_vag.rs').read())[1]),'slut-stockholm':lambda:json.load(open('plattor/slut-stockholm.json'))['slut'],'fika-stockholm':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-stockholm-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/stockholm-{n}.txt').read())[1]))*30)+2)
P
}
for d in $D; do python3 nalle-tabell.py $d plattor/stockholm-tabell-$d.txt $(rutor $d) lagg-pa-stockholm.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/stockholm-tabell-$d.txt; unset GLID; [ $d = vagen-in-stockholm ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/stockholm-$d${SNABB:+-snabb}.mp4
  case $d in fika-stockholm) PLATS=stockholm $B/kresa-fika render $SNABB -o $UT;; *) STOPP=$d $B/kresa-stopp render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
