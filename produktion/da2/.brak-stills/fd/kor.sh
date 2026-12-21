set -e
S=produktion/da2/.brak-stills/fd; K=produktion/da2/stenar-till-frukten/kritig
for r in "87.5 92" "119.5 127" "139.5 145"; do set -- $r
  bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/.brak-stills --fran $1 --till $2 --fraga 'film=hel&lang&kritig' --ut $PWD/$S/fd-$1.mp4 2>&1 | tail -1; done
node produktion/three-rum/render.mjs produktion/da2/.brak-stills --bara-ljud --fraga 'film=hel&lang&kritig' >/dev/null 2>&1
W=produktion/da2/.brak-stills/.brak-stills-effekter.wav; i=0; : > $S/fd.txt
for r in "87.5 4.5" "119.5 7.5" "139.5 5.5"; do set -- $r
  ffmpeg -v error -y -i $S/fd-$1.mp4 -ss $1 -t $2 -i $W -map 0:v -map 1:a -c:v libx264 -crf 18 -c:a aac -ar 48000 -shortest $S/fdl-$i.mp4
  echo "file '$PWD/$S/fdl-$i.mp4'" >> $S/fd.txt; i=$((i+1)); done
ffmpeg -v error -y -f concat -safe 0 -i $S/fd.txt -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:v copy -c:a aac $K/fruktdelar-prov.mp4 && rm $W
ffprobe -v error -show_entries format=duration -of csv=p=0 $K/fruktdelar-prov.mp4
