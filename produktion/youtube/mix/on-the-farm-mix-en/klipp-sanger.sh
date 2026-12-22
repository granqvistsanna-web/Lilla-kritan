#!/bin/bash
# Sångerna till mixen, hela: utan prenumerera-kortet (6,7 s sist i filmen) och med sista rena bilden fryst i stället för kritirisen.
# 031 börjar vid 8,6 s, där sången börjar (bilden är täckt av kritsvepet). Kör om när en film byts: mät irisen på nytt.
set -e
cd "$(dirname "$0")"; mkdir -p kallor; A=../../../../avsnitt
klipp() {   # ut film start sista-rena-bild slut
  ffmpeg -loglevel error -y -i $2 -filter_complex "[0:v]trim=$3:$4,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=$(awk "BEGIN{print $5-$4}")[v];[0:a]atrim=$3:$5,asetpts=PTS-STARTPTS[a]" \
    -map "[v]" -map "[a]" -r 30 -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p -c:a aac -b:a 256k kallor/$1.mp4
}
klipp 031 $A/031-borsta-borsta-bondgarden/film/avsnitt-031-en-grovklipp.mp4 8.6 148.4 151.0
klipp 081 $A/081-lilla-morot-i-boken/film/avsnitt-081-en.mp4 0 119.75 121.55
klipp 082 $A/082-traktorn-kor-i-boken/film/avsnitt-082-en.mp4 0 91.6 93.7
