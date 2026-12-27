#!/bin/bash
# Mix 9, utkast 14 (utkast 13 med svag innerkant på djuren i 075, 076, 077, 082 och 084): bygger hela mixen till mix-9-utkast-14.mp4. Skriver aldrig över ett utkast. Från repots rot:
#   bash verktyg/rendera-plats.sh bash produktion/youtube/mix/mix-9/bygg.sh
# Utkast 13 igen (bokfilmerna före kantbytet):  BF=ny UT=mix-9-utkast-13b.mp4 bash …/bygg.sh
# KANT = repot eller arbetsträdet där avsnitt/NNN-…/film/avsnitt-NNN-kant.mp4 ligger (farm-sessionens gren tills den är inne i huvudgrenen).
set -e
cd "$(dirname "$0")"; R=../../../..; KO=$R/verktyg/kritovergang
export BF=${BF:-kant}; UT=${UT:-mix-9-utkast-14.mp4}; KANT=${KANT:-$R/.claude/worktrees/farm-videos-animal-polish-360386}
[ ! -e $UT ] || { echo "$UT finns redan: välj ett annat namn med UT=" >&2; exit 1; }
[ -f $KO/bilder/a-3f9b3c.mov ] || node $KO/render.mjs a-3f9b3c   # övergången i introts gröna
for f in 075-ny 076-ny 077-ny 081-hel 082-hel 084-hel 015-ren; do [ -s kallor/$f.mp4 ] || { bash bygg-utkast-12.sh; break; }; done
for f in ljud-hona ljud-tag ljud-bi ljud-mus ljud-tandborste; do [ -s kallor/$f.mp4 ] || { bash bygg-utkast-9.sh; break; }; done
if [ $BF = kant ]; then
  n_rutor() { ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$1"; }
  # klipptiderna i delar.sh och bygg-utkast-12.sh gäller bara om filmerna är lika långa som förut: jämför källorna, inte de klippta kopiorna
  for x in 075:qa 076:qa 077:qa 082: 084:; do n=${x%%:*}; g=${x##*:}
    ny=$(echo $KANT/avsnitt/$n-*/film)/avsnitt-$n-kant.mp4; gammal=$(echo $R/avsnitt/$n-*/film)/avsnitt-$n${g:+-$g}.mp4
    [ -s "$ny" ] || { echo "saknas: $ny" >&2; exit 1; }
    [ "$(n_rutor "$ny")" = "$(n_rutor "$gammal")" ] || { echo "$n: $(n_rutor "$ny") bildrutor med ny kant, $(n_rutor "$gammal") i $gammal. Se över klipptiderna." >&2; exit 1; }
  done
  k() { [ -s kallor/$1-kant.mp4 ] || FILM=kant NAMN=kant FRAN=$KANT/avsnitt bash bygg-utkast-12.sh "${@:2}"; }
  k 075 b075; k 076 bok 076; k 077 b077; k 082 sang 082 130.38 130.9; k 084 sang 084 130.62 133.6
fi
UT=$UT bash ../scenmix.sh mix-9
bash jubel.sh $UT   # resten av pusslens jubel över nästa del
