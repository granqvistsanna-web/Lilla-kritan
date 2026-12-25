#!/bin/bash
# Sätter ihop en ABC-film: renderar bara om slutet (från --fran, annars de sista 8 s av scenen), byter hela ljudspåret
# mot scenens och lägger prenumerera-kortet sist. Kan köras om: allt efter klippet byts ut, kortet dubbleras aldrig.
#   bash satt-ihop.sh abc-a-recept-3 [--fran 222]   eller   … --bara-ljud (bilden i en ihopsatt film rörs inte)
# Samma upplösning som filmen som finns (förhandsvisning --snabb eller full). Den gamla filmen hamnar i aldre/.
#   --en (var som helst): engelska versionen, <scen>-en.mp4 med prenumerera-en.mp4 (render.mjs --en, scenens ?en). 2026-12-05. --de likadant för tyska (2026-12-25).
set -euo pipefail
EN=; A=(); for a in "$@"; do case "$a" in --en|--de) EN=$a;; *) A+=("$a");; esac; done; set -- "${A[@]}"; X=${EN:+-${EN#--}}
cd "$(dirname "$0")"; M=${1%/}; N=$(basename "$M"); FILM=$M/$N$X.mp4; WAV=$M/$N$X-effekter.wav; R=../../../avsnitt/020-grisen-badar/scener/render.mjs; KORT=../prenumerera/prenumerera$X.mp4
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
pr() { ffprobe -v error -select_streams v -show_entries "stream=$1" -of csv=p=0 "$2" | tr -d ','; }
B=$(pr width "$FILM"); H=$(pr height "$FILM"); FPS=$(pr r_frame_rate "$FILM"); SNABB=; KOD="-preset medium -crf 18"
[ "$B" = 960 ] && { SNABB=--snabb; KOD="-preset veryfast -crf 23"; }
node $R "$M" --bara-ljud $EN >/dev/null
SLUT=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$WAV")
if [ "${2:-}" != --bara-ljud ]; then
FRAN=$(python3 -c "print($SLUT-8)"); [ "${2:-}" = --fran ] && FRAN=$3
K=$(ffprobe -v error -select_streams v -skip_frame nokey -show_entries frame=pts_time -of csv=p=0 "$FILM" | tr -d ',' | awk -v f="$FRAN" '$1<=f{k=$1}END{print k}')
FORE=$(ls "$M"/*.mp4); node $R "$M" $SNABB $EN --fran "$K" >/dev/null 2>&1
BIT=$(ls -t "$M"/"$N$X"-"${K%%.*}"*.mp4 | head -1); grep -qxF "$BIT" <<<"$FORE" && { echo "ingen ny bit renderad"; exit 1; }
node $R "$M" --bara-ljud $EN >/dev/null   # biten kan ha skrivit över ljudspåret
PF=$(pr pix_fmt "$FILM"); OMR=pc; [ "$PF" = yuv420p ] && OMR=tv   # molnets film är yuv420p (tv), den lokala yuvj420p (pc): biten och kortet följer filmen
V="-c:v libx264 $KOD -pix_fmt $PF -color_range $OMR -bsf:v h264_mp4toannexb"
ffmpeg -v error -i "$FILM" -an -c:v copy -bsf:v h264_mp4toannexb -frames:v "$(python3 -c "print(round($K*${FPS}))")" -f mpegts "$T/1.ts"
if [ "$(pr pix_fmt "$BIT")" = "$PF" ]; then ffmpeg -v error -i "$BIT" -an -c:v copy -bsf:v h264_mp4toannexb -f mpegts "$T/2.ts"
else ffmpeg -v error -i "$BIT" -an -vf "scale=out_range=$OMR,format=$PF" ${V/-crf 18/-crf 15} -f mpegts "$T/2.ts"; fi
ffmpeg -v error -i "$KORT" -an -vf "fps=$FPS,scale=$B:$H:out_range=$OMR,format=$PF" $V -f mpegts "$T/3.ts"
fi
lufs() { ffmpeg -hide_banner -nostats -i "$1" -af ebur128 -f null - 2>&1 | awk '/^ +I:/{print $2}'; }
# scenen lyfts till −15 LUFS, topp under −1,5 dB (receptet); limitern tar lite nivå, så lyftet räknas om två gånger. Kortet behåller sin nivå.
G=$(python3 -c "print(-15-($(lufs "$WAV")))")
for _ in 1 2 3; do ffmpeg -v error -y -i "$WAV" -af "atrim=0:$SLUT,volume=${G}dB,aresample=192000,alimiter=limit=0.77:level=false,aresample=48000,aformat=sample_fmts=s16:channel_layouts=stereo" "$T/s.wav"; G=$(python3 -c "print($G-15-($(lufs "$T/s.wav")))"); done
ffmpeg -v error -i "$T/s.wav" -i "$KORT" -filter_complex "[0:a]aresample=48000,aformat=channel_layouts=stereo[a];[1:a]aresample=48000,aformat=channel_layouts=stereo[b];[a][b]concat=n=2:v=0:a=1" "$T/l.wav"
[ "${2:-}" = --bara-ljud ] && IN="$FILM" || IN="concat:$T/1.ts|$T/2.ts|$T/3.ts"
ffmpeg -v error -i "$IN" -i "$T/l.wav" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart "$T/ut.mp4"
mkdir -p "$M/aldre"; [ "${2:-}" = --bara-ljud ] || { mv "$FILM" "$M/aldre/$N$X-fore-prenumerera.mp4"; rm "$BIT"; }
mv "$T/ut.mp4" "$FILM"
echo "$FILM: klippt vid ${K:--}, scen $SLUT s, film $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$FILM") s"
