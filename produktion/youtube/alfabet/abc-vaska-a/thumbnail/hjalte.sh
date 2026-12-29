#!/bin/bash
# Hjältebilden: filmen 4:26 (älgen på ankan), 1,08 gånger större och 190 px åt höger så att älgen går fri från strimman. Kanten som blir tom ligger under strimman.
#   bash hjalte.sh <ruta.png>   (rutan: abc_vaska_a frame 266.2s)
cd "$(dirname "$0")" && ffmpeg -v error -y -i "$1" -vf "scale=1382:778:flags=lanczos,crop=1090:720:0:0,pad=1280:720:190:0,fillborders=left=190:mode=smear" -frames:v 1 miniatyr-utan-text.png
