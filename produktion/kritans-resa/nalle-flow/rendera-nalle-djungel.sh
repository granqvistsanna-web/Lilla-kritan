#!/bin/bash
# Nallen över stoppen i 107, fyra bitar per stopp: bash ../../../verktyg/rendera-plats.sh bash rendera-nalle-djungel.sh grodan apan …  → film/djungel-<del>.mp4 (bara bild)
# Först plattan ur ../stopp/rendera-rutor.sh som plattor/djungel-<del>-utan-nalle.mp4 (1920 px), tiderna (TIDER=1, raden med "vem") i plattor/djungel-<del>.txt och kameran (KAMERA=plattor/kamera)
cd "$(dirname "$0")"; mkdir -p film
for d in "$@"; do
  n=$(wc -l < plattor/kamera-$(python3 -c "import importlib.util as u;s=u.spec_from_file_location('m','lagg-pa-djungel.py');m=u.module_from_spec(s);s.loader.exec_module(m);print(m.DJUR['$d'])").txt); n=$((n)); T=$(mktemp -d); B=4
  for ((i=0;i<B;i++)); do python3 lagg-pa-djungel.py $d $T/$i.mp4 $((n*i/B)) $((n*(i+1)/B)) >/dev/null & echo "file '$T/$i.mp4'" >> $T/l.txt; done; wait
  ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy -movflags +faststart film/djungel-$d.mp4; rm -r $T
  m=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 film/djungel-$d.mp4 | tr -d ,); echo "$d $m av $n rutor"; [ "$m" = "$n" ] || echo "FEL $d"
done
