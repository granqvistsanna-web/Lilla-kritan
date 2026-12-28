#!/bin/bash
# Språkversionerna av bondgårdsfilmerna med svag innerkant, efter de svenska (natt-innerkant.sh). Sanna 2026-12-27 till managern: "Ja, rendera om de engelska, tyska och polska
# bondgårdsfilmerna med den svagare vita kanten också".
#   bash produktion/qa/bondgarden/bitar/natt-sprak.sh [075-en 090-de …]   (--torr: skriver bara vad som skulle köras)
# → avsnitt/NNN-…/film/avsnitt-NNN-<språk>-kant.mp4, loggar i natt/. Finns filen hoppas filmen över. 075, 076, 077 och 080 på de och pl är redan live och inte med.
cd "$(git rev-parse --show-toplevel)"; L=produktion/qa/bondgarden/bitar/natt; mkdir -p $L; export PATH="$HOME/.cargo/bin:$PATH"
TORR=; [ "$1" = --torr ] && { TORR=1; shift; }
bok077() {   # som avsnitt/077-…/fframes/film.sh, med egna lägen (data-en) och samma program
  l=$1; F=$PWD/avsnitt/077-leoparden-mjolkar-kon-i-boken/fframes; R=$PWD/target-rust/release; mkdir -p $F/film/varm-$l; export LK_DATA=$F/data-$l
  export DYLD_FALLBACK_LIBRARY_PATH="$R:$R/deps:$(rustc --print sysroot)/lib"; FEL='Compilation took longer|Shader compilation error'
  node produktion/fframes-bok/exportera-lagen.mjs avsnitt/077-leoparden-mjolkar-kon-i-boken/scener/boken $F/data-$l --fraga $l || return 1
  for i in 1 2 3; do (cd $F && $R/bok077 frame 0.5s,6s,58.5s,66.3s,104s,121s,152s,203s,241s,258s -o film/varm-$l) >$F/film/varm-$l.log 2>&1; grep -qE "$FEL" $F/film/varm-$l.log || break; done
  (cd $F && $R/bok077 render -o film/boken-fframes-$l.mp4) >$F/film/render-$l.log 2>&1 || return 1
  ! grep -qE "$FEL" $F/film/render-$l.log && rm -rf $F/data-$l
}
en() {
  n=${1%-*}; l=${1#*-}; E=$(ls -d avsnitt/$n-*); UT=$E/film/avsnitt-$n-$l-kant.mp4; s=boken; [ $n = 093 ] && s=garden; [ $n = 098 ] && s=hagen
  [ -s $UT ] && { echo "$1 finns"; return; }
  [ -s produktion/youtube/prenumerera/prenumerera-$l.mp4 ] && [ -s produktion/youtube/prenumerera/prenumerera-$l-effekter.wav ] || { echo "FEL $1: prenumerera-kortet saknas"; return; }
  [ -n "$TORR" ] && { [ -f $E/scener/$s/index.html ] && echo "$1: $E/scener/$s --$l → $UT" || echo "FEL $1: ingen scen"; return; }
  [ "$(df -g /System/Volumes/Data | awk 'NR==2{print $4}')" -ge 20 ] || { echo "FEL $1: under 20 GB ledigt"; return; }
  if [ $n = 077 ]; then
    until grep -qE '^(KLAR|FEL|UNDERKÄND)' $L/077.log && ! pgrep -f 'rendera-hagen.sh|satt-ihop-hagen.sh' >/dev/null; do sleep 60; done     # sist av de lokala: 077, 122, 077-en
    grep -q '^KLAR' $L/077.log || { echo "FEL $1: svenska 077 är inte klar"; return; }
    export -f bok077; bash verktyg/rendera-plats.sh bash -c "bok077 $l" || { echo "FEL $1 render"; return; }; export BOK=$PWD/$E/fframes/film/boken-fframes-$l.mp4
    node $E/scener/render.mjs $E/scener/boken --$l --bara-ljud
  else bash verktyg/molnrender.sh $E/scener/$s --bitar 10 --$l || { echo "FEL $1 molnet"; return; }; fi
  bash verktyg/rendera-plats.sh bash $E/film/satt-ihop.sh --$l && mv $E/film/avsnitt-$n-$l.mp4 $UT || { echo "FEL $1 ihop"; return; }
  python3 verktyg/qa-blixt.py $UT; bash verktyg/rendera-plats.sh bash verktyg/qa-film.sh $UT; echo "KLAR $1 $(date +%T)"
}
for x in ${@:-077-en 075-en 076-en 090-en 093-en 090-de 093-de 090-pl 093-pl 080-en 098-en}; do [ -n "$TORR" ] && { en $x; continue; }; en $x >$L/$x.log 2>&1 & sleep 40; done; wait
[ -n "$TORR" ] || { tail -qn 1 $L/*-??.log; ! grep -l '^FEL' $L/*-??.log; }
