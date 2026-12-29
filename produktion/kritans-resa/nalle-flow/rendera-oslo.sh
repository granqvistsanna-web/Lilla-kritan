#!/bin/bash
# 136: tiderna, nallens tabeller och filmen → film/oslo-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-oslo.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-oslo.sh [snabb] [vagen-in-oslo domherren skeppet radjuret fika-oslo hoppbacken slut-oslo]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-oslo domherren skeppet radjuret fika-oslo hoppbacken slut-oslo}"
# renderar med programmen som de är. De byggs bara så här: bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh c
for b in kresa-stopp-c kresa-fika-c; do [ -x "$B/$b" ] || { echo "FEL: $b är inte byggt (bygg-resor.sh c)"; exit 1; }; done
kor() { local i r; for i in 1 2 3 4 5 6 7 8; do r=0; "$@" || r=$?; [ $r -eq 134 ] || return $r; done; return 134; }   # dyld kraschar ibland vid starten: kör om
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
for s in skeppet hoppbacken; do STOPP=$s TIDER=1 KAMERA=$P/kamera kor $B/kresa-stopp-c frame 0s --scale 0.1 -o $T >>$T/logg 2>&1; done
for d in domherren:domherre skeppet:skepp radjuret:radjur hoppbacken:backe; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/oslo-${d%:*}.txt; done
for u in skepp backe; do cp $P/kamera-$u-ute.txt $P/oslo-$u-ute.txt; done
STOPP=slut-oslo TIDER=$P kor $B/kresa-stopp-c timeline >/dev/null 2>&1; PLATS=oslo TIDER=$P kor $B/kresa-fika-c timeline >/dev/null 2>&1
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-oslo':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/oslo_vag.rs').read())[1]),'slut-oslo':lambda:json.load(open('plattor/slut-oslo.json'))['slut'],'fika-oslo':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-oslo-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/oslo-{n}.txt').read())[1]))*30)+2)
P
}
case " $D " in *" intro "*) PLATS=oslo kor $B/kresa-intro render $SNABB -o film/intro-oslo.mp4 >plattor/pa-intro-oslo.log 2>&1 && echo "introt klart" || { echo "FEL intro"; tail -5 plattor/pa-intro-oslo.log; exit 1; }; D=$(echo " $D " | sed 's/ intro / /');; esac   # introt har samma filnamn i halv och hel storlek
for d in $D; do python3 nalle-tabell.py $d plattor/oslo-tabell-$d.txt $(rutor $d) lagg-pa-oslo.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/oslo-tabell-$d.txt; unset GLID; [ $d = vagen-in-oslo ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/oslo-$d${SNABB:+-snabb}.mp4
  case $d in fika-oslo) PLATS=oslo kor $B/kresa-fika-c render $SNABB -o $UT;; *) STOPP=$d kor $B/kresa-stopp-c render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
