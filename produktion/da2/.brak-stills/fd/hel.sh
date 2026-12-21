set -e
K=produktion/da2/stenar-till-frukten/kritig; S=produktion/da2/.brak-stills/fd
LK_FPS=30 bash verktyg/rendera-plats.sh node produktion/three-rum/render.mjs produktion/da2/.brak-stills --snabb --fraga 'film=hel&lang&kritig' --ut $PWD/$S/hel-bild.mp4 2>&1 | tail -1
node produktion/three-rum/render.mjs produktion/da2/.brak-stills --bara-ljud --fraga 'film=hel&lang&kritig' >/dev/null 2>&1
W=produktion/da2/.brak-stills/.brak-stills-effekter.wav
mv $K/kritig-prov.mp4 $K/kritig-prov-forra.mp4
ffmpeg -v error -y -i $S/hel-bild.mp4 -i $W -map 0:v -map 1:a -c:v copy -af loudnorm=I=-14:TP=-1.5:LRA=11 -c:a aac -b:a 160k -shortest $K/kritig-prov.mp4 && rm $W
ffprobe -v error -select_streams v -show_entries stream=r_frame_rate,width -show_entries format=duration -of csv=p=0 $K/kritig-prov.mp4
bash verktyg/qa-film.sh $K/kritig-prov.mp4 2>&1 | grep -E "längd|svart|fryst|tyst|röst"
