#!/bin/bash
# Leka-mixen: 085 och 089 spelar vidare in i sin egen svarta kritiris. Bilden fryses på sista rena bilden före irisen,
# ljudet är orört (som mix-10/kallor/frys.sh). Kör: bash kallor/frys.sh (från leka-mix/)
set -e
A=../../../../avsnitt
frys() {   # $1 film, $2 irisens början (s), $3 utfil
  local L=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
  ffmpeg -loglevel error -y -i "$1" -filter_complex "[0:v]trim=end=$2,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=$(awk "BEGIN{print $L-$2}")[v]" \
    -map "[v]" -map 0:a -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -r 30 -c:a copy "$3"
  echo "klar $3"
}
frys $A/085-fyrkant-trekant-cirkel/film/avsnitt-085.mp4 151.0 kallor/085-fryst.mp4   # irisen 151,0–151,2 (bilder var 0,2 s)
frys $A/089-baten-guppar/film/avsnitt-089.mp4 116.33 kallor/089-fryst.mp4             # verktyg/iris-start.py
