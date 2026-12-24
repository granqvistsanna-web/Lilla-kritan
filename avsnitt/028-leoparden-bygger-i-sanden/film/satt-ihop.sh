#!/bin/bash
# Sätter ihop avsnitt 028 (efter film/rendera.sh): det gemensamma bilderbok-introt (produktion/youtube/bilderbok-intro:
# intro.mp4 och intro-effekter.wav med jingeln, popp och glitter) och sedan scenen med dess
# effekter (Malins repliker, ljudeffekterna och vågorna ligger i scener/stranden/stranden-effekter.wav).
# Mixen som 020: introts ljud och effekterna +6 dB, scenens förskjutna med introts längd (läses ur filen); mastras till −14 LUFS / −1,5 dBTP (loudnorm i två pass).
set -e
cd "$(dirname "$0")/.."
# --en: engelska versionen (som 024): introt "Little Animal Stories!" med leoparden (intro-en-leoparden-lova), stranden-en och sist
# prenumerera-kortet på engelska (prenumerera-en; den svenska filmen har inget kort och är orörd) → film/avsnitt-028-en.mp4 (2026-12-05)
# --pl [--snabb] [utfil]: polska versionen (2026-12-16, som 020): scenen stranden-pl, sedan prenumerera-pl sist, utan intro (inget polskt intro än)
# → film/avsnitt-028-pl-snabb.mp4 (med --snabb) eller film/avsnitt-028-pl.mp4. Mixad och mastrad som --en.
if [ "$1" = --pl ]; then
  shift; SN=""; if [ "$1" = --snabb ]; then SN=-snabb; shift; fi
  UT=${1:-film/avsnitt-028-pl$SN.mp4}
  PREN=../../produktion/youtube/prenumerera
  langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
  T=film/.tmp-pl; mkdir -p $T
  V="-c:v libx264 -crf 18 -pix_fmt yuv420p -r 30 -an"
  ffmpeg -loglevel error -y -i scener/stranden/stranden-pl.mp4 -vf scale=1920:1080:out_range=tv $V $T/01.mp4
  ffmpeg -loglevel error -y -i $PREN/prenumerera-pl.mp4 -vf scale=1920:1080:out_range=tv $V $T/02.mp4
  printf "file '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
  ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
  SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
  PS=$(awk "BEGIN{printf \"%d\", $SC*1000}")
  ffmpeg -loglevel error -y -i scener/stranden/stranden-pl-effekter.wav -i $PREN/prenumerera-pl-effekter.wav -filter_complex \
    "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[e];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[e][p]amix=inputs=2:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
    -map "[a]" -c:a pcm_s24le $T/mix.wav
  M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
  v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
  ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
    "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.66:attack=5:release=50:level=false[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
  rm -rf $T
  langd $UT; exit
fi
X=""; IN0=intro; R=""; [ "$1" = --en ] && X=-en && IN0=intro-en-leoparden-lova && R=:out_range=tv && shift
[ "$1" = --de ] && X=-de && IN0=intro-de-leoparden-lova && R=:out_range=tv && shift   # tyska: som --en → film/avsnitt-028-de.mp4 (2026-12-24)
# R: allt i tv-omfång som 027 (introt och kortet är pc, qa: färgomfång blandat, 2026-12-05)
LIM=0.8; [ -n "$X" ] && LIM=0.66   # EN: limitern som 054/058 (−2,5 dBTP); svenska orörd
UT=${UT:-film/avsnitt-028$X.mp4}   # förhandsvisning: UT=film/forhands-028.mp4
INTRO=../../produktion/youtube/bilderbok-intro
PREN=../../produktion/youtube/prenumerera
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp; mkdir -p $T
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i $INTRO/$IN0.mp4 -vf scale=1920:1080$R $V $T/00.mp4
ffmpeg -loglevel error -y -i scener/stranden/stranden$X.mp4 -vf scale=1920:1080$R $V $T/01.mp4
if [ -n "$X" ]; then
  ffmpeg -loglevel error -y -i $PREN/prenumerera$X.mp4 -vf scale=1920:1080$R $V $T/02.mp4
  printf "file '00.mp4'\nfile '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
else
  printf "file '00.mp4'\nfile '01.mp4'\n" > $T/bild.txt
fi
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
IN=$(langd $T/00.mp4); TOT=$(langd $T/bild.mp4)
MS=$(awk "BEGIN{printf \"%d\", $IN*1000}")
if [ -n "$X" ]; then
PS=$(awk "BEGIN{printf \"%d\", ($IN+$(langd $T/01.mp4))*1000}")
ffmpeg -loglevel error -y -i $INTRO/$IN0-effekter.wav -i scener/stranden/stranden$X-effekter.wav -i $PREN/prenumerera$X-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$MS|$MS[e];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[i][e][p]amix=inputs=3:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
else
ffmpeg -loglevel error -y -i $INTRO/intro-effekter.wav -i scener/stranden/stranden-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$MS|$MS[e];[i][e]amix=inputs=2:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
fi
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=$LIM:attack=5:release=50:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
