#!/bin/bash
# 141: tiderna, nallens tabeller och filmen → film/polen-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-polen.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-polen.sh [snabb] [vagen-in-polen storken malade-huset visenten fika-polen draken slut-polen]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 KVINNA=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-polen storken malade-huset visenten fika-polen draken slut-polen}"
# renderar med programmen som de är. De byggs bara så här: bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh c
for b in kresa-stopp-c kresa-fika-c; do [ -x "$B/$b" ] || { echo "FEL: $b är inte byggt (bygg-resor.sh c)"; exit 1; }; done
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
for s in malade-huset draken; do STOPP=$s TIDER=1 KAMERA=$P/kamera $B/kresa-stopp-c frame 0s --scale 0.1 -o $T >>$T/logg 2>&1; done
for d in storken:stork malade-huset:malat-hus visenten:visent draken:drake; do grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/polen-${d%:*}.txt; done
for d in hus drake; do cp $P/kamera-$d-ute.txt $P/polen-$d-ute.txt; done
STOPP=slut-polen TIDER=$P $B/kresa-stopp-c timeline >/dev/null 2>&1
case " $D " in *" fika-polen "*) PLATS=polen TIDER=$P $B/kresa-fika-c timeline >/dev/null 2>&1 || { echo 'FEL: fikans tider, kör PLATS=polen kresa-fika-c timeline (FIKA i polen_vag.rs?)'; exit 1; };; esac
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-polen':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/polen_vag.rs').read())[1]),'slut-polen':lambda:json.load(open('plattor/slut-polen.json'))['slut'],'fika-polen':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-polen-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/polen-{n}.txt').read())[1]))*30)+2)
P
}
# introt för sig, alltid i full storlek: bash rendera-polen.sh intro
[ "$D" = intro ] && { PLATS=polen $B/kresa-intro render -o film/intro-polen.mp4 >$P/pa-intro-polen.log 2>&1 && echo "introt klart" || { echo "FEL intro"; tail -5 $P/pa-intro-polen.log; exit 1; }; exit; }
for d in $D; do python3 nalle-tabell.py $d plattor/polen-tabell-$d.txt $(rutor $d) lagg-pa-polen.py; done
[ -n "$TIDER_BARA" ] && exit
for d in $D; do export NALLE_TABELL=$P/polen-tabell-$d.txt; unset GLID; [ $d = vagen-in-polen ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/polen-$d${SNABB:+-snabb}.mp4
  case $d in fika-polen) PLATS=polen $B/kresa-fika-c render $SNABB -o $T/fika.mp4 && python3 fika_polen_kort.py $T/fika.mp4 $UT;; *) STOPP=$d $B/kresa-stopp-c render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
