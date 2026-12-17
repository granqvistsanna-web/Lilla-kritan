#!/bin/bash
# Mix 10: sångerna spelar vidare in i sin egen svarta kritiris. Bilden fryses på sista rena bilden före irisen
# medan sången spelar klart (som 081–084 i Mix 9). Ljudet är orört. Kör: bash kallor/frys.sh (från mix-10/)
set -e
A=../../../../avsnitt
frys() {   # $1 film, $2 irisens början (s), $3 utfil
  local L=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
  ffmpeg -loglevel error -y -i "$1" -filter_complex "[0:v]trim=end=$2,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=$(awk "BEGIN{print $L-$2}")[v]" \
    -map "[v]" -map 0:a -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -r 30 -c:a copy "$3"
  echo "klar $3"
}
frys $A/013-rod-brandbil/film/avsnitt-013-final.mp4 156.77 kallor/013-fryst.mp4
frys $A/011-gula-helikoptern/film/avsnitt-011.mp4 231.37 kallor/011-fryst.mp4
frys $A/007-bruna-ladbilen/film/avsnitt-007-v2-final.mp4 226.0 kallor/007-fryst.mp4
frys ../mix-8/bla-sangen.mp4 174.4 kallor/bla-fryst.mp4
