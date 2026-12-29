#!/bin/bash
# Dinoland 1 på ett annat språk (en, de, pl): samma bild vid omräknade tider (?en i index.html, verktyg/en-tid.mjs, <l>/langder.json), en del i taget,
# ljudet i samma kedja som rendera-hel.sh, prenumerera-kortet på språket (+10 dB), Dinolands intro Flygturen över det gamla (../intro/pa-forhandsvisning.sh) och qa-film. Den svenska filmen rörs inte.
#   bash verktyg/rendera-plats.sh bash produktion/da2/stenar-till-frukten/rendera-sprak.sh en [ljud]     (ljud: bara nytt ljud och ny hopsättning, delarna finns)
#   VOL: ljudet före begränsaren, så att filmen hamnar på −14,8 LUFS som den svenska (6.7 för Shanny; svenska 9)
#   Bilden har de 16 nya ansiktsuttrycken (&uttryck), som svenska och engelska filmen sedan 26/12 (tillagt 29/12).
set -euo pipefail
cd "$(dirname "$0")/../../.."
L=$1; SCEN=produktion/da2/stenar-till-frukten; F='film=hel&lang&kritig&uttryck'; T=$SCEN/kritig/delar-$L; UT=$SCEN/kritig/dinoland-stenar-till-frukten-$L.mp4; mkdir -p $T
KORT=produktion/da2/outro/prenumerera-dinoland-$L.mp4; [ -f $KORT ]
R() { node produktion/three-rum/render.mjs $SCEN --$L --fraga "$F" "$@"; }
# kortet börjar vid svenska 223,0 s (0,6 s svart efter kritringen)
SLUT=$(R --tider | node -e 'const l=JSON.parse(require("fs").readFileSync(0)).en.langd; console.log((Math.floor((l[1]-(l[0]-223))*30)/30).toFixed(4))'); N=$(python3 -c "import math; print(math.ceil($SLUT/40))"); echo "slut $SLUT, $N delar"
if [ "${2:-}" != ljud ]; then for ((i=0; i<N; i++)); do R --fran $((i*40)) --till "$(python3 -c "print(min($SLUT, ($i+1)*40))")" --ut $T/d$i.mp4 > $T/d$i.log 2>&1 || { echo "FEL del $i"; tail -5 $T/d$i.log; exit 1; }; echo "del $i $(date +%T)"; done; fi
R --bara-ljud > $T/ljud.log 2>&1
: > $T/lista.txt; for ((i=0; i<N; i++)); do echo "file 'd$i.mp4'" >> $T/lista.txt; done
ST=aformat=sample_rates=48000:channel_layouts=stereo
ffmpeg -y -loglevel error -f concat -safe 0 -i $T/lista.txt -i $SCEN/stenar-till-frukten-$L-effekter.wav -i $KORT -filter_complex \
  "[0:v]setpts=PTS-STARTPTS,trim=0:$SLUT[f];[2:v]scale=1920:1080:out_range=pc:out_color_matrix=smpte170m,fps=30,setsar=1,format=yuvj420p[k];[f]scale=out_range=pc,setsar=1,format=yuvj420p[g];[g][k]concat=n=2:v=1[v];
   [1:a]$ST,volume=${VOL:-6.7}dB,alimiter=limit=0.8:attack=5:release=80:level=false,apad,atrim=0:$SLUT,afade=t=out:st=$(python3 -c "print($SLUT-0.5)"):d=0.5[a];[2:a]$ST,volume=10dB,alimiter=limit=0.8:attack=5:release=80:level=false[b];[a][b]concat=n=2:v=0:a=1[l]" \
  -map '[v]' -map '[l]' -c:v h264_videotoolbox -b:v 14M -c:a aac -b:a 192k -movflags +faststart $T/ny.mp4
case $L in en) UNDER="Episode 1";; de) UNDER="Folge 1";; pl) UNDER="Odcinek 1";; esac
rm -f $T/ny-intro.mp4; LK_HAR_PLATS=1 bash produktion/da2/intro/pa-forhandsvisning.sh $T/ny.mp4 "$UNDER" $T/ny-intro.mp4
mv $T/ny-intro.mp4 $UT; rm $T/ny.mp4; ffprobe -v error -show_entries stream=codec_type,duration,nb_frames -of csv=p=0 $UT
