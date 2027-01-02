#!/bin/bash
# Resa med bussen: de tre mellanrummen som var sin film (kallor/spel-1 … -3.mp4) med ett enda musikspår, och 108 öppnad ur introts lila svep.
# Kör från repots rot: bash verktyg/rendera-plats.sh bash produktion/youtube/mix/resa-mix/spel.sh     Sedan ../scenmix.sh resa-mix
# Varje mellanrum: pussel, gissa ljudet, gissa teckningen, pussel, gissa ljudet (Sanna 2026-12-25: "add gissa teckning, gissa ljud eller pussel in between").
# Raka klipp mellan spelen, varje del till -15 LUFS, musiken (gissa-glad-plockig) ligger på -30 och börjar en gång per mellanrum.
set -e -o pipefail; cd "$(dirname "$0")"
# Andra språk (2027-01-01, polska mixen): SPR=pl D=../autobusem-mix-pl F108=<polska 108> bash …/resa-mix/spel.sh   -> samma spel ur -pl-filerna, i den mixens kallor/
SPR=${SPR:+-$SPR}; PLF=${SPR:+-$SPR}; D=${D:-.}; F108=${F108:-../../../../avsnitt/108-bussen-till-bondgarden/film/avsnitt-108-qa.mp4}
R=../../../..; K=../gissa-ljudet-v2/klipp; P=../../pussel; G=produktion/youtube/shorts/gissa
T=$(mktemp -d); trap 'rm -rf "$T"' EXIT; mkdir -p $D/kallor
langd() { ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$1" | tr -d ','; }
lufs() { ffmpeg -nostdin -nostats -i "$1" -vn -af ebur128 -f null - 2>&1 | grep -E '^ +I:' | tail -1 | awk '{print $2}'; }
FA=aformat=sample_rates=48000:channel_layouts=stereo
# del <ut> <film> <ljud> <tomt papper till, s>
del() { local L N g; L=$(langd "$2"); N=$(awk "BEGIN{printf \"%.0f\", ($L+$4)*30}"); g=$(awk "BEGIN{print -15-($(lufs "$3"))}"); echo $g > "$1.niva"
  ffmpeg -nostdin -v error -y -i "$2" -i "$3" -filter_complex "[0:v]scale=1920:1080:out_range=tv,fps=30,setsar=1,format=yuv420p,tpad=stop_mode=clone:stop_duration=1[v];[1:a]$FA,volume=${g}dB,alimiter=limit=0.84:level=false,apad,atrim=end_sample=$((N*1600))[a]" \
    -map "[v]" -map "[a]" -frames:v $N -r 30 -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -color_range tv -c:a pcm_s16le "$1.mov"; }
# spel <n> <pussel> <ljud> <teckning> <pussel> <ljud>
spel() { local n=$1 t; t=$(basename $4); shift
  del $T/$n-1 $P/pussel-resa-$1$SPR.mp4 $P/pussel-resa-$1$SPR.mp4 0
  del $T/$n-2 $K/$2$SPR.mp4 $K/$2$SPR.mp4 0
  del $T/$n-3 $R/$G/$3/$t-liggande-mix$SPR.mp4 $T/$t.wav 0
  del $T/$n-4 $P/pussel-resa-$4$SPR.mp4 $P/pussel-resa-$4$SPR.mp4 0
  del $T/$n-5 $K/$5$SPR.mp4 $K/$5$SPR.mp4 0.7      # tomt papper, så att saken hinner ut innan svepet kommer
  for i in 1 2 3 4 5; do echo "file '$T/$n-$i.mov'"; done > $T/$n.txt
  ffmpeg -nostdin -v error -y -f concat -safe 0 -i $T/$n.txt -c copy $T/$n.mov
  : > $T/tyst; NIVA=-30 python3 ../gissa-ljudet-v2/musik.py $T/tyst 0 $(langd $T/$n.mov) $T/$n-musik.wav
  # jublet hörs hela vägen ut: pusselfilmen slutar mitt i det, resten läggs över nästa klipps tysta början (1,45 s), Sanna 2026-12-27
  local i s=""; for i in 1 4; do t=$1; [ $i = 4 ] && t=$4
    python3 $P/pussel-prov.py pussel-resa-$t $PLF --svans $T/$n-svans-$i.wav
    s+="[$((i/4+2)):a]volume=$(cat $T/$n-$i.niva)dB,adelay=$(for j in $(seq $i); do langd $T/$n-$j.mov; done | awk '{x+=$1} END{printf "%.0f", x*1000-200}'):all=1[s$i];"; done
  ffmpeg -nostdin -v error -y -i $T/$n.mov -i $T/$n-musik.wav -i $T/$n-svans-1.wav -i $T/$n-svans-4.wav -filter_complex "$s[0:a][1:a][s1][s4]amix=inputs=4:duration=first:normalize=0,alimiter=limit=0.84:level=false[a]" \
    -map 0:v -map "[a]" -c:v copy -c:a aac -b:a 256k $D/kallor/spel-$n.mp4
  echo "spel-$n $(langd $D/kallor/spel-$n.mp4) s: $(for i in 1 2 3 4 5; do langd $T/$n-$i.mov; done | tr '\n' ' ')"; }
# introt slutar i ett heltäckande lila svep: 108 öppnas ur samma lila (som godnatt-mix/kallor/oppna.sh), 0,4 s längre
oppna() { local O=$R/verktyg/kritovergang/bilder/a-8e44c9-h.mov
  ffmpeg -nostdin -v error -y -sseof -0.1 -i $D/intro/intro.mp4 -update 1 $T/sist.png
  ffmpeg -nostdin -v error -y -i $F108 -i $O -i $R/assets/ljud/effekter/swoosh/swoosh-1.m4a -loop 1 -framerate 30 -t 0.4 -i $T/sist.png -filter_complex \
 "[1:v]split[o1][o2];[o1]trim=start_frame=27,setpts=PTS-STARTPTS[u];[0:v]fps=30[b];[b][u]overlay=eof_action=pass,setsar=1,format=yuv420p[h];
  [o2]trim=start_frame=27:end_frame=28,setpts=PTS-STARTPTS,loop=11:1:0,format=rgba,fade=in:0:12:alpha=1[tack];[3:v]scale=1920:1080:out_range=tv,fps=30[sist];[sist][tack]overlay=shortest=1,trim=end_frame=12,setsar=1,format=yuv420p[fore];
  [fore][h]concat=n=2:v=1:a=0[v];[2:a]adelay=480:all=1,volume=-14dB[s];[0:a]adelay=400:all=1[g];[g][s]amix=inputs=2:duration=first:normalize=0[a]" \
   -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 16 -pix_fmt yuv420p -color_range tv -r 30 -c:a aac -b:a 256k $D/kallor/108-oppnad.mp4; echo "108-oppnad $(langd $D/kallor/108-oppnad.mp4) s"; }
# teckningarnas ljud utan deras egen musik, tre samtidigt
pid=(); for o in arstider/blomma fordon/flygplan arstider/snogubbe; do node $R/avsnitt/004-bussen-badar/scener/render.mjs $R/$G/$o --liggande --mix $PLF --bara-ljud --utan-musik --ut $T/$(basename $o).wav & pid+=($!); done; for p in ${pid[@]}; do wait $p; done
spel 1 1 hast arstider/blomma 2 anka & a=$!; spel 2 3 orm fordon/flygplan 4 flodhast & b=$!; spel 3 5 bat arstider/snogubbe 6 valross & c=$!
wait $a; wait $b; wait $c; oppna
