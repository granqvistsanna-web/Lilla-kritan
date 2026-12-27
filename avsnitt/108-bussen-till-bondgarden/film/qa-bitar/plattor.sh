#!/bin/bash
# 108 QA 26/12: nya plattor utan nalle för de rättade delarna, var och en renderad två gånger (b = kontroll mot enstaka trasiga rutor).
#   bash verktyg/rendera-plats.sh bash avsnitt/108-bussen-till-bondgarden/film/qa-bitar/plattor.sh [kon honan fika lamm-ute lamm-b slut]
# Hoppar över det som redan har en .klar. De gamla plattorna ligger i nalle-flow/film/aldre-108-24dec/plattor/.
export PATH="$HOME/.cargo/bin:$PATH"; G=$(cd "$(dirname "$0")/../../../../produktion/kritans-resa/nalle-flow/gard" && pwd); cd "$G"; P=$G/../plattor; Q=$G/../film/qa108; mkdir -p $Q
r() { ut=$1; shift; [ -f $Q/$(basename $ut).klar ] && return; rm -f "$ut"; "$@" bash ./kor.sh render -o $ut >$Q/$(basename $ut).log 2>&1 && touch $Q/$(basename $ut).klar && echo "$(basename $ut) klar $(date +%T)" || echo "FEL $(basename $ut)"; }
for d in ${@:-kon honan fika lamm-ute lamm-b slut}; do case $d in
  lamm-ute|slut) L=$P/lage-gard-$d.txt; [ -f $Q/gard-$d-1.mp4.klar ] || rm -f $L
    r $P/lager/gard-$d-1.mp4 env GLID=1 DEL=$d UTAN_NALLE=1 NALLE_LAGE=$L TIDER=$P; sort -n -u -o $L $L
    for m in svart vitt; do r $P/lager/gard-$d-$m.mp4 env GLID=1 DEL=$d UTAN_NALLE=$m; done
    r $Q/b-$d.mp4 env GLID=1 DEL=$d UTAN_NALLE=1 ;;
  *) r $P/gard-$d-utan-nalle.mp4 env DEL=$d UTAN_NALLE=1 TIDER=$P; r $Q/b-$d.mp4 env DEL=$d UTAN_NALLE=1 ;;
esac; done
grep -l "Compilation took longer" $Q/*.log && echo "OBS: figurer kan saknas" || echo "inga 'Compilation took longer'"
