#!/bin/bash
# Det som är kvar att rendera efter 26/12: hela Dinoland 6 och introt J5 (med titel, utan plopp) på Dinoland 1 (sv, en) och 2–5. Ett enda köjobb, färdiga filer hoppas över:
#   bash verktyg/rendera-plats.sh bash produktion/da2/intro/alla-intron.sh
# Ljudet utan plopp kommer ur <film>-effekter.wav (görs om med: node ../three-rum/render.mjs <film> --fraga rost --snabb --bara-ljud)
set -euo pipefail
cd "$(dirname "$0")/.."; S=$(mktemp -d); trap 'rm -rf "$S"' EXIT; export LK_HAR_PLATS=1
[ -e god-natt-dinon/dalen-ny.mp4 ] || python3 hel.py god-natt-dinon --ut god-natt-dinon/dalen-ny.mp4 --snabb --intro
K=stenar-till-frukten/kritig; W=dinon-sitter-fast/dinon-sitter-fast-effekter.wav
en(){ # film, underrubrik, underlag, wav, ut
  [ -e "$5" ] && { echo "finns: $5"; return; }
  uv run -q --with numpy python intro/skarv.py "$1" "$4" $S/l.wav
  rm -f $S/b.mp4; bash intro/pa-forhandsvisning.sh "$1" "$2" $S/b.mp4 "$3"
  ffmpeg -v error -y -i $S/b.mp4 -i $S/l.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart $S/f.mp4
  mv -n $S/f.mp4 "$5"; echo "KLAR $5"; }
en dinon-sitter-fast/dinon-sitter-fast-snabb.mp4 "Avsnitt 2" dinon-sitter-fast/dinon-sitter-fast-snabb-bild.mp4 $W dinon-sitter-fast/dinon-sitter-fast-snabb-j5.mp4
en dinon-gommer-sig/dinon-gommer-sig-omg7.mp4 "Avsnitt 3" dinon-gommer-sig/dinon-gommer-sig-omg7-bild.mp4 dinon-gommer-sig/dinon-gommer-sig-effekter.wav dinon-gommer-sig/dinon-gommer-sig-omg7-j5.mp4
en dinorna-gungar/dinorna-gungar-dalen.mp4 "Avsnitt 4" dinorna-gungar/dinorna-gungar-dalen-bild.mp4 dinorna-gungar/dinorna-gungar-effekter.wav dinorna-gungar/dinorna-gungar-dalen-j5.mp4
en dinon-vill-bada/dinon-vill-bada-dalen.mp4 "Avsnitt 5" dinon-vill-bada/dinon-vill-bada-dalen-bild.mp4 $W dinon-vill-bada/dinon-vill-bada-dalen-j5.mp4
en $K/dinoland-stenar-till-frukten-j4-kort.mp4 "Avsnitt 1" $K/dinoland-stenar-till-frukten.mp4 $W $K/dinoland-stenar-till-frukten-j5-kort.mp4
en $K/dinoland-stenar-till-frukten-en-j4.mp4 "Episode 1" $K/dinoland-stenar-till-frukten.mp4 $W $K/dinoland-stenar-till-frukten-en-j5.mp4
