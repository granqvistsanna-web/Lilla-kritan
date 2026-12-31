#!/bin/bash
# Hjältebilden: filmen 4:39 (älgen på flotten, armarna uppe), 1,25 gånger större och 150 px åt höger så att älgen går fri från strimman. Kanten som blir tom ligger under strimman.
#   bash hjalte.sh <ruta.png>   (rutan: ../../abc-vaska/f/film/abc-vaska-f.mp4 vid 279.2 s)
cd "$(dirname "$0")" && ffmpeg -v error -y -i "$1" -vf "scale=1600:900:flags=lanczos,crop=1130:720:0:140,pad=1280:720:150:0,fillborders=left=150:mode=smear" -frames:v 1 miniatyr-utan-text.png
