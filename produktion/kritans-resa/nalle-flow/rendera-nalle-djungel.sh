#!/bin/bash
# Nallen över delarna i 107, fyra bitar per del: bash ../../../verktyg/rendera-plats.sh bash rendera-nalle-djungel.sh grodan apan …  → film/djungel-<del>.mp4 (bara bild)
# Först plattorna, tiderna och kameran ur rendera-djungel.sh
cd "$(dirname "$0")"; mkdir -p film; rutor() { ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 $1 | tr -d ,; }
for d in "$@"; do
  for p in plattor/djungel-$d-utan-nalle.mp4 plattor/$d-utan-nalle.mp4 plattor/lager/$d-1.mp4; do [ -f $p ] && break; done
  n=$(rutor $p); T=$(mktemp -d); B=4
  for ((i=0;i<B;i++)); do python3 lagg-pa-djungel.py $d $T/$i.mp4 $((n*i/B)) $((n*(i+1)/B)) >/dev/null & echo "file '$T/$i.mp4'" >> $T/l.txt; done; wait
  ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy -movflags +faststart film/djungel-$d.mp4; rm -r $T
  m=$(rutor film/djungel-$d.mp4); echo "$d $m av $n rutor"; [ "$m" = "$n" ] || { echo "FEL $d"; exit 1; }
done
