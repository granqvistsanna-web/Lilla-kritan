#!/bin/bash
# Julkalenderns Shorts, en per lucka: stående 1080×1920 ur luckans egen kodscen (staende.sh), ljudet ur luckans färdiga film (−14,2 LUFS),
# och ett kort stående 3D-intro före (julkalender-intro ?short, 2–3 s): dagens lucka lyser, "Idag öppnar vi lucka N!", luckan öppnas in i första bilden.
# Klippen börjar och slutar på en radskarv, mellan Malins repliker. 01 (039) har egen stående kamera (?staende), 04 ?smal, 12 är den publicerade v3 (REV).
# Kör från repots rot: bash produktion/youtube/shorts/jul-luckor/klipp.sh [01 06 …]   (utan nummer: alla). Klippet utan intro sparas i bit/, kör INTRO=1 för att bara göra om introt.
set -euo pipefail
O=produktion/youtube/shorts/jul-luckor/bit; U=produktion/youtube/shorts/jul-luckor; mkdir -p $O
UTAN_IN=1
# nr|namn|filmen|scenen|scenens start i filmen|från|till (scentid)|fast|kam|SIDA eller REV
RADER=$(cat <<'R'
01|kaninen-aker-pulka|avsnitt/039-kaninen-aker-pulka/film/avsnitt-039.mp4|avsnitt/039-kaninen-aker-pulka/scener/pulka|0|201.1|237.45|0-300:960||SIDA=?staende
04|grisen-och-bjornen-aker|produktion/youtube/shorts/jul/05-grisen-pulka/05-grisen-pulka.mp4|produktion/youtube/shorts/jul/05-grisen-pulka|0|139.7|172.4|138-141.6:1110,141.6-143.4:945!,143.4-143.6:1130!,143.6-144:1130,144-144.3:1350,144.3-145.1:1590,145.1-200:960||SIDA=?smal
06|katten-graver-i-snon|produktion/youtube/shorts/jul/06-katten-hittar-julklappar/06-katten-hittar-julklappar.mp4|avsnitt/035-katten-hittar-julklappar/scener/snogarden|11.07|137.4|170.9||137.4-145:0.88,967,540;145-160.5:0.68,1285,540;160.5-161.4:0.9,1230,540>0.9,1400,540;161.4-165.5:0.9,1400,540;165.5-168:1.5,1505,553;168-171.5:1,1470,540|
07|hunden-och-julmaten|produktion/youtube/shorts/jul/07-hunden-ater-julmat/07-hunden-ater-julmat.mp4|avsnitt/036-hunden-ater-julmat/scener/koket|10.97|131.3|167.4||131-142:1,880,540;142-148.5:1.5,1500,690>1.75,1500,700;148.5-150.6:1,1300,540;150.6-151.8:1,1300,540>1,960,540;151.8-152:1,960,540;152-162:1.08,885,600;162-168:1,880,540|
08|snogubbens-nasa|produktion/youtube/shorts/jul/08-katten-snogubbe/08-katten-snogubbe.mp4|avsnitt/044-katten-gor-en-snogubbe/scener/bjorkdungen|11.243|109.6|144.0||109-112.6:1.2,820,620;112.6-124:1.3,440,700;124-126:1.45,820,640;126-128:0.84,850,540>0.84,1007,540;128-134.615:0.84,1007,540;134.615-138.5:3.2,1240,490;138.5-141.5:2.6,1240,532;141.5-144.5:1.45,830,640|
12|tittut-grisen|produktion/youtube/shorts/jul/12-tittut-grisen/12-tittut-grisen.mp4|produktion/youtube/tittut/julskogen/grisen-greta|7.2|9.4|35.4|9-16.3:1000,16.3-17.4:1150,17.4-19.6:1035,19.6-20:930,20-20.4:750,20.4-26.6:600,26.6-29.55:680,29.55-30.55:935,30.55-30.95:680,30.95-31.1:900,31.1-31.4:1110,31.4-33.8:1235,33.8-34.3:1150,34.3-40:1030||REV=a92084db
15|lammet-bakar-pepparkakor|produktion/youtube/shorts/jul/15-lammet-bakar-pepparkakor/15-lammet-bakar-pepparkakor.mp4|avsnitt/045-lammet-bakar-pepparkakor/scener/julkoket|11.077|69.4|98.5||69-75.4:1.05,905,540;75.4-77.4:1.5,400,300;77.4-79:1.05,905,540;79-82.4:1,990,540;82.4-90.9:1.05,905,540;90.9-94.9:1.15,1130,540;94.9-99:1.05,905,540|
16|grisen-matar-faglarna|produktion/youtube/shorts/jul/16-grisen-matar-faglarna/16-grisen-matar-faglarna.mp4|avsnitt/043-grisen-matar-faglarna/scener/snogarden|11.01|166.1|199.1||166-178.95:1.1,1110,640;178.95-190.4:2.2,1775,600;190.4-199.5:1.1,1110,640|
22|musen-pyntar-granen|produktion/youtube/shorts/jul/22-musen-pyntar-granen/22-musen-pyntar-granen.mp4|avsnitt/034-musen-pyntar-granen/scener/vardagsrummet|11.072|147.8|178.6||147-156.6:1.15,830,620;156.6-158.8:1.15,830,620>1,1450,540;158.8-160.3:1,1450,540;160.3-165.8:1.9,1540,850;165.8-166.8:1.15,830,620;166.8-168.8:1.15,830,620>1,1290,540;168.8-172:1,1290,540;172-174.8:1,1330,540;174.8-176.4:1.15,830,620;176.4-179:1,1470,540|
24|leoparden-vaknar|produktion/youtube/shorts/jul/24-bjornen-vaknar-pa-julafton/24-bjornen-vaknar-pa-julafton.mp4|avsnitt/051-leoparden-vaknar-pa-julafton/scener/julsovrummet|10.972|27.5|62.2||27-32:1.25,1000,690;32-37:1.25,1000,690>1.4,1010,690;37-40.4:1.4,1010,690;40.4-49.4:1.05,865,600;49.4-52.4:2,688,640;52.4-52.9:1.05,860,600;52.9-53.6:1.05,860,600>1.05,500,600;53.6-57.4:1.05,500,600;57.4-63:1.2,480,700|
R
)
niva() { ffmpeg -nostdin -hide_banner -i "$1" -af ebur128 -f null - 2>&1 | sed -n 's/^ *I: *\(-[0-9.]*\) LUFS/\1/p' | tail -1; }
jamna() { echo "volume=$(echo "-14.2 - ($(niva "$1"))" | bc)dB,alimiter=limit=0.89:level=0:latency=1"; }   # till −14,2 LUFS
while IFS='|' read -r nr namn F scen off a b fast kam x <&3; do
  [ $# = 0 ] || [[ " $* " == *" $nr "* ]] || continue
  n=lucka-$nr-$namn; SIDA= REV= LJUD=; case "$x" in SIDA=*) SIDA=${x#SIDA=};; REV=*) REV=${x#REV=};; esac
  if [ -z "${INTRO:-}" ]; then
    SCENER=("$scen $off"); source produktion/youtube/shorts/staende.sh <<< "$n|$(echo "$off + $a" | bc)|$(echo "$off + $b" | bc)|$fast||$kam"
  fi
  [ -n "${BARA_KLIPP:-}" ] && continue
  # introt: klippets första bild bakom luckan (mitt i en 16:9-bild, bara mitten syns)
  D=$O/intro-$nr; mkdir -p $D; N=$((10#$nr))
  ffmpeg -nostdin -v error -y -i $O/$n.mp4 -frames:v 1 -vf "split[a][b];[a]scale=3414:1920,gblur=40[c];[c][b]overlay=(W-w)/2:0" $D/forst.png; cp $D/forst.png $D/sist.png
  q="short&lucka=$N&slut=vi-ses-i-morgon&inne=/$D/forst.png"
  node produktion/three-rum/render.mjs produktion/three-rum/julkalender-intro --fraga "$q" --ut $D/bild.mp4 > /dev/null 2>&1
  cp "$(node produktion/three-rum/render.mjs produktion/three-rum/julkalender-intro --fraga "$q" --bara-ljud)" $D/ljud.wav
  ffmpeg -nostdin -v error -y -i $D/bild.mp4 -i $D/ljud.wav -i $O/$n.mp4 -filter_complex \
    "[0:v]format=yuv420p,setsar=1,fps=30[v0];[2:v]format=yuv420p,setsar=1,fps=30[v1];[1:a]$(jamna $D/ljud.wav),aformat=sample_rates=48000:channel_layouts=stereo,apad=whole_dur=$(ffprobe -v error -select_streams v -show_entries stream=duration -of default=nw=1:nk=1 $D/bild.mp4)[a0];[2:a]$(jamna $O/$n.mp4),aformat=sample_rates=48000:channel_layouts=stereo[a1];[v0][a0][v1][a1]concat=n=2:v=1:a=1[v][a]" \
    -map '[v]' -map '[a]' -c:v libx264 -crf 18 -preset slow -c:a aac -b:a 192k -movflags +faststart $U/$n.mp4
  echo "$n: $(ffprobe -v error -show_entries format=duration -of csv=p=0 $U/$n.mp4) s, $(niva $U/$n.mp4) LUFS"
done 3<<< "$RADER"
