#!/bin/bash
# Engelska 104 (Shanny): samma film vid omräknade tider (en-karta.mjs). Den svenska filmen och dess plattor rörs inte.
#   bash ../../../verktyg/rendera-plats.sh bash bygg-en.sh [plattor|nalle|ihop|ljud …]   (utan argument: allt)  → film/avsnitt-104-en.mp4
set -e; cd "$(dirname "$0")"; export P=$PWD/plattor/en; R=../../..; DEL="vagen-in giraffen lejonet zebran fika elefanten slut"; mkdir -p $P film/en; node en-karta.mjs > $P/karta.log
en() { d=${1%:*}; m=${1#*:}; export EN_TID=$P/tid-$d.txt
  case $d in
  giraffen|lejonet|zebran|elefanten) i=1; for x in giraffen lejonet zebran elefanten; do [ $x = $d ] && break; i=$((i+1)); done
    cd ../stopp; UTAN_NALLE=1 STOPP=$i cargo run --release -q -- render -o $P/$d-utan-nalle.mp4;;
  fika) cd fika; UTAN_NALLE=1 cargo run --release -q -- render -o $P/fika-utan-nalle.mp4;;
  vagen-in) cd ../utsidan; GLID=1 UTAN_NALLE=$m cargo run --release -q -- render -o $P/$d-$m.mp4;;
  slut) cd ../stopp; UTAN_NALLE=$m STOPP=slut cargo run --release -q -- render -o $P/$d-$m.mp4;; esac >$P/$d-$m.log 2>&1 && echo "platta $1 klar"; }
export -f en; rutor() { ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$1" | tr -d ,; }
for steg in ${*:-plattor nalle ihop ljud}; do case $steg in
plattor) for d in $DEL; do case $d in vagen-in|slut) printf '%s\n' $d:1 $d:svart $d:vitt;; *) echo $d:1;; esac; done | xargs -P 2 -I{} bash -c 'en {}'
  (cd intro && NAMN=Savanna cargo run --release -q -- render -o $P/../../film/en/del-intro.mp4 >/dev/null 2>&1); [ -f kort/kort-resa-en.mp4 ] || bash kort/bygg.sh en;;
nalle) for d in $DEL; do p=$P/$d-utan-nalle.mp4; [ -f $p ] || p=$P/$d-1.mp4; n=$(rutor $p); [ $n = $(wc -l < $P/tid-$d.txt) ]; T=$(mktemp -d)
    for i in 0 1 2 3; do EN=1 python3 lagg-pa.py $d $T/$i.mp4 $((n*i/4)) $((n*(i+1)/4)) & echo "file '$T/$i.mp4'" >> $T/l.txt; done; wait
    ffmpeg -v error -y -f concat -safe 0 -i $T/l.txt -c copy -movflags +faststart film/en/del-$d.mp4; rm -r $T; [ $(rutor film/en/del-$d.mp4) = $n ]; echo "nallen $d $n"; done;;
ihop) T=$(mktemp -d); bash $R/verktyg/kritovergang/skarv.sh film/en/del-intro.mp4 film/en/del-vagen-in.mp4 b-f28d3c $T/a.mp4
  F=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; I=; G=; n=0
  for f in $T/a.mp4 $(for d in giraffen lejonet zebran fika elefanten slut; do echo film/en/del-$d.mp4; done) kort/kort-resa-en.mp4; do I="$I -i $f"; G="$G[$n:v]$F[v$n];"; n=$((n+1)); done
  for ((i=0;i<n;i++)); do G="$G[v$i]"; done
  ffmpeg -v error -y $I -filter_complex "${G}concat=n=$n:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset medium -crf 17 film/en/bild.mp4; rm -r $T;;
ljud) EN=1 python3 ljud/bygg-ljud.py film/en/ljud.wav
  ffmpeg -v error -y -i film/en/bild.mp4 -i film/en/ljud.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart film/avsnitt-104-en.mp4
  echo "rutor $(rutor film/avsnitt-104-en.mp4), kartan $(node -p "require('./plattor/en/karta.json').rutor")";;
esac; done
