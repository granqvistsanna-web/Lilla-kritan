#!/bin/bash
# Scenprov för manus 5: en stillbild per kameraläge (A–F) i platt lagerstil, ur utkast 5:s figurer och tidslinje (src/scenprov.rs).
# Kör: bash verktyg/rendera-plats.sh bash avsnitt/101-var-ar-mamma/utkast-5/scenprov.sh [a b c …]
# Varje rad: namn, SCEN, tid (s), SCEN_KAM (zoom, kamerahöjd, mål x y z), SCEN_FIG, övriga flaggor
cd "$(dirname "$0")"; UT=${UT:-../film/scenprov}; mkdir -p $UT; BIN=../../../target-rust/release/var-ar-mamma101-u5
en() { # namn scen tid kam fig extra…
  local n=$1 s=$2 t=$3 k=$4 f=$5; shift 5
  [ -n "$VILKA" ] && ! echo " $VILKA " | grep -q " $s " && return
  local d=$(mktemp -d)
  env SCEN=$s SCEN_KAM=$k ${f:+SCEN_FIG=$f} "$@" $BIN frame ${t}s -o $d >/dev/null 2>&1 || echo "fel: $n"
  mv $d/*.png $UT/$n.png && echo "$n"; rm -rf $d
}
VILKA="$*"
# AKVARELL=1: samma sju bilder på Sannas akvarellbilder (src/scenprov.rs, akvarell-klipp.py), till ../film/scenprov/akvarell/
if [ -n "$AKVARELL" ]; then
  [ "$UT" = ../film/scenprov ] && UT=../film/scenprov/akvarell && mkdir -p $UT
  en a-dalen            a  1.0   1,2.42,7.8,60,0             ''
  en b-dinon-nara       b  86.0  6.5,0.6,0,0.2,-0.05,-6      2
  en c-vid-busken       c  86.0  2.6,0.8,0,0.2,1.3,-6        2 SCEN_BUSKE=1.4,-1.2,1.5 SCEN_AKV=492
  en d-mamma-uppe       d  38.0  2.9,2.42,0,0.25,0.6         0 SCEN_TRAD=5.4,6.6,5.6 SCEN_AKV=1231
  en e-ormbunkskanten   e  108.0 1.5,0.8,0,1.3,0.6           2 SCEN_VAGG=1,3.4,-2.3,5.5,0 SCEN_TRAD=3.2,-60,5
  en e2-familjen-bakom  e2 58.0  1.7,0.9,2.5,1.5,5.4         '' SCEN_AKV=1040 SCEN_VAGG=1,6.5,0.5,5.5,0,4,0.6,4.4,1.5,0,5,3.2,10.6,1.9,0 SCEN_TRAD=5,-60,5
  en f-marken           f  1.0   1,2.42,7.8,60,0             ''
  exit
fi
en a-dalen            a  1.0   1,2.42,7.8,60,0             ''
en b-dinon-nara       b  86.0  6.5,0.6,0,0.2,-0.05,-6      2
en c-vid-busken       c  86.0  3.2,0.8,0,0.15,1.0,-6       2 SCEN_BUSKE=1.1,-1.7
en d-mamma-uppe       d  38.0  2.9,2.42,0,0.25,0.6         0
en e-ormbunkskanten   e  108.0 1.5,0.8,0,1.3,0.6           2 SCEN_ORM3D=1.7
en e2-familjen-bakom  e2 58.0  1.7,0.9,2.5,1.5,5.4         ''
en f-marken           f  1.0   1,2.42,7.8,60,0             ''
