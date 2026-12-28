#!/bin/bash
# Natten 27–28/12: hela bondgårdsfilmerna med svag innerkant på djuren (Sanna 2026-12-27: "Yes, render all", "render farm vids during night").
#   bash produktion/qa/bondgarden/bitar/natt-innerkant.sh [075 076 …]   (--torr: skriver bara vad som skulle köras)
# Bokfilmerna i molnet samtidigt (datorn väntar bara), 077 i Rust här. → avsnitt/NNN-…/film/avsnitt-NNN-kant.mp4 och loggar i natt/. Skriver aldrig över en film.
# En film som redan har -kant.mp4 hoppas över, så skriptet kan köras igen. Laddar inte upp något.
cd "$(git rev-parse --show-toplevel)"; L=produktion/qa/bondgarden/bitar/natt; mkdir -p $L; export L
[ "$1" = --torr ] && { export TORR=1; shift; }
for f in mp4 -effekter.wav; do [ -s produktion/youtube/prenumerera/prenumerera${f/#mp4/.mp4} ] || { echo "saknas: prenumerera-kortet ($f)"; exit 1; }; done
en() {
  n=$1; E=$(ls -d avsnitt/$n-*); UT=$E/film/avsnitt-$n-kant.mp4; s=boken; [ $n = 093 ] && s=garden; [ $n = 098 ] && s=hagen
  [ -s $UT ] && { echo "$n finns"; return; }
  if [ -n "$TORR" ]; then echo "$n: $E/scener/$s → $UT"; [ $n = 077 ] || [ -f $E/scener/$s/index.html ] || echo "FEL $n: ingen scen"; return; fi
  if [ $n = 077 ]; then bash verktyg/rendera-plats.sh bash $E/fframes/film.sh || { echo "FEL 077 render"; return; }; export BOK=$PWD/$E/fframes/film/boken-fframes.mp4
    [ -s $E/scener/boken/boken-effekter.wav ] || node $E/scener/render.mjs $E/scener/boken --bara-ljud
  else bash verktyg/molnrender.sh $E/scener/$s --bitar 10 || { echo "FEL $n molnet"; return; }; fi
  bash verktyg/rendera-plats.sh bash $E/film/satt-ihop.sh film/avsnitt-$n-kant.mp4 || { rm -f $UT; echo "FEL $n ihop"; return; }
  python3 verktyg/qa-blixt.py $UT; bash verktyg/rendera-plats.sh bash verktyg/qa-film.sh $UT; echo "KLAR $n $(date +%T)"
}
for n in ${@:-076 077 075 080 090 093 098}; do en $n >$L/$n.log 2>&1 & [ -n "$TORR" ] || sleep 30; done; wait
tail -n 1 $L/*.log; ! grep -l '^FEL' $L/*.log
