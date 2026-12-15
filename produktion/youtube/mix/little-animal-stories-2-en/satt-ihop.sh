#!/bin/bash
# Little Animal Stories 2! (engelska, Tiny Crayon TV), 2026-12-15: bilderböckerna som inte är med i första mixen.
# Motorn är ../kategori-mix.sh (som little-animal-stories-en). 049 först med sitt Little Animal Stories!-intro,
# 026 (zebran går och lägger sig) sist med kritirisen och prenumerera-kortet. Inga pusselstunder: det finns bara
# två engelska pusselfilmer (pussel-mix-6-en, 6b-en) och båda är med i första mixen, och inga nya röster.
# Samma djur står aldrig bredvid varandra, och de två sandsagorna (028, 061) är åtskilda.
cd "$(dirname "$0")"
A=../../../../avsnitt
UT=little-animal-stories-2-en.mp4
INTRO=5.2
kapa() { local d s; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"); s=$(awk "BEGIN{print $d-14}")
  ffmpeg -ss $s -i "$1" -vf blackdetect=d=0.2:pix_th=0.08 -an -f null - 2>&1 | grep -o 'black_start:[0-9.]*' | head -1 \
    | awk -F: -v d=$d -v s=$s '{printf "%.2f", d-($2+s)}'; }
del() { local f=$(ls $A/$1-*/film/avsnitt-$1-en.mp4); echo "bok|$f|$2|$3||$4"; }
DELAR=(
  "$(del 049 '' 0 $(kapa $A/049-*/film/avsnitt-049-en.mp4))"
  "$(del 028 f2a33a $INTRO $(kapa $A/028-*/film/avsnitt-028-en.mp4))"
  "$(del 024 2fb3b5 $INTRO $(kapa $A/024-*/film/avsnitt-024-en.mp4))"
  "$(del 058 f3a1bb $INTRO $(kapa $A/058-*/film/avsnitt-058-en.mp4))"
  "$(del 027 f28d3c $INTRO $(kapa $A/027-*/film/avsnitt-027-en.mp4))"
  "$(del 061 8e44c9 $INTRO $(kapa $A/061-*/film/avsnitt-061-en.mp4))"
  "$(del 029 3b8fe0 $INTRO $(kapa $A/029-*/film/avsnitt-029-en.mp4))"
  "$(del 054 f2c230 $INTRO $(kapa $A/054-*/film/avsnitt-054-en.mp4))"
  "$(del 026 435b9b $INTRO 0)"
)
printf '%s\n' "${DELAR[@]}"
source "$(dirname "$0")/../kategori-mix.sh"
ffmpeg -loglevel error -y -i $UT -map 0:v -map 0:a -c:v copy -af "alimiter=limit=0.54:level=false:attack=2:release=40" -c:a aac -b:a 256k -movflags +faststart ny.mp4 && mv ny.mp4 $UT
