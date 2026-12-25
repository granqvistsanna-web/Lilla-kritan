#!/bin/bash
# Källorna till Mix 9, utkast 9 (Sanna 2026-12-25): kort Borsta bondgården sist, 113 Borsta tänderna! in, sångintro v2 och fem Gissa ljudet.
# Kör: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/mix-9/bygg-utkast-9.sh   (kör om när 113 är slutrenderad)
set -e
cd "$(dirname "$0")"; R=../../../..; A=$R/avsnitt; GL=..; T=$(mktemp -d); trap 'rm -rf $T' EXIT
V="-c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -r 30 -color_range tv"
FF="ffmpeg -nostdin -loglevel error -y"
F113=${F113:-$A/113-borsta-tanderna-i-tva-minuter/film/113-forhandsvisning-tandkram.mp4}   # förhandsvisning 960×540, byt mot slutrenderingen

# 031 kort, 71,9 s: öppningen, grisen, alla tre, slutet och dansen. Filmtid = sångtid + 8,6.
# Ljudet hoppar 86,4 s (36 takter) efter grisens "Hurra!": lammets refräng är samma refräng. Lammets slut syns 1,07 s in efter hoppet,
# så där spelas grisens sista leende baklänges i stället (32 rutor). Sist filmens egen kritiris till svart, för prenumerera-kortet.
kort031() {
  $FF -i $A/031-borsta-borsta-bondgarden/film/avsnitt-031.mp4 -filter_complex "
    [0:v]split=3[x][y][z];[x]trim=start_frame=258:end_frame=1458,setpts=PTS-STARTPTS[a];
    [y]trim=start_frame=1426:end_frame=1458,setpts=PTS-STARTPTS,reverse[b];
    [z]trim=start_frame=4082,setpts=PTS-STARTPTS[c];[a][b][c]concat=n=3:v=1[v];
    [0:a]aresample=48000,asplit[p][q];[p]atrim=8.6:48.62,asetpts=PTS-STARTPTS[pa];[q]atrim=start=134.98,asetpts=PTS-STARTPTS[qa];[pa][qa]acrossfade=d=0.04:c1=qsin:c2=qsin[s]" \
    -map "[v]" -map "[s]" $V -c:a aac -b:a 256k kallor/031-kort.mp4; }
# 113 hel: irisen börjar 164,67, bilden fryst därifrån till 165,8 (sången är tyst från 165,5)
b113() { $FF -i "$F113" -filter_complex "[0:v]scale=1920:1080:flags=lanczos,trim=end=164.6,setpts=PTS-STARTPTS,tpad=stop_mode=clone:stop_duration=1.2[v];[0:a]atrim=end=165.8[s]" -map "[v]" -map "[s]" $V -c:a aac -b:a 256k kallor/113-fryst.mp4; }
# 075 öppnas ur introts gröna kritsvep (som fordon-mix/kallor/oppna.sh)
b075() {
  $FF -i kallor/075.mp4 -i $R/verktyg/kritovergang/bilder/a-3f9b3c.mov -filter_complex "[1:v]trim=start_frame=27,setpts=PTS-STARTPTS[u];[0:v]fps=30[b];[b][u]overlay=eof_action=pass[v]" -map "[v]" -an $V kallor/075-oppnad.mp4
  $FF -i kallor/075-effekter.wav -i $R/assets/ljud/effekter/swoosh/swoosh-1.m4a -filter_complex "[1:a]adelay=80:all=1,volume=-20dB[s];[0:a][s]amix=inputs=2:duration=first:normalize=0[a]" -map "[a]" -ar 48000 -ac 2 kallor/075-oppnad-effekter.wav; }
# Gissa ljudet: klippen saknar musik, här får vart och ett samma låga spår som i filmerna, och 0,7 s tomt papper före övergången
ljud() {   # $1 mapp $2 sak
  local k=$GL/$1/klipp/$2.mp4 L; L=$(ffprobe -v error -show_entries format=duration -of csv=p=0 $k); L=$(awk "BEGIN{print $L+0.7}")
  python3 $GL/gissa-ljudet-v2/musik.py $GL/$1/klipp/$2.tyst 0 $L $T/$2.wav >/dev/null
  local g; g=$(awk "BEGIN{print -14.5-($(ffmpeg -nostats -i $k -vn -af ebur128 -f null - 2>&1 | grep -A3 Summary | awk '/I:/{print $2}'))}")
  $FF -i $k -i $T/$2.wav -filter_complex "[0:v]tpad=stop_mode=clone:stop_duration=0.7[v];[0:a]aresample=48000,volume=${g}dB,apad[l];[1:a][l]amix=inputs=2:duration=first:normalize=0,alimiter=limit=0.84:level=false[s]" \
    -map "[v]" -map "[s]" $V -c:a aac -b:a 256k kallor/ljud-$2.mp4; }
if [ -n "$1" ]; then "$@"; exit; fi   # bara en del: bygg-utkast-9.sh b075
kort031 & P1=$!; b113 & P2=$!; b075 & P3=$!; wait $P1; wait $P2; wait $P3
P=(); for s in hona tag bi mus; do ljud gissa-ljudet-v2 $s & P+=($!); done; ljud gissa-ljudet-hemma tandborste & P+=($!); for p in "${P[@]}"; do wait $p; done
for f in kallor/{031-kort,113-fryst,075-oppnad,ljud-hona,ljud-tag,ljud-bi,ljud-mus,ljud-tandborste}.mp4; do echo "$f $(ffprobe -v error -show_entries stream=codec_type,duration -of csv=p=0 $f | tr '\n' ' ')"; done
