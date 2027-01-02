#!/bin/bash
# 138: tiderna, nallens tabeller och filmen → film/australien-<del>.mp4 (bara bild). Som rendera-polen.sh. Nallen ritas i samma rendering (NALLE_TABELL).
#   bash rendera-australien.sh tider                                    tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-australien.sh [snabb] [vagen-in-australien koalan sjon nabbdjuret fika-australien kangurun slut-australien]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 KVINNA=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-australien koalan sjon nabbdjuret fika-australien kangurun slut-australien}"
# renderar med programmen som de är. De byggs bara så här: bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh d
for b in kresa-stopp-d kresa-fika-d; do [ -x "$B/$b" ] || { echo "FEL: $b är inte byggt (bygg-resor.sh d)"; exit 1; }; done
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
STOPP=sjon TIDER=1 KAMERA=$P/kamera $B/kresa-stopp-d frame 0s --scale 0.1 -o $T >$T/logg 2>&1 || { tail -5 $T/logg; exit 1; }
for d in koalan:koala sjon:rosa-sjo nabbdjuret:nabbdjur kangurun:kanguru; do grep -m1 "^${d#*:} vem" $T/logg > $P/australien-${d%:*}.txt; done; cp $P/kamera-sjo-ute.txt $P/australien-sjo-ute.txt
STOPP=slut-australien TIDER=$P $B/kresa-stopp-d timeline >/dev/null 2>&1
case " $D " in *" fika-australien "*) PLATS=australien TIDER=$P $B/kresa-fika-d timeline >/dev/null 2>&1 || { echo 'FEL: fikans tider, kör PLATS=australien kresa-fika-d timeline (FIKA i australien_vag.rs?)'; exit 1; };; esac
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-australien':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/australien_vag.rs').read())[1]),'slut-australien':lambda:json.load(open('plattor/slut-australien.json'))['slut'],'fika-australien':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-australien-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/australien-{n}.txt').read())[1]))*30)+2)
P
}
# introt för sig, alltid i full storlek: bash rendera-australien.sh intro
[ "$D" = intro ] && { PLATS=australien $B/kresa-intro render -o film/intro-australien.mp4 >$P/pa-intro-australien.log 2>&1 && echo "introt klart" || { echo "FEL intro"; tail -5 $P/pa-intro-australien.log; exit 1; }; exit; }
for d in $D; do python3 nalle-tabell.py $d plattor/australien-tabell-$d.txt $(rutor $d) lagg-pa-australien.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/australien-tabell-$d.txt; unset GLID; [ $d = vagen-in-australien ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/australien-$d${SNABB:+-snabb}.mp4
  case $d in fika-australien) PLATS=australien $B/kresa-fika-d render $SNABB -o $UT;; *) STOPP=$d $B/kresa-stopp-d render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
