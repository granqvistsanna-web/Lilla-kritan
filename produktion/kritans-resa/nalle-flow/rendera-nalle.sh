#!/bin/bash
# Nallen över en eller flera delar: bash ../../../verktyg/rendera-plats.sh bash rendera-nalle.sh giraffen lejonet …  → film/del-<del>.mp4 (bara bild)
set -e; cd "$(dirname "$0")"; mkdir -p film
for d in "$@"; do
  p=plattor/$d-utan-nalle.mp4; [ -f $p ] || p=plattor/lager/$d-1.mp4
  n=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 $p | tr -d ,); T=$(mktemp -d); B=4
  for ((i=0;i<B;i++)); do python3 lagg-pa.py $d $T/$i.mp4 $((n*i/B)) $((n*(i+1)/B)) & echo "file '$T/$i.mp4'" >> $T/l.txt; done; wait
  ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy -movflags +faststart film/del-$d.mp4; rm -r $T
  m=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 film/del-$d.mp4 | tr -d ,); echo "$d $m av $n rutor"; [ $m = $n ]
done
