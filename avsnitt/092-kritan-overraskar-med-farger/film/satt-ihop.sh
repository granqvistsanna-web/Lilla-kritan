#!/bin/bash
# Sätter ihop avsnitt 092: sångintro v2 (intro/intro-v2.mp4, 8,7 s med jingeln och effekterna, titeln "Kritan överraskar med färger"), scenen rummet med dess
# effekter (Malin, ljuden, ABC-bädden och hemmaljudet ligger i scener/rummet/rummet-effekter.wav; scenen slutar med kritirisen runt
# kaninen), prenumerera-kortet och sist bilderboksoutrot med kaninen som vinkar (produktion/youtube/bilderbok-outro, outro-kaninen-kanel).
# Mixen som 058 och 070: introts ljud som det är (jingeln och effekterna ligger i filen), allt annat +6 dB, −14 LUFS / −1,5 dBTP, limiter 0,66.
# Introt: bash produktion/youtube/sang-intro-v2/fframes/render.sh turkos "Kritan överraskar med färger" <avsnittet>/intro/intro-v2.mp4
# Kör efter introt ovan och scenen (render-delat.mjs / molnrender.sh, eller --snabb för förhandsvisningen).
#   bash film/satt-ihop.sh [utfil]     → film/avsnitt-092.mp4
set -e
ffmpeg() { command ffmpeg -nostdin "$@"; }
cd "$(dirname "$0")/.."
UT=${1:-film/avsnitt-092.mp4}
PREN=../../produktion/youtube/prenumerera
OUTRO=../../produktion/youtube/bilderbok-outro/outro-kaninen-kanel
[ -f $OUTRO.mp4 ] || { echo "rendera outrot först: (cd produktion/youtube/bilderbok-outro && bash ../../../verktyg/rendera-plats.sh ./render.sh kaninen-kanel)"; exit 1; }
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp; rm -rf $T; mkdir -p $T
V="-c:v libx264 -crf 18 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i intro/intro-v2.mp4 -vf scale=1920:1080:out_range=tv $V $T/00.mp4
ffmpeg -loglevel error -y -i scener/rummet/rummet.mp4 -vf scale=1920:1080:out_range=tv $V $T/01.mp4
ffmpeg -loglevel error -y -i $PREN/prenumerera.mp4 -vf scale=1920:1080:out_range=tv $V $T/02.mp4
ffmpeg -loglevel error -y -i $OUTRO.mp4 -vf scale=1920:1080:out_range=tv $V $T/03.mp4
printf "file '00.mp4'\nfile '01.mp4'\nfile '02.mp4'\nfile '03.mp4'\n" > $T/bild.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
IN=$(langd $T/00.mp4); SC=$(langd $T/01.mp4); PR=$(langd $T/02.mp4); TOT=$(langd $T/bild.mp4)
ms() { awk "BEGIN{printf \"%d\", ($1)*1000}"; }
MS=$(ms $IN); PS=$(ms "$IN+$SC"); OS=$(ms "$IN+$SC+$PR")
ST="aformat=sample_rates=48000:channel_layouts=stereo"
ffmpeg -loglevel error -y -i intro/intro-v2.mp4 -i scener/rummet/rummet-effekter.wav -i $PREN/prenumerera-effekter.wav -i $OUTRO-effekter.wav -filter_complex \
  "[0:a]$ST,atrim=0:$IN[j];[1:a]$ST,volume=6dB,adelay=$MS|$MS[e];[2:a]$ST,volume=6dB,adelay=$PS|$PS[p];[3:a]$ST,volume=6dB,adelay=$OS|$OS[o];[j][e][p][o]amix=inputs=4:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.66:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
