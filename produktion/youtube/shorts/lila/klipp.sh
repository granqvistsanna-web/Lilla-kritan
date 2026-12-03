#!/bin/bash
# Lila sången (008) som Shorts: bild i ruta över suddig kopia, 1080×1920 (som gula/klipp.sh), för dansarna och fordonet är bredare än en 9:16-bild.
# Rutan är 1800 px bred (danstecknet uppe till höger ryms). Filmtid = sångtid + 11,92 s; klippen börjar och slutar mellan sångraderna.
# Kör från repots rot: bash produktion/youtube/shorts/lila/klipp.sh
F=avsnitt/008-lila-cykeln/film/avsnitt-008-final.mp4; O=produktion/youtube/shorts/lila
while IFS='|' read -r namn a b; do
  d=$(echo "$b - $a" | bc); u=$(echo "$d - 0.3" | bc)
  ffmpeg -nostdin -v error -y -ss $a -i $F -t $d -filter_complex "
    [0:v]split[b][f];
    [b]crop=608:1080,scale=270:480,boxblur=20:3,scale=1080:1920,eq=brightness=-0.07[bg];
    [f]crop=1800:1080:70:0,scale=1080:648[fg];
    [bg][fg]overlay=0:540,fade=in:0:st=0:d=0.3,fade=out:st=$u:d=0.3,format=yuv420p[v];
    [0:a]afade=in:d=0.1,afade=out:st=$u:d=0.3[a]" \
    -map "[v]" -map "[a]" -c:v libx264 -crf 20 -preset slow -c:a aac -b:a 192k -movflags +faststart $O/$namn.mp4
  echo "$namn $d s"
done <<L
lila-1-vad-ar-lila|52.5|88.6
lila-2-nu-dansar-vi|152.25|180.0
L
