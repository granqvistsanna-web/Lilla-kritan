#!/bin/bash
# Klipper luckornas innehåll ur de färdiga luckfilmerna (bara bilden, utan kalenderramen): från första helt öppna bild till sista bild före stängningen.
# Ljudet byggs om för sig (verktyg/render-lucka.mjs --bara-ljud, utan öppningsjingeln) och ligger som lucka-N-effekter.wav.
# Kör: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/jul-mix/verktyg/klipp-lucka.sh
set -e; cd "$(dirname "$0")/.."; J=../../shorts/jul
ffmpeg -loglevel error -y -i $J/07-lammet-julkula/07-lammet-julkula.mp4 -an -vf "trim=start_frame=334:end_frame=4865,setpts=PTS-STARTPTS" -c:v libx264 -preset medium -crf 14 -pix_fmt yuv420p lucka-2/lucka-2.mp4
ffmpeg -loglevel error -y -i $J/05-grisen-pulka/05-grisen-pulka.mp4 -an -vf "trim=start_frame=333:end_frame=5499,setpts=PTS-STARTPTS" -c:v libx264 -preset medium -crf 14 -pix_fmt yuv420p lucka-4/lucka-4.mp4
for n in 2 4; do ffprobe -v error -select_streams v:0 -count_frames -show_entries stream=nb_read_frames -of csv=p=0 lucka-$n/lucka-$n.mp4; done
