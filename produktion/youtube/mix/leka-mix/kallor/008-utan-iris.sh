#!/bin/bash
# Leka-mixen utkast 4: Lila sångens slut utan den egna kritirisen. Scenens sista 5,2 s renderas om utan iris (hunden fnissar och blinkar tills sången
# klingat ut), resten är avsnittets film, ljudet orört. Filmtid = scentid + 18,5. Kör från repots rot: bash produktion/youtube/mix/leka-mix/kallor/008-utan-iris.sh
set -e -o pipefail
cd "$(dirname "$0")/../../../../.."
S=avsnitt/008-lila-cykeln; F=$S/film/avsnitt-008-final.mp4; K=produktion/youtube/mix/leka-mix/kallor; T=$S/scener/sangen-utan-iris-tmp
rm -rf $T; mkdir $T; trap 'rm -rf $T $K/.008-slut.mp4' EXIT
cp $S/scener/sangen/index.html $T/
sed '/^function s16d/,/^}/s/^  const ix = .*$//' $S/scener/sangen/film.js > $T/film.js
[ $(diff $S/scener/sangen/film.js $T/film.js | grep -c '^<') = 1 ] || { echo "irisraden i s16d hittades inte" >&2; exit 1; }
node $S/scener/render.mjs $T --fran 210.5 --till 215.7 --ut $PWD/$K/.008-slut.mp4
ffmpeg -loglevel error -y -i $F -i $K/.008-slut.mp4 -filter_complex \
  "[0:v]trim=end=229,setpts=PTS-STARTPTS,scale=out_range=tv,fps=30,setsar=1,format=yuv420p[a];[1:v]scale=out_range=tv,fps=30,setsar=1,format=yuv420p[b];[a][b]concat=n=2:v=1:a=0[v];[0:a]atrim=end=234.2[l]" \
  -map "[v]" -map "[l]" -c:v libx264 -preset veryfast -crf 16 -color_range tv -c:a aac -b:a 256k $K/008-utan-iris.mp4
echo "klar $K/008-utan-iris.mp4"
