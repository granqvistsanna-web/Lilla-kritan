#!/bin/bash
# God natt-mixen: 016 spelar vidare in i sin egen svarta kritiris. Bilden fryses på sista rena bilden före irisen,
# ljudet är orört (som leka-mix/kallor/frys.sh). Kör: bash kallor/frys.sh (från godnatt-mix/)
set -e
A=../../../../avsnitt
frys() {   # $1 film, $2 irisens början (s), $3 utfil
  local L=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
  ffmpeg -loglevel error -y -i "$1" -filter_complex "[0:v]trim=end=$2,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=$(awk "BEGIN{print $L-$2}")[v]" \
    -map "[v]" -map 0:a -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -r 30 -c:a copy "$3"
  echo "klar $3"
}
frys $A/016-blinka-lilla-stjarna/film/avsnitt-016-grovklipp.mp4 151.867 kallor/016-fryst.mp4   # verktyg/iris-start.py gav 152,267, men hörnen syntes där (QA 22/12): 0,4 s tidigare
