#!/bin/bash
# Hjältebilden: filmen 4:07 (älgen på gungan med glasögonen), 1,2 gånger större och 100 px åt höger så att älgen går fri från strimman. Kanten som blir tom ligger under strimman.
#   bash hjalte.sh <ruta.png>   (rutan: ../../abc-vaska/g/film/abc-vaska-g.mp4 vid 247 s)
cd "$(dirname "$0")" && ffmpeg -v error -y -i "$1" -vf "scale=1536:864:flags=lanczos,crop=1180:720:0:72,pad=1280:720:100:0,fillborders=left=100:mode=smear" -frames:v 1 miniatyr-utan-text.png
