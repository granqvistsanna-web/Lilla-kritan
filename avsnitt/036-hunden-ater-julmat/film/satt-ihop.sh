#!/bin/bash
# Sätter ihop avsnitt 036 (efter node verktyg/render-delat.mjs avsnitt/036-hunden-ater-julmat/scener/koket): det gemensamma bilderboksintrot (produktion/youtube/bilderbok-intro,
# längden läses ur filen och scenens ljud fördröjs lika mycket) och scenen, som börjar på tomt papper, med dess effekter
# (Malins repliker, hundens vov-ljud, maten, mjölken, kritan och hemmaljudet i scener/koket/koket-effekter.wav).
# Ingen sång. Joy to the World (instrumental jazz, karol-joy-to-the-world) som jämn bädd, börjar efter introt, ca −32 LUFS, ingen sänkning under rösten (feedback 2026-11-14). Mixen som 020/021: effekter +6 dB; mastras i två pass till −14 LUFS / −1,5 dBTP, AAC 192k → film/avsnitt-036.mp4.
# --en (2026-12-05, som 039/051): engelska versionen, Little Animal Stories!-introt med hunden (intro-en-hunden-hugo), scenen koket-en
# (rader.mjs med EN) och prenumerera-en sist → film/avsnitt-036-en.mp4. Julmusiken ligger under scenen, inte under kortet.
set -e
cd "$(dirname "$0")/.."
X=""; [ "$1" = --en ] && X=-en
UT=film/avsnitt-036$X.mp4
I=../../produktion/youtube/bilderbok-intro
IN_FIL=intro; [ -n "$X" ] && IN_FIL=intro-en-jul-hunden-hugo   # julversionen av Little Animal Stories! (2026-12-06)
PREN=../../produktion/youtube/prenumerera/prenumerera-en
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
test -f $I/$IN_FIL.mp4 && test -f $I/$IN_FIL-effekter.wav || { echo "bilderboksintrot saknas i $I" >&2; exit 1; }
T=film/.tmp; mkdir -p $T
V="-c:v libx264 -pix_fmt yuv420p -r 30 -an"
ffmpeg -loglevel error -y -i $I/$IN_FIL.mp4 -vf scale=1920:1080:out_range=tv $V $T/00.mp4
ffmpeg -loglevel error -y -i scener/koket/koket$X.mp4 -vf scale=1920:1080:out_range=tv $V $T/01.mp4
if [ -n "$X" ]; then
  ffmpeg -loglevel error -y -i $PREN.mp4 -vf scale=1920:1080:out_range=tv $V $T/02.mp4
  # concat-filtret, inte concat -c copy: med copy hamnade introts bildrutor inte först (039, 5/12)
  ffmpeg -loglevel error -y -i $T/00.mp4 -i $T/01.mp4 -i $T/02.mp4 -filter_complex "[0:v]setsar=1[a];[1:v]setsar=1[b];[2:v]setsar=1[c];[a][b][c]concat=n=3:v=1:a=0[v]" \
    -map "[v]" -c:v libx264 -pix_fmt yuv420p -r 30 $T/bild.mp4
  PR=$(langd $T/02.mp4); KORT="-i $PREN-effekter.wav"
else
  printf "file '00.mp4'\nfile '01.mp4'\n" > $T/bild.txt
  ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/bild.mp4
  PR=0; KORT="-f lavfi -t 0.1 -i anullsrc=r=48000:cl=stereo"
fi
IN=$(langd $T/00.mp4); TOT=$(langd $T/bild.mp4); SC=$(awk "BEGIN{print $TOT-$IN-$PR}")
MS=$(awk "BEGIN{printf \"%d\", $IN*1000}"); PMS=$(awk "BEGIN{printf \"%d\", ($TOT-$PR)*1000}")
MU=../../assets/ljud/musik/jul
ffmpeg -loglevel error -y -i $I/$IN_FIL-effekter.wav -i scener/koket/koket$X-effekter.wav -stream_loop -1 -i $MU/karol-joy-to-the-world.mp3 $KORT -filter_complex \
  "[0:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,apad[i];[1:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$MS|$MS,asetpts=N/SR/TB[e];[3:a]aformat=sample_rates=48000:channel_layouts=stereo,volume=6dB,adelay=$PMS|$PMS,asetpts=N/SR/TB[p];[i][e][p]amix=inputs=3:duration=longest:normalize=0,apad,atrim=0:$TOT[v2];\
[2:a]aformat=sample_rates=48000:channel_layouts=stereo,loudnorm=I=-32:TP=-8,aresample=48000,atrim=0:$SC,afade=t=in:d=2,afade=t=out:st=$(awk "BEGIN{print $SC-4}"):d=4,adelay=$MS|$MS,apad,asetpts=N/SR/TB,atrim=0:$TOT[mu];\
[mu][v2]amix=inputs=2:duration=longest:normalize=0,atrim=0:$TOT[a]" \
  -map "[a]" -c:a pcm_s24le $T/mix.wav
# (asetpts efter adelay: utan den blev tidsstämplarna förskjutna och ljudet slutade 3,2 s före bilden, rättat 2026-11-18 som 039)
# Mastring: −14 LUFS, true peak ≤ −1,5 dBTP. Loudnorm i två pass: mät först, sedan linjär normalisering med de mätta värdena.
M=$(ffmpeg -hide_banner -i $T/mix.wav -af loudnorm=I=-14:TP=-1.5:LRA=11:print_format=json -f null - 2>&1 | awk '/^\{/,/^\}/')
v() { echo "$M" | sed -n "s/.*\"$1\" : \"\(.*\)\".*/\1/p"; }
ffmpeg -loglevel error -y -i $T/bild.mp4 -i $T/mix.wav -filter_complex \
  "[1:a]loudnorm=I=-14:TP=-1.5:LRA=11:measured_I=$(v input_i):measured_TP=$(v input_tp):measured_LRA=$(v input_lra):measured_thresh=$(v input_thresh):offset=$(v target_offset):linear=true,aresample=48000,alimiter=limit=0.75:level=false[a]" \
  -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 192k $UT
rm -rf $T
langd $UT
