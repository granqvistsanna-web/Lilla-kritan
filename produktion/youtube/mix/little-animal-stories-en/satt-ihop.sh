#!/bin/bash
# Little Animal Stories! (engelska motsvarigheten till vardagsberattelser-mix, Djuren hittar på!), 2026-12-04:
# de tolv engelska bilderböckerna i omgång 1–3, slutrenderade i molnet. Motorn är ../kategori-mix.sh.
# 021 först med sitt Little Animal Stories!-intro, 056 (räven går och lägger sig) sist med kritirisen och prenumerera-kortet.
# Övriga hoppar introt (5,2 s) och kapas där det svarta efter kritirisen börjar (det och prenumerera-en försvinner).
# Två pusselstunder (Shanny, pussel-prov.py --hd --en): pussel-mix-6-en efter 052, pussel-mix-6b-en efter 046.
# Samma djur och samma sorts saga står aldrig bredvid varandra.
A=../../../../avsnitt; PU=../../pussel
UT=little-animal-stories-en.mp4
INTRO=5.2
# kapa = filmens längd minus där det första svarta efter kritirisen börjar (sista 14 s)
kapa() { local d s; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"); s=$(awk "BEGIN{print $d-14}")
  ffmpeg -ss $s -i "$1" -vf blackdetect=d=0.2:pix_th=0.08 -an -f null - 2>&1 | grep -o 'black_start:[0-9.]*' | head -1 \
    | awk -F: -v d=$d -v s=$s '{printf "%.2f", d-($2+s)}'; }
del() { local f=$(ls $A/$1-*/film/avsnitt-$1-en.mp4); echo "bok|$f|$2|$3||$4"; }
DELAR=(
  "$(del 021 '' 0 $(kapa $A/021-*/film/avsnitt-021-en.mp4))"
  "$(del 022 f2a33a $INTRO $(kapa $A/022-*/film/avsnitt-022-en.mp4))"
  "$(del 055 2fb3b5 $INTRO $(kapa $A/055-*/film/avsnitt-055-en.mp4))"
  "$(del 020 f3a1bb $INTRO $(kapa $A/020-*/film/avsnitt-020-en.mp4))"
  "$(del 052 f28d3c $INTRO $(kapa $A/052-*/film/avsnitt-052-en.mp4))"
  "pussel|$PU/pussel-mix-6-en.mp4|2fb5a8|0||0"
  "$(del 059 8e44c9 $INTRO $(kapa $A/059-*/film/avsnitt-059-en.mp4))"
  "$(del 023 3b8fe0 $INTRO $(kapa $A/023-*/film/avsnitt-023-en.mp4))"
  "$(del 053 f2c230 $INTRO $(kapa $A/053-*/film/avsnitt-053-en.mp4))"
  "$(del 046 4fae4a $INTRO $(kapa $A/046-*/film/avsnitt-046-en.mp4))"
  "pussel|$PU/pussel-mix-6b-en.mp4|f7c225|0||0"
  "$(del 060 e93c8f $INTRO $(kapa $A/060-*/film/avsnitt-060-en.mp4))"
  "$(del 057 63ab54 $INTRO $(kapa $A/057-*/film/avsnitt-057-en.mp4))"
  "$(del 056 435b9b $INTRO 0)"
)
printf '%s\n' "${DELAR[@]}"
source "$(dirname "$0")/../kategori-mix.sh"
# AAC-översvängen i omkodningen gav +2,3 dBTP (QA 5/12): toppar fångas vid 0,54 (−5,4 dBFS) och ljudet kodas om,
# vilket ger ca −1,7 dBTP och −15,5 LUFS. Filmen kopieras orörd.
ffmpeg -loglevel error -y -i $UT -map 0:v -map 0:a -c:v copy -af "alimiter=limit=0.54:level=false:attack=2:release=40" -c:a aac -b:a 256k -movflags +faststart ny.mp4 && mv ny.mp4 $UT
