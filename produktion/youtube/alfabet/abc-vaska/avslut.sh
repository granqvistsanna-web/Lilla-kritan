#!/bin/bash
# Lägger slutet på en färdig ABC väska-film: kritövergången in i rummet framme (g1), kritirisen i slutet och prenumerera-kortet.
#   bash ../../../../verktyg/rendera-plats.sh bash avslut.sh <bokstav> <film.mp4> [--mitt x,y] [--ring r] [--typ c-000000] [--ut ut.mp4]
# --mitt: där irisen stannar och sluter sig (1920 × 1080), älgens mitt (magen) i sista slaget. --ring: ringens radie (350 rymmer älgen). --typ: övergången ur verktyg/kritovergang (c = regnbåge).
# Filmen läses bara: resultatet blir <film>-klar.mp4 bredvid. Samma upplösning, så både förhandsvisning och full. Rendera om filmen? Kör om skriptet.
set -euo pipefail
[ $# -ge 2 ] || { sed -n 2,5p "$0"; exit 1; }
B=$1; FILM=$2; UT=${2%.mp4}-klar.mp4; MITT=960,610; RING=350; TYP=c-000000; shift 2
while [ $# -gt 1 ]; do case $1 in --mitt) MITT=$2;; --ring) RING=$2;; --typ) TYP=$2;; --ut) UT=$2;; *) echo "okänt: $1"; exit 1;; esac; shift 2; done
ROT=$(cd "$(dirname "$0")/../../../.." && pwd); KO=$ROT/verktyg/kritovergang; E=$ROT/assets/ljud/effekter; KORT=$ROT/produktion/youtube/prenumerera/prenumerera.mp4
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT
pr() { ffprobe -v error -select_streams v:0 -show_entries "stream=$1" -of csv=p=0 "$2" | tr -d ','; }
tid() { "$ROT/target-rust/release/abc_vaska_$B" tid "$1" | awk 'NR==1{print $2}'; }
W=$(pr width "$FILM"); H=$(pr height "$FILM"); L=$(pr duration "$FILM"); G1=$(tid g1); SLUT=$("$ROT/target-rust/release/abc_vaska_$B" tid | awk '/^slut/{print $2}')
# tiderna kommer ur programmet: är det byggt efter filmen hamnar övergången fel, så då stannar skriptet
awk "BEGIN{d=$L-$SLUT; exit !(d<0.1 && d>-0.1)}" || { echo "filmen är $L s men abc_vaska_$B säger $SLUT s: rendera om filmen eller bygg om"; exit 1; }
[ -f "$KO/bilder/$TYP.mov" ] || node "$KO/render.mjs" "$TYP" >&2
# kritirisen: som i recept 3 (kort.rs): krymper till en ring på 1,1 s, står 0,35 s, sluter sig på 0,5 s, svart 0,4 s
uv run -q --with pillow python - "$MITT" "$RING" <<'P' | ffmpeg -v error -y -f rawvideo -pix_fmt rgba -s 1920x1080 -r 30 -i - -c:v qtrle "$T/iris.mov"
import sys, math
from PIL import Image, ImageDraw
x, y = map(float, sys.argv[1].split(',')); R = float(sys.argv[2])   # 350 rymmer hela älgen med hornen
mj = lambda u: (lambda u: u * u * (3 - 2 * u))(min(1, max(0, u)))
for i in range(71):
    s = i / 30; r = 1400 + (R - 1400) * mj(s / 1.1) if s < 1.45 else R * (1 - mj((s - 1.45) / 0.5))
    im = Image.new('RGBA', (3840, 2160), (16, 16, 16, 255))
    if r > 1:
        p = [(2 * (x + math.cos(a) * r * (1 + .07 * math.sin(9 * a + .8 * s))), 2 * (y + math.sin(a) * r * (1 + .07 * math.sin(9 * a + .8 * s)))) for a in (k * math.pi / 180 for k in range(361))]
        d = ImageDraw.Draw(im); d.polygon(p, fill=(16, 16, 16, 0)); d.line(p, fill=(255, 248, 224, 255), width=int(2 * min(r / 4, 14)), joint='curve')
    sys.stdout.buffer.write(im.resize((1920, 1080), Image.BOX).tobytes())
P
S=$(awk "BEGIN{print $G1-0.9}"); I=$(awk "BEGIN{print $L-71/30}"); MS=$(awk "BEGIN{printf \"%d\", $S*1000}")
PF=$(pr pix_fmt "$FILM"); OMR=$(pr color_range "$FILM"); [ "$OMR" = pc ] || OMR=tv
# bild
ffmpeg -v error -y -i "$FILM" -i "$KO/bilder/$TYP.mov" -i "$T/iris.mov" -i "$KORT" -filter_complex "\
[1:v]fps=30,scale=$W:$H,setpts=PTS-STARTPTS+$S/TB[o];[2:v]scale=$W:$H,setpts=PTS-STARTPTS+$I/TB[i];\
[0:v]fps=30,setsar=1[f];[f][o]overlay=eof_action=pass[a];[a][i]overlay=eof_action=pass,scale=out_range=$OMR,format=$PF,setsar=1[b];\
[3:v]fps=30,scale=$W:$H:out_range=$OMR,format=$PF,setsar=1[k];[b][k]concat=n=2:v=1:a=0[v]" -map "[v]" -an -r 30 -c:v libx264 -preset veryfast -crf 18 -color_range $OMR "$T/v.mp4"
# ljud: övergångens fyra kritdrag och swoosh (som skarv.sh), allt till −15 LUFS med toppen under −1,5 dB, kortet behåller sin nivå
F=aresample=48000,aformat=channel_layouts=stereo; K=$E/skrrrrt-kort/skrrrrt-kort
ffmpeg -v error -y -i "$FILM" -i $K-1.m4a -i $K-2.m4a -i $K-3.m4a -i $K-4.m4a -i $E/swoosh/swoosh-1.m4a -filter_complex \
 "[2]adelay=185:all=1[b];[3]adelay=370:all=1[c];[4]adelay=555:all=1[d];[5]adelay=980:all=1,volume=0.6[h];[1][b][c][d][h]amix=inputs=5:normalize=0,volume=-10dB,$F,adelay=$MS:all=1[s];[0:a]$F,apad,atrim=0:$L[f];[f][s]amix=inputs=2:duration=first:normalize=0[l]" -map "[l]" "$T/f.wav"
lufs() { ffmpeg -hide_banner -nostats -i "$1" -af ebur128 -f null - 2>&1 | awk '/^ +I:/{print $2}'; }
G=$(awk "BEGIN{print -15-($(lufs "$T/f.wav"))}")
for _ in 1 2; do ffmpeg -v error -y -i "$T/f.wav" -af "volume=${G}dB,aresample=192000,alimiter=limit=0.77:level=false,aresample=48000" -c:a pcm_s16le "$T/n.wav"; G=$(awk "BEGIN{print $G-15-($(lufs "$T/n.wav"))}"); done
ffmpeg -v error -y -i "$T/v.mp4" -i "$T/n.wav" -i "$KORT" -filter_complex "[1:a]$F[a];[2:a]$F[b];[a][b]concat=n=2:v=0:a=1[l]" -map 0:v -map "[l]" -c:v copy -c:a aac -b:a 192k -movflags +faststart "$UT"
echo "$UT: övergång $G1 s, iris från $I s, kort från $L s, film $(pr duration "$UT") s, bildrutor $(pr nb_frames "$UT")"
