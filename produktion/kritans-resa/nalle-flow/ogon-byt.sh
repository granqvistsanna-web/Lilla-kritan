#!/bin/bash
# Nallens mjukare ögon i en färdig resa: bara ögonen byts (ogon_byt.py), delarna fogas ihop som förut och ljudet kopieras ur den godkända filmen.
#   bash ../../../verktyg/rendera-plats.sh bash ogon-byt.sh 104|104-en|106|107   → film/avsnitt-<nr>-ogon.mp4 (den gamla filmen rörs inte)
# Hoppar över delar som är klara. Delarna: film/ogon/<nr>/, med en logg per del (ruta, ändring, fel mot den gamla nallen)
set -e; cd "$(dirname "$0")"; A=$1; O=film/ogon/$A; mkdir -p $O; R=../../..; P=lagg-pa.py; G=film/del-; X=medium; export EN=
n() { ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 "$1" 2>/dev/null | tr -d ,; }
case $A in
104) D="vagen-in giraffen lejonet zebran fika elefanten slut"; I=film/del-intro.mp4; F=f28d3c; GAMMAL=film/avsnitt-104-qa.mp4;;
104-en) D="vagen-in giraffen lejonet zebran fika elefanten slut"; I=film/en/del-intro.mp4; G=film/en/del-; F=f28d3c; EN=en; GAMMAL=film/avsnitt-104-en-qa.mp4;;
106) D="vagen-in-is salen raven valen fika-is isbjornen slut-is"; I=film/intro-isen.mp4; F=4fc3e8; X=fast; GAMMAL=$R/avsnitt/106-bussen-till-isen/film/avsnitt-106-forhandsvisning.mp4;;
107) D="vagen-in-djungeln grodan apan sengangaren fika-djungeln papegojan slut-djungeln"; I=film/intro-djungeln.mp4; G=film/djungel-; F=1f6b4a; X=fast; P=lagg-pa-djungel.py; GAMMAL=$R/avsnitt/107-bussen-till-djungeln/film/avsnitt-107-forhandsvisning.mp4;;
esac
export P G O; en() { python3 ogon_byt.py $P $1 $G$1.mp4 $O/$1-del.mp4 && mv $O/$1-del.mp4 $O/$1.mp4; }; export -f en
for f in klipp/720/*.mp4; do [ -n "$(n $f)" ] || { echo "FEL: $f går inte att läsa (tömd av iCloud?)"; exit 1; }; done
for d in $D; do [ -n "$(n $G$d.mp4)" ] || { echo "FEL: $G$d.mp4 går inte att läsa (tömd av iCloud?)"; exit 1; }; done
for d in $D; do [ "$(n $O/$d.mp4)" = "$(n $G$d.mp4)" ] || echo $d; done | xargs -P 2 -I{} bash -c 'en {}'
for d in $D; do [ "$(n $O/$d.mp4)" = "$(n $G$d.mp4)" ] || { echo "FEL $d"; exit 1; }; done
T=$(mktemp -d); trap 'rm -rf $T' EXIT; bash $R/verktyg/kritovergang/skarv.sh $I $O/${D%% *}.mp4 b-$F $T/a.mp4
KORT=kort/kort-resa${EN:+-$EN}.mp4      # alltid resans eget kort (Sanna 27/12); 104 hade det vanliga i den gamla filmen
C=scale=1920:1080:out_range=tv:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuv420p; IN=; K=; m=0
for f in $T/a.mp4 $(for d in ${D#* }; do echo $O/$d.mp4; done) $KORT; do IN="$IN -i $f"; K="$K[$m:v]$C[v$m];"; m=$((m+1)); done
for ((i=0;i<m;i++)); do K="$K[v$i]"; done
ffmpeg -nostdin -v error -y $IN -filter_complex "${K}concat=n=$m:v=1,setparams=range=tv:colorspace=smpte170m:color_primaries=smpte170m:color_trc=smpte170m[v]" -map "[v]" -an -c:v libx264 -preset $X -crf 17 $O/bild.mp4
ffmpeg -nostdin -v error -y -i $O/bild.mp4 -i $GAMMAL -map 0:v -map 1:a -c copy -movflags +faststart film/avsnitt-$A-ogon.mp4
echo "$A rutor $(n film/avsnitt-$A-ogon.mp4), gamla $(n $GAMMAL) $(date +%T)"
