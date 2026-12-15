#!/bin/bash
# Learn the Seasons in the Book (engelska mixen på Tiny Crayon TV), 2026-12-15: tio färdiga engelska Kritans bok-filmer,
# vår → sommar → höst → vinter, inget nytt ljud. Motorn är ../kategori-mix.sh (som little-animal-stories-en).
# 065 (våren) först med sitt bok-intro (hopp 0), 073 (stjärnorna) sist med boken som stängs, kritirisen och prenumerera-en före outrot.
# Övriga hoppar bokens intro (hopp = där första berättelsemeningen efter "It's [årstid] in the book" börjar, ur whisper-ordtider)
# och kapas före kritirisen (där boken är stängd; medaljongen, kritirisen och prenumerera-en försvinner). Musiken (Storybook Lullaby) ligger
# redan i varje films intro och slut, alltså hörs den i början och sist; bok-delarnas ljud rörs inte.
A=../../../../avsnitt
UT=seasons-in-the-book-en.mp4
# kapa = filmens längd minus där boken är stängd och medaljongen börjar (första svarta efter medaljongen är ca 6,9 s från slutet; medaljongen ca 0,85 s före)
kapa() { local d s; d=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"); s=$(awk "BEGIN{print $d-14}")
  ffmpeg -ss $s -i "$1" -vf blackdetect=d=0.2:pix_th=0.12 -an -f null - 2>&1 | grep -o 'black_start:[0-9.]*' | head -1 \
    | awk -F: -v d=$d -v s=$s '{printf "%.2f", d-($2+s)+0.95}'; }
del() { local f=$(ls $A/$1-*/film/avsnitt-$1-en.mp4); echo "bok|$f|$2|$3||$4"; }
dk() { del $1 "$2" $3 $(kapa $A/$1-*/film/avsnitt-$1-en.mp4); }
DELAR=(
  "$(dk 065 '' 0)"
  "$(dk 068 4fae4a 13.6)"
  "$(dk 062 f2c230 9.3)"
  "$(dk 067 f7c225 10.7)"
  "$(dk 063 f28d3c 9.75)"
  "$(dk 069 de4b2b 8.6)"
  "$(dk 064 3b8fe0 9.3)"
  "$(dk 066 2fb5a8 14.9)"
  "$(dk 072 2fb3b5 9.4)"
  "$(del 073 8e44c9 10.4 0)"
)
printf '%s\n' "${DELAR[@]}"
source "$(dirname "$0")/../kategori-mix.sh"
# AAC-översvängen: toppar fångas vid 0,54 och ljudet kodas om (som little-animal-stories-en). Filmen kopieras orörd.
ffmpeg -loglevel error -y -i $UT -map 0:v -map 0:a -c:v copy -af "alimiter=limit=0.54:level=false:attack=2:release=40" -c:a aac -b:a 256k -movflags +faststart ny.mp4 && mv ny.mp4 $UT
langd $UT; cat skarvar.txt
