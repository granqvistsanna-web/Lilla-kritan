#!/bin/bash
# Sätter ihop avsnitt 057 (efter film/rendera.sh): det gemensamma bilderbok-introt (produktion/youtube/bilderbok-intro:
# intro.mp4 och intro-effekter.wav med jingeln, popp och glitter) och sedan scenen med dess
# effekter (Malins repliker, ljudeffekterna och badrumsljudet ligger i scener/badet/badet-effekter.wav).
# Sist prenumerera-kortet (produktion/youtube/prenumerera, svart in och svart ut efter kritirisen). Bilderboken har inget outro än
# (format/bilderbok.md, Öppet), så kortet är det sista.
# Mixen som 020: introts ljud och effekterna +6 dB, scenens förskjutna med introts längd (läses ur filen); mastras till −14 LUFS / −1,5 dBTP (loudnorm i två pass).
set -e
cd "$(dirname "$0")/.."
# --en: engelska versionen (intro-en, badet-en, prenumerera-en) → film/avsnitt-057-en.mp4 (2026-12-04, som 054)
X=""; [ "$1" = --en ] && X=-en
IN_NAMN=intro; [ -n "$X" ] && IN_NAMN=intro-en-katten-kaj   # engelska: kattens eget intro (Little Animal Stories!, 4,8 s), 2026-12-04
[ "$1" = --de ] && X=-de && IN_NAMN=intro-de-katten-kaj && shift   # tyska: Kleine Tiergeschichten! (2026-12-13)
# --pl [--snabb]: polska versionen (intro-pl-katten-kaj, badet-pl, prenumerera-pl) → film/avsnitt-057-pl[-snabb].mp4 (2026-12-23)
[ "$1" = --pl ] && X=-pl && IN_NAMN=intro-pl-katten-kaj && shift
SN=""; [ "$1" = --snabb ] && SN=-snabb
UT=film/avsnitt-057$X$SN.mp4
INTRO=../../produktion/youtube/bilderbok-intro
PREN=../../produktion/youtube/prenumerera
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp; mkdir -p $T
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i $INTRO/$IN_NAMN.mp4 -vf scale=1920:1080:out_range=tv $V $T/00.mp4
ffmpeg -loglevel error -y -i scener/badet/badet$X.mp4 -vf scale=1920:1080:out_range=tv $V $T/01.mp4
ffmpeg -loglevel error -y -i $PREN/prenumerera$X.mp4 -vf scale=1920:1080:out_range=tv $V $T/02.mp4
printf "file '00.mp4'\nfile '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
IN=$(langd $T/00.mp4); SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
MS=$(awk "BEGIN{printf \"%d\", $IN*1000}"); PS=$(awk "BEGIN{printf \"%d\", ($IN+$SC)*1000}")
ffmpeg -loglevel error -y -i $INTRO/$IN_NAMN-effekter.wav -i scener/badet/badet$X-effekter.wav -i $PREN/prenumerera$X-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$MS|$MS[e];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[i][e][p]amix=inputs=3:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
