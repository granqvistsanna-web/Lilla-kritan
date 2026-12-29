#!/bin/bash
# 132: tiderna, nallens tabeller och filmen → film/kapstaden-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-kapstaden.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-kapstaden.sh [snabb] [vagen-in-kapstaden parlhonan fyren klippgravlingen fika-kapstaden taffelberget slut-kapstaden]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 KVINNA=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-kapstaden parlhonan fyren klippgravlingen fika-kapstaden taffelberget slut-kapstaden}"
# renderar med programmen som de är. De byggs bara så här: bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh b
for b in kresa-stopp-b kresa-fika-b; do [ -x "$B/$b" ] || { echo "FEL: $b är inte byggt (bygg-resor.sh b)"; exit 1; }; done
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
for s in fyren taffelberget; do STOPP=$s TIDER=1 KAMERA=$P/kamera $B/kresa-stopp-b frame 0s --scale 0.1 -o $T >>$T/logg 2>&1; done
for d in parlhonan:parlhona fyren:fyr klippgravlingen:klippgravling taffelberget:berg; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/kapstaden-${d%:*}.txt; done
for u in fyr berg; do cp $P/kamera-$u-ute.txt $P/kapstaden-$u-ute.txt; done
STOPP=slut-kapstaden TIDER=$P $B/kresa-stopp-b timeline >/dev/null 2>&1; PLATS=kapstaden TIDER=$P $B/kresa-fika-b timeline >/dev/null 2>&1
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-kapstaden':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/kapstaden_vag.rs').read())[1]),'slut-kapstaden':lambda:json.load(open('plattor/slut-kapstaden.json'))['slut'],'fika-kapstaden':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-kapstaden-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/kapstaden-{n}.txt').read())[1]))*30)+2)
P
}
for d in $D; do python3 nalle-tabell.py $d plattor/kapstaden-tabell-$d.txt $(rutor $d) lagg-pa-kapstaden.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/kapstaden-tabell-$d.txt; unset GLID; [ $d = vagen-in-kapstaden ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/kapstaden-$d${SNABB:+-snabb}.mp4
  case $d in fika-kapstaden) PLATS=kapstaden $B/kresa-fika-b render $SNABB -o $UT;; *) STOPP=$d $B/kresa-stopp-b render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
