#!/bin/bash
# Sätter ihop avsnitt 049: det gemensamma bilderbok-introt (produktion/youtube/bilderbok-intro: intro.mp4 och intro-effekter.wav
# med jingeln, popp och glitter), sedan scenens film (scener/mottagningen/mottagningen.mp4, där Malin, effekterna och bädden redan
# ligger mixade i filmens eget ljudspår) och sist prenumerera-kortet (produktion/youtube/prenumerera, svart in och svart ut efter kritirisen).
# Introts och kortets effekter +6 dB som i 052, scenens ljud oförändrat, scenens förskjutna med introts längd (läses ur filen);
# mastras till −14 LUFS / −1,5 dBTP (loudnorm i två pass, limiter sist) → film/avsnitt-049.mp4.
# Med --snabb (efter render-delat --snabb) → film/avsnitt-049-snabb.mp4, så att den godkända slutfilmen ligger kvar.
set -e
cd "$(dirname "$0")/.."
# --en: engelska versionen → film/avsnitt-049-en.mp4 (2026-12-04), i 054:s och 060:s mönster: det engelska bilderboksintrot
# (Little Animal Stories!, kaninen i fönstret), scenen mottagningen-en och prenumerera-en, mixen +6 dB och mastrad i två pass.
# Kopierad från 046 (2026-12-05). --en --snabb → film/avsnitt-049-en-snabb.mp4. Den svenska vägen nedanför är orörd.
if [ "$1" = --en ]; then
  UT=film/avsnitt-049-en.mp4; [ "$2" = "--snabb" ] && UT=film/avsnitt-049-en-snabb.mp4
  INTRO=../../produktion/youtube/bilderbok-intro/intro-en-kaninen-kanel
  PREN=../../produktion/youtube/prenumerera/prenumerera-en
  SCEN=scener/mottagningen/mottagningen-en
  langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
  T=film/.tmp-en; mkdir -p $T
  V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
  ffmpeg -loglevel error -y -i $INTRO.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/00.mp4
  ffmpeg -loglevel error -y -i $SCEN.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/01.mp4
  ffmpeg -loglevel error -y -i $PREN.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/02.mp4
  printf "file '00.mp4'\nfile '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
  ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
  IN=$(langd $T/00.mp4); SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
  MS=$(awk "BEGIN{printf \"%d\", $IN*1000}"); PS=$(awk "BEGIN{printf \"%d\", ($IN+$SC)*1000}")
  ffmpeg -loglevel error -y -i $INTRO-effekter.wav -i $SCEN-effekter.wav -i $PREN-effekter.wav -filter_complex \
    "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$MS|$MS[e];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[i][e][p]amix=inputs=3:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
    -map "[a]" -c:a pcm_s24le $T/mix.wav
  M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
  v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
  ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
    "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
  rm -rf $T
  langd $UT
  exit 0
fi
# --de: tyska versionen (Kleine Kreide) → film/avsnitt-049-de.mp4 (16/12), som --en: tyska bilderboksintrot intro-de-kaninen-kanel, scenen mottagningen-de, prenumerera-de.
# --de --snabb → film/avsnitt-049-de-snabb.mp4.
if [ "$1" = --de ]; then
  UT=film/avsnitt-049-de.mp4; [ "$2" = "--snabb" ] && UT=film/avsnitt-049-de-snabb.mp4
  INTRO=../../produktion/youtube/bilderbok-intro/intro-de-kaninen-kanel
  PREN=../../produktion/youtube/prenumerera/prenumerera-de
  SCEN=scener/mottagningen/mottagningen-de
  langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
  T=film/.tmp-de; mkdir -p $T
  V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
  ffmpeg -loglevel error -y -i $INTRO.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/00.mp4
  ffmpeg -loglevel error -y -i $SCEN.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/01.mp4
  ffmpeg -loglevel error -y -i $PREN.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/02.mp4
  printf "file '00.mp4'\nfile '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
  ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
  IN=$(langd $T/00.mp4); SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
  MS=$(awk "BEGIN{printf \"%d\", $IN*1000}"); PS=$(awk "BEGIN{printf \"%d\", ($IN+$SC)*1000}")
  ffmpeg -loglevel error -y -i $INTRO-effekter.wav -i $SCEN-effekter.wav -i $PREN-effekter.wav -filter_complex \
    "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$MS|$MS[e];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[i][e][p]amix=inputs=3:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
    -map "[a]" -c:a pcm_s24le $T/mix.wav
  M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
  v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
  ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
    "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
  rm -rf $T
  langd $UT
  exit 0
fi
# --pl: polska versionen → film/avsnitt-049-pl.mp4 (15/12), utan intro (inget polskt serieintro än): scenen mottagningen-pl, sedan prenumerera-pl,
# mixen +6 dB och mastrad i två pass som --en. --pl --snabb → film/avsnitt-049-pl-snabb.mp4. Övriga vägar är orörda.
if [ "$1" = --pl ]; then
  UT=film/avsnitt-049-pl.mp4; [ "$2" = "--snabb" ] && UT=film/avsnitt-049-pl-snabb.mp4
  PREN=../../produktion/youtube/prenumerera/prenumerera-pl
  SCEN=scener/mottagningen/mottagningen-pl
  langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
  T=film/.tmp-pl; mkdir -p $T
  V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
  ffmpeg -loglevel error -y -i $SCEN.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/01.mp4
  ffmpeg -loglevel error -y -i $PREN.mp4 -vf scale=1920:1080:out_range=tv -color_range tv $V $T/02.mp4
  printf "file '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
  ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
  SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
  PS=$(awk "BEGIN{printf \"%d\", $SC*1000}")
  ffmpeg -loglevel error -y -i $SCEN-effekter.wav -i $PREN-effekter.wav -filter_complex \
    "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB[e];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[e][p]amix=inputs=2:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
    -map "[a]" -c:a pcm_s24le $T/mix.wav
  M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
  v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
  ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
    "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
  rm -rf $T
  langd $UT
  exit 0
fi
UT=film/avsnitt-049.mp4; [ "$1" = "--snabb" ] && UT=film/avsnitt-049-snabb.mp4
SCEN=scener/mottagningen/mottagningen.mp4
INTRO=../../produktion/youtube/bilderbok-intro
PREN=../../produktion/youtube/prenumerera
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
T=film/.tmp; mkdir -p $T
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i $INTRO/intro.mp4 -vf scale=1920:1080 $V $T/00.mp4
ffmpeg -loglevel error -y -i $SCEN -vf scale=1920:1080 $V $T/01.mp4
ffmpeg -loglevel error -y -i $PREN/prenumerera.mp4 -vf scale=1920:1080 $V $T/02.mp4
printf "file '00.mp4'\nfile '01.mp4'\nfile '02.mp4'\n" > $T/bild.txt
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
IN=$(langd $T/00.mp4); SC=$(langd $T/01.mp4); TOT=$(langd $T/bild.mp4)
MS=$(awk "BEGIN{printf \"%d\", $IN*1000}"); PS=$(awk "BEGIN{printf \"%d\", ($IN+$SC)*1000}")
ffmpeg -loglevel error -y -i $INTRO/intro-effekter.wav -i $SCEN -i $PREN/prenumerera-effekter.wav -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,adelay=$MS|$MS[e];[2:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PS|$PS[p];[i][e][p]amix=inputs=3:duration=longest:normalize=0,apad,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.76:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
rm -rf $T
langd $UT
