#!/bin/bash
# Nallen över delarna i 108, fyra bitar per del: bash ../../../verktyg/rendera-plats.sh bash rendera-nalle-gard.sh kon grisen …  → film/gard-<del>.mp4 (bara bild)
cd "$(dirname "$0")"; mkdir -p film
for d in "${@:-vagen-in kon grisen honan fika lamm-a lamm-ute lamm-b slut}"; do for d in $d; do
  p=plattor/gard-$d-utan-nalle.mp4; [ -f $p ] || p=plattor/lager/gard-$d-1.mp4
  n=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 $p | tr -d ,); T=$(mktemp -d); B=4
  for ((i=0;i<B;i++)); do python3 lagg-pa-gard.py $d $T/$i.mp4 $((n*i/B)) $((n*(i+1)/B)) >/dev/null & echo "file '$T/$i.mp4'" >> $T/l.txt; done; wait
  ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy -movflags +faststart film/gard-$d.mp4; rm -r $T
  m=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 film/gard-$d.mp4 | tr -d ,); echo "$d $m av $n rutor"; [ "$m" = "$n" ] || echo "FEL $d"
done; done
