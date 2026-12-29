#!/bin/bash
# 131: tiderna, nallens tabeller och filmen → film/brasilia-<del>.mp4 (bara bild). Nallen ritas i samma rendering (NALLE_TABELL), så delarna renderas en gång.
#   bash rendera-brasilia.sh tider                                         tiderna och tabellerna (snabbt, före stillbilder)
#   bash ../../../verktyg/rendera-plats.sh bash rendera-brasilia.sh [snabb] [vagen-in-brasilia tukanen katedralen trebagsbron fika-brasilia kapybaran slut-brasilia]
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor GULKRITA=1 EN_KONTEXT=1 UTAN_NALLE=1 KVINNA=1 B=$PWD/../../../target-rust/release PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH="$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib"; mkdir -p film
SNABB=; [ "$1" = snabb ] && { SNABB="--scale 0.5"; shift; }; TIDER_BARA=; [ "$1" = tider ] && { TIDER_BARA=1; shift; }
D="${*:-vagen-in-brasilia tukanen katedralen trebagsbron fika-brasilia kapybaran slut-brasilia}"
V=-b; [ -x $B/kresa-stopp-b ] && [ -x $B/kresa-fika-b ] || { echo "FEL: kresa-stopp-b eller kresa-fika-b är inte byggt"; exit 1; }   # 130–132 byggs bara med ../bygg-resor.sh b, aldrig härifrån
kor() { local i r; for i in 1 2 3 4 5 6 7 8; do r=0; "$@" || r=$?; [ $r -eq 134 ] || return $r; done; return 134; }   # dyld kraschar ibland vid starten när programmet är över 2 GB (27/12): kör om
T=$(mktemp -d); trap 'rm -r "$T"' EXIT
for d in tukanen:tukan katedralen:katedral trebagsbron:bro kapybaran:kapybara; do STOPP=${d%:*} TIDER=1 KAMERA=$P/kamera-brasilia kor $B/kresa-stopp$V frame 0s --scale 0.1 -o $T >$T/logg 2>&1; grep -m1 "^${d#*:}[: ].*vem" $T/logg > $P/brasilia-${d%:*}.txt; done
STOPP=slut-brasilia TIDER=$P kor $B/kresa-stopp$V timeline >/dev/null 2>&1; PLATS=brasilia TIDER=$P kor $B/kresa-fika$V timeline >/dev/null 2>&1
rutor() { python3 - $1 <<'P'
import re,sys,json; n=sys.argv[1]
s={'vagen-in-brasilia':lambda:14.6+float(re.search(r'VILA: f64 = ([\d.]+)',open('../stopp/src/brasilia_vag.rs').read())[1]),'slut-brasilia':lambda:json.load(open('plattor/slut-brasilia.json'))['slut'],'fika-brasilia':lambda:float(re.search(r'^slut ([\d.]+)',open('plattor/fika-brasilia-tider.txt').read(),re.M)[1])}
print(round((s[n]() if n in s else float(re.search(r' slut ([\d.]+)',open(f'plattor/brasilia-{n}.txt').read())[1]))*30)+2)
P
}
case " $D " in *" intro "*) PLATS=brasilia kor $B/kresa-intro render $SNABB -o film/intro-brasilia.mp4 >plattor/pa-intro-brasilia.log 2>&1 && echo "introt klart" || { echo "FEL intro"; tail -5 plattor/pa-intro-brasilia.log; exit 1; }; D=$(echo " $D " | sed 's/ intro / /');; esac   # introt har samma filnamn i halv och hel storlek
for d in $D; do python3 nalle-tabell.py $d plattor/brasilia-tabell-$d.txt $(rutor $d) lagg-pa-brasilia.py; done
[ -n "$TIDER_BARA" ] && { [ -f plattor/brasilia-prov ] || exit 0; D=$(cat plattor/brasilia-prov); rm plattor/brasilia-prov; SNABB="--scale 0.5"; }   # brasilia-prov: delar som ska provas i samma jobb
for d in $D; do export NALLE_TABELL=$P/brasilia-tabell-$d.txt; unset GLID; [ $d = vagen-in-brasilia ] && export GLID=1      # GLID gömmer nallen efter 9,8 s i alla andra delar
  UT=film/brasilia-$d${SNABB:+-snabb}.mp4
  case $d in fika-brasilia) PLATS=brasilia kor $B/kresa-fika$V render $SNABB -o $UT;; *) STOPP=$d kor $B/kresa-stopp$V render $SNABB -o $UT;; esac >$P/pa-$d.log 2>&1 && echo "$d klar $(date +%T)" || { echo "FEL $d"; tail -5 $P/pa-$d.log; exit 1; }; done
