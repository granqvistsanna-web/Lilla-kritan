#!/bin/bash
# alla kontroller av avsnitt-108-qa.mp4 på en gång; svaren i mappen $1
cd "$(dirname "$0")/../../../.."; F=avsnitt/108-bussen-till-bondgarden/film; f=$F/avsnitt-108-qa.mp4; g=$F/avsnitt-108-forhandsvisning.mp4; U=$1; mkdir -p "$U"
(for x in $g $f; do ffmpeg -nostdin -v error -i $x -map 0:a -c copy -f md5 -; ffprobe -v error -show_entries format=duration:stream=codec_type,nb_frames,duration,color_range,color_space -of compact $x; done > $U/ljud.txt 2>&1) &
python3 verktyg/qa-blixt.py $f > $U/blixt.txt 2>&1 &
python3 verktyg/qa-borta.py $f --bilder $U/borta > $U/borta.txt 2>&1 &
python3 $F/qa-bitar/jamfor.py $g $f > $U/jamfor.txt 2>&1 &
bash verktyg/qa-film.sh $f $U > $U/film.txt 2>&1 &
wait
