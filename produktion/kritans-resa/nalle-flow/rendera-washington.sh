#!/bin/bash
# 130: tiderna, nallens tabeller och filmen → film/washington-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-washington.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-washington.sh [snabb] [vagen-in-washington tvattbjornen vitahuset gasen fika-washington washingtontornet slut-washington]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 KVINNA=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-washington tvattbjornen vitahuset gasen fika-washington washingtontornet slut-washington}"
[ -x "$B/kresa-stopp-b" ] && [ -x "$B/kresa-fika-b" ] || { echo "bygg först: bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh b"; exit 1; }   # 130–132 har egna program (../media-b.sh)
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
STOPP=washingtontornet TIDER=1 KAMERA=$P/washington-kamera $B/kresa-stopp-b frame 0s --scale 0.1 -o $T >$T/logg 2>&1
for d in tvattbjornen:tvatt vitahuset:hus gasen:gas washingtontornet:torn; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/washington-${d%:*}.txt; done
STOPP=vitahuset KAMERA=$P/washington-kamera $B/kresa-stopp-b frame 0s --scale 0.1 -o $T >/dev/null 2>&1      # husets klipp utifrån
for d in hus torn; do cp $P/washington-kamera-$d-ute.txt $P/washington-$d-ute.txt; done
STOPP=slut-washington TIDER=$P $B/kresa-stopp-b timeline >/dev/null 2>&1; PLATS=washington TIDER=$P $B/kresa-fika-b timeline >/dev/null 2>&1
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-washington':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/washington_vag.rs').read())[1]),'slut-washington':lambda:json.load(open('plattor/slut-washington.json'))['slut'],'fika-washington':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-washington-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/washington-{n}.txt').read())[1]))*30)+2)
P
}
for d in $D; do python3 nalle-tabell.py $d plattor/washington-tabell-$d.txt $(rutor $d) lagg-pa-washington.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/washington-tabell-$d.txt; unset GLID; [ $d = vagen-in-washington ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/washington-$d${SNABB:+-snabb}.mp4
  case $d in fika-washington) PLATS=washington $B/kresa-fika-b render $SNABB -o $UT;; *) STOPP=$d $B/kresa-stopp-b render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
