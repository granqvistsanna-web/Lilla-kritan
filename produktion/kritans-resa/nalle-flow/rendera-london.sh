#!/bin/bash
# 134: tiderna, nallens tabeller och filmen → film/london-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-london.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-london.sh [snabb] [vagen-in-london korpen roda-bussen pelikanen fika-london klocktornet slut-london]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 KVINNA=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-london korpen roda-bussen pelikanen fika-london klocktornet slut-london}"
# renderar med programmen som de är. De byggs bara så här: bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh c
for b in kresa-stopp-c kresa-fika-c; do [ -x "$B/$b" ] || { echo "FEL: $b är inte byggt (bygg-resor.sh c)"; exit 1; }; done
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
for s in roda-bussen klocktornet; do STOPP=$s TIDER=1 KAMERA=$P/kamera $B/kresa-stopp-c frame 0s --scale 0.1 -o $T >>$T/logg 2>&1; done
for d in korpen:korp roda-bussen:rod-buss pelikanen:pelikan klocktornet:klocktorn; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/london-${d%:*}.txt; done
cp $P/kamera-torn-ute.txt $P/london-torn-ute.txt
STOPP=slut-london TIDER=$P $B/kresa-stopp-c timeline >/dev/null 2>&1
case " $D " in *" fika-london "*) PLATS=london TIDER=$P $B/kresa-fika-c timeline >/dev/null 2>&1 || { echo 'FEL: fikans tider, kör PLATS=london kresa-fika-c timeline (FIKA i london_vag.rs?)'; exit 1; };; esac
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-london':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/london_vag.rs').read())[1]),'slut-london':lambda:json.load(open('plattor/slut-london.json'))['slut'],'fika-london':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-london-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/london-{n}.txt').read())[1]))*30)+2)
P
}
# introt för sig, alltid i full storlek: bash rendera-london.sh intro
[ "$D" = intro ] && { PLATS=london $B/kresa-intro render -o film/intro-london.mp4 >$P/pa-intro-london.log 2>&1 && echo "introt klart" || { echo "FEL intro"; tail -5 $P/pa-intro-london.log; exit 1; }; exit; }
for d in $D; do python3 nalle-tabell.py $d plattor/london-tabell-$d.txt $(rutor $d) lagg-pa-london.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/london-tabell-$d.txt; unset GLID; [ $d = vagen-in-london ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/london-$d${SNABB:+-snabb}.mp4
  case $d in fika-london) PLATS=london $B/kresa-fika-c render $SNABB -o $UT;; *) STOPP=$d $B/kresa-stopp-c render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
