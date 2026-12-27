#!/bin/bash
# Koltrastens sång i 127: bash bygg.sh. Tre strofer ur originalet, utan brummet under sången. Se README.md.
set -e; cd "$(dirname "$0")"
klipp() { ffmpeg -nostdin -v error -y -ss $2 -t $3 -i original-koltrast-725046.mp3 -af "highpass=f=900,afade=t=in:d=0.08,afade=t=out:st=$(python3 -c "print($3-.25)"):d=0.25,loudnorm=I=-20:TP=-3" -ar 48000 -ac 1 -c:a aac -b:a 160k koltrast-$1.m4a; }
klipp 1 42.80 3.50; klipp 2 26.85 2.75; klipp 3 19.00 1.95
# färjans dova brummande (stopp 4): bussens tomgång en kvint lägre och mjuk
ffmpeg -nostdin -v error -y -ss 2 -t 4 -i ../../../produktion/ljud-original/047-buss/brum-540398.mp3 -af "asetrate=44100*0.66,aresample=48000,lowpass=f=420,afade=t=in:d=0.9,atrim=0:3.6,afade=t=out:st=2.1:d=1.5,loudnorm=I=-20:TP=-3" -ar 48000 -ac 1 -c:a aac -b:a 128k farja-brum.m4a
