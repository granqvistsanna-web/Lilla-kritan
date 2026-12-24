#!/bin/bash
# Sätter ihop avsnitt 058 (efter molnrenderingen, verktyg/molnrender.sh): det gemensamma bilderbok-introt (produktion/youtube/bilderbok-intro:
# intro.mp4 och intro-effekter.wav med jingeln, popp och glitter) och sedan scenen med dess
# effekter (Malins repliker, ljudeffekterna och lekplatsljudet ligger i scener/lekplatsen/lekplatsen-effekter.wav).
# Sedan prenumerera-kortet (produktion/youtube/prenumerera, svart in och svart ut efter kritirisen) och sist det gemensamma bilderboksoutrot
# (produktion/youtube/bilderbok-outro, outro-pandan-pim: "lilla kritan" och pandan som vinkar, Sanna 2026-12-05 "add intro and outro"). Bara svenska; --en slutar med kortet.
# Mixen som 020: introts ljud och effekterna +6 dB, scenens förskjutna med introts längd (läses ur filen); mastras till −14 LUFS / −1,5 dBTP (loudnorm i två pass). Limitern 0,66 (som 054, EN 2026-12-05: 0,76 gav −1,3 dBTP).
set -e
cd "$(dirname "$0")/.."
# --en: engelska versionen (Little Animal Stories!-introt med pandan i fönstret, lekplatsen-en, prenumerera-en) → film/avsnitt-058-en.mp4 (2026-12-04, som 059)
# --pl [--snabb] [utfil]: polska versionen (2026-12-16): scenen lekplatsen-pl, sedan prenumerera-pl sist, utan intro och outro (inget polskt intro än)
# → film/avsnitt-058-pl-snabb.mp4 (med --snabb) eller film/avsnitt-058-pl.mp4. Mixad och mastrad som --en (limiter 0,66).
if [ "$1" = --pl ]; then
  shift; SN=""; if [ "$1" = --snabb ]; then SN=-snabb; shift; fi
  UT=${1:-film/avsnitt-058-pl$SN.mp4}
  PREN=../../produktion/youtube/prenumerera
  langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
  T=film/.tmp-pl; mkdir -p $T
  V="-c:v libx264 -crf 18 -pix_fmt yuv420p -r 30 -an"
  ffmpeg -loglevel error -y -i scener/lekplatsen/lekplatsen-pl.mp4 -vf scale=1920:1080:out_range=tv $V $T/01.mp4
  ffmpeg -loglevel error -y -i $PREN/prenumerera-pl.mp4 -vf scale=1920:1080:out_range=tv $V $T/02.mp4
  printf "file '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
  ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
  SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
  PS=$(awk "BEGIN{printf \"%d\", $SC*1000}")
  ffmpeg -loglevel error -y -i scener/lekplatsen/lekplatsen-pl-effekter.wav -i $PREN/prenumerera-pl-effekter.wav -filter_complex \
    "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[e];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[e][p]amix=inputs=2:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
    -map "[a]" -c:a pcm_s24le $T/mix.wav
  M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
  v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
  ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
    "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.66:level=false[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
  rm -rf $T
  langd $UT; exit
fi
X=""; IX=""; [ "$1" = --en ] && X=-en && IX=-en-pandan-pim && shift
[ "$1" = --de ] && X=-de && IX=-de-pandan-pim && shift   # tyska: Kleine Tiergeschichten! (2026-12-24)
UT=${1:-film/avsnitt-058$X.mp4}   # annan utfil för förhandsvisningen
INTRO=../../produktion/youtube/bilderbok-intro
PREN=../../produktion/youtube/prenumerera
OUTRO=../../produktion/youtube/bilderbok-outro/outro-pandan-pim
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp$X; mkdir -p $T
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i $INTRO/intro$IX.mp4 -vf scale=1920:1080:out_range=tv $V $T/00.mp4
ffmpeg -loglevel error -y -i scener/lekplatsen/lekplatsen$X.mp4 -vf scale=1920:1080:out_range=tv $V $T/01.mp4
ffmpeg -loglevel error -y -i $PREN/prenumerera$X.mp4 -vf scale=1920:1080:out_range=tv $V $T/02.mp4
printf "file '00.mp4'\nfile '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
[ -z "$X" ] && ffmpeg -loglevel error -y -i $OUTRO.mp4 -vf scale=1920:1080:out_range=tv $V $T/03.mp4 && echo "file '03.mp4'" >> $T/bild.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
IN=$(langd $T/00.mp4); SC=$(langd $T/01.mp4); PR=$(langd $T/02.mp4); TOT=$(langd $T/bild.mp4)
MS=$(awk "BEGIN{printf \"%d\", $IN*1000}"); PS=$(awk "BEGIN{printf \"%d\", ($IN+$SC)*1000}"); OS=$(awk "BEGIN{printf \"%d\", ($IN+$SC+$PR)*1000}")
OI=""; OF=""; ON=3; [ -z "$X" ] && OI="-i $OUTRO-effekter.wav" && OF="[3:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$OS|$OS[o];" && ON=4
ffmpeg -loglevel error -y -i $INTRO/intro$IX-effekter.wav -i scener/lekplatsen/lekplatsen$X-effekter.wav -i $PREN/prenumerera$X-effekter.wav $OI -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$MS|$MS[e];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];$OF[i][e][p]$([ $ON = 4 ] && echo '[o]')amix=inputs=$ON:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.66:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
