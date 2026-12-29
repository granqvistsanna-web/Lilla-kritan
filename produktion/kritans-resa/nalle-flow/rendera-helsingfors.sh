#!/bin/bash
# 137: tiderna, nallens tabeller och filmen → film/helsingfors-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-helsingfors.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-helsingfors.sh [snabb] [vagen-in-helsingfors doppingen domkyrkan uttern fika-helsingfors isbrytaren slut-helsingfors]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 KVINNA=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-helsingfors doppingen domkyrkan uttern fika-helsingfors isbrytaren slut-helsingfors}"
# renderar med programmen som de är. De byggs bara så här: bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh c
for b in kresa-stopp-c kresa-fika-c; do [ -x "$B/$b" ] || { echo "FEL: $b är inte byggt (bygg-resor.sh c)"; exit 1; }; done
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
for s in domkyrkan isbrytaren; do STOPP=$s TIDER=1 KAMERA=$P/kamera $B/kresa-stopp-c frame 0s --scale 0.1 -o $T >>$T/logg 2>&1; done
for d in doppingen:dopping domkyrkan:kyrka uttern:utter isbrytaren:bat; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/helsingfors-${d%:*}.txt; done
for u in kyrka bat; do cp $P/kamera-$u-ute.txt $P/helsingfors-$u-ute.txt; done
STOPP=slut-helsingfors TIDER=$P $B/kresa-stopp-c timeline >/dev/null 2>&1; PLATS=helsingfors TIDER=$P $B/kresa-fika-c timeline >/dev/null 2>&1
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-helsingfors':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/helsingfors_vag.rs').read())[1]),'slut-helsingfors':lambda:json.load(open('plattor/slut-helsingfors.json'))['slut'],'fika-helsingfors':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-helsingfors-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/helsingfors-{n}.txt').read())[1]))*30)+2)
P
}
for d in $D; do python3 nalle-tabell.py $d plattor/helsingfors-tabell-$d.txt $(rutor $d) lagg-pa-helsingfors.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/helsingfors-tabell-$d.txt; unset GLID; [ $d = vagen-in-helsingfors ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/helsingfors-$d${SNABB:+-snabb}.mp4
  case $d in fika-helsingfors) PLATS=helsingfors $B/kresa-fika-c render $SNABB -o $UT;; *) STOPP=$d $B/kresa-stopp-c render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
