#!/bin/bash
# Tvättbjörnens sista läte slutar 0,2 s innan avsnittets kritiris börjar (247,57 s), så kritövergången hade lagt sig över det.
# Bilden står därför stilla 0,8 s från 247,5 s (mest dolt av övergången), och vågorna fortsätter. Kör om när 061-de byts.
cd "$(dirname "$0")"
ffmpeg -loglevel error -y -i ../../../../avsnitt/061-*/film/avsnitt-061-de.mp4 \
  -filter_complex "[0:v]trim=0:247.5,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=0.8[v];[0:a]atrim=0:248.3[a]" \
  -map "[v]" -map "[a]" -r 30 -c:v libx264 -preset veryfast -crf 14 -pix_fmt yuv420p -c:a aac -b:a 256k kallor/061-de.mp4
