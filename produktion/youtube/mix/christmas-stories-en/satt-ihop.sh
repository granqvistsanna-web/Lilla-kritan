#!/bin/bash
# Christmas Stories! (engelska julmixen på Tiny Crayon TV), 2026-12-15: de tretton engelska julberättelserna (bilderböckerna 034–051),
# färdiga godkända EN-filmer, inget nytt ljud. Byggd som little-animal-stories-en med motorn ../kategori-mix.sh.
# 034 (musen pyntar granen) först med sitt Little Animal Stories!-intro, 051 (julafton) sist med eget prenumerera-kort, kritiris och slut.
# Övriga hoppar introt (5,2 s) och kapas där det svarta efter kritirisen börjar (outro och prenumerera-en försvinner).
# Ordning: pynta och baka först, snö och ute, mat och bad, 040 lägger sig nära slutet, julafton sist.
# Samma djur står aldrig bredvid varandra (utom 040 och 051, leoparden, som hör ihop: lägger sig, vaknar på julafton).
A=../../../../avsnitt
UT=christmas-stories-en.mp4
INTRO=5.2
kapa() { local d s; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"); s=$(awk "BEGIN{print $d-14}")
  ffmpeg -ss $s -i "$1" -vf blackdetect=d=0.2:pix_th=0.08 -an -f null - 2>&1 | grep -o 'black_start:[0-9.]*' | head -1 \
    | awk -F: -v d=$d -v s=$s '{printf "%.2f", d-($2+s)}'; }
del() { local f=$(ls $A/$1-*/film/avsnitt-$1-en.mp4); echo "bok|$f|$2|$3||$4"; }
dk() { del $1 $2 $INTRO $(kapa $A/$1-*/film/avsnitt-$1-en.mp4); }
DELAR=(
  "$(del 034 '' 0 $(kapa $A/034-*/film/avsnitt-034-en.mp4))"
  "$(dk 045 de4b2b)"
  "$(dk 035 3b8fe0)"
  "$(dk 039 f2c230)"
  "$(dk 043 f3a1bb)"
  "$(dk 044 2fb5a8)"
  "$(dk 050 4fae4a)"
  "$(dk 042 8e44c9)"
  "$(dk 047 f7c225)"
  "$(dk 036 e93c8f)"
  "$(dk 041 2fb3b5)"
  "$(dk 040 63ab54)"
  "$(del 051 f28d3c $INTRO 0)"
)
printf '%s\n' "${DELAR[@]}"
source "$(dirname "$0")/../kategori-mix.sh"
# AAC-översvängen: toppar fångas vid 0,54 och ljudet kodas om (som little-animal-stories-en). Filmen kopieras orörd.
ffmpeg -loglevel error -y -i $UT -map 0:v -map 0:a -c:v copy -af "alimiter=limit=0.54:level=false:attack=2:release=40" -c:a aac -b:a 256k -movflags +faststart ny.mp4 && mv ny.mp4 $UT
langd $UT; cat skarvar.txt
