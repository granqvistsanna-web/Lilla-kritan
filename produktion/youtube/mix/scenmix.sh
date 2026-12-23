#!/bin/bash
# Bygger en mix ur scenerna (16:9, från Mix 6): ett intro, kritövergång i varje skarv (skillen kritovergang), prenumerera-kortet sist.
# Delarna står i <mix>/delar.sh, se mix-6/delar.sh. Motorn är Mix 5:s, men delarna tas ur scenerna (inga egna intron och outron).
# Kör: bash produktion/youtube/mix/scenmix.sh mix-6   (UT=… annan utfil, P=… delar samtidigt)
# Valfritt i delar.sh: nionde fältet = delens mål i LUFS (t.ex. -17, tomt = -15; gäller inte intro och kort), SVEP=-18 = svepljudets nivå i dB (standard -10), SVEPDRAG=0 = bara swooshet, inga kritdrag.
set -e
cd "$(dirname "$0")/$1"; MIX=$(basename "$PWD"); [ -f delar.sh ] || { echo "saknas: $1/delar.sh" >&2; exit 1; }
R=../../../..; A=$R/avsnitt; G=$R/produktion/youtube/shorts/gissa; PU=$R/produktion/youtube/pussel; E=$R/assets/ljud/effekter; KO=$R/verktyg/kritovergang
UT=${UT:-$MIX.mp4}; P=${P:-3}; T=.tmp; rm -rf $T; mkdir -p $T
F=aformat=sample_rates=48000:channel_layouts=stereo
AU="-ar 48000 -ac 2 -c:a pcm_s16le -vn"
INTRO=9; INTROMAPP=../mix-6/intro; [ -d intro ] && INTROMAPP=intro   # mixens eget intro (färg och titel), annars mix 6:s
SVEP=-10; SVEPDRAG=1
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
lufs() { ffmpeg -nostats -i "$1" -vn -af ebur128 -f null - 2>&1 | grep -E "^ +I:" | tail -1 | awk '{print $2}'; }

. ./delar.sh
fil() { [ -f "$1" ] && echo "$1" || echo "$1.mp4"; }
OV=(); for d in "${DELAR[@]}"; do IFS='|' read -r _ f o _ <<< "$d"; OV+=("$o")
  [ -f "$(fil $f)" ] || { echo "saknas: $f" >&2; exit 1; }
  [ -z "$o" ] || [ -f $KO/bilder/$o.mov ] || { echo "saknas: övergång $o (node $KO/render.mjs $o)" >&2; exit 1; }; done

i=0; for d in "${DELAR[@]}"; do
  [ $i -gt 0 ] && [ $((i % P)) -eq 0 ] && wait
  (
  IFS='|' read -r typ f ov slut aslut ton namn start mal <<< "$d"; n=$(printf %02d $i); nasta=${OV[$((i+1))]:-}; B=$(fil "$f")
  VL=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$B" | tr -d ',')
  ss=(); [ -n "$start" ] && { ss=(-ss $start); VL=$(awk "BEGIN{print $VL-$start}"); }   # åttonde fältet: delen börjar så många s in i filmen (slut och aslut räknas därifrån)
  [ $typ = intro ] && VL=$INTRO   # introt har inget eget svep, första delens övergång läggs över dess slut som i alla skarvar
  N=$(awk "BEGIN{printf \"%d\", ${slut:-$VL}*30+0.5}"); L=$(awk "BEGIN{printf \"%.6f\", $N/30}")
  # ljudet, sedan till −15 LUFS eller delens mål (bara nivå, limiter för topparna)
  case $typ in
    intro) ffmpeg -loglevel error -y -i $INTROMAPP/jingel.m4a -i $INTROMAPP/intro-effekter.wav -filter_complex \
        "[0:a]$F,atrim=0:9,afade=t=out:st=8.6:d=0.4,apad[j];[1:a]$F,atrim=0:9,afade=t=out:st=8.6:d=0.4,volume=6dB[ie];[j][ie]amix=inputs=2:duration=longest:normalize=0,atrim=0:$INTRO[a]" -map "[a]" $AU $T/$n.wav ;;
    kort) ffmpeg -loglevel error -y "${ss[@]}" -i "$B" -af "$F" $AU $T/$n.wav ;;   # kortets eget ljud, orört som i Mix 5
    *)
      K="$B"; [ $typ = djur ] && case $f in *mottagningen) ;; *) K=$f-effekter.wav ;; esac   # 049: bädden ligger bara i filmens ljud
      if [ $typ = bok ]; then   # bokens intromusik (musik.sh). Slutmusiken bara i en bok som spelas hel (inget slut, mix 9:s sista), annars läggs den 60 s efter scenens slut och klipps bort
        ffmpeg -loglevel error -y -i $f-effekter.wav -af "$F,volume=6dB" -c:a pcm_f32le $T/$n-b.wav
        K=$T/$n-m.wav; bash $R/produktion/three-rum/popupbok/musik.sh $T/$n-b.wav $(awk "BEGIN{print $VL${slut:++60}}") $K; rm $T/$n-b.wav
      fi
      af=$F; [ -n "$aslut" ] && af="$af,atrim=0:$aslut,afade=t=out:st=$(awk "BEGIN{print $aslut-$ton}"):d=$ton"
      [ $i -gt 0 ] && af="$af,afade=t=in:d=0.1"
      ffmpeg -loglevel error -y "${ss[@]}" -i "$K" -af "$af" -ar 48000 -c:a pcm_f32le -vn $T/$n-r.wav
      # loudnorm i ett pass är ojämnt: mät, lyft, mät om efter limitern
      g=$(awk "BEGIN{print ${mal:--15}-($(lufs $T/$n-r.wav))}")
      ffmpeg -loglevel error -y -i $T/$n-r.wav -af "volume=${g}dB,alimiter=limit=0.84:level=false" $AU $T/$n.wav
      rm -f $T/$n-r.wav $T/$n-m.wav ;;
  esac
  ffmpeg -loglevel error -y -i $T/$n.wav -af "apad,atrim=end_sample=$((N*1600))" $AU $T/$n-l.wav && mv $T/$n-l.wav $T/$n.wav
  # bilden: andra halvan av delens övergång (bild 27–62) i början, första halvan av nästa dels (bild 0–26) i slutet
  ex=(); fk="[0:v]scale=1920:1080:out_range=tv,fps=30,setsar=1,format=yuv420p[b]"; s=b; k=1
  if [ -n "$ov" ]; then ex+=(-i $KO/bilder/$ov.mov)
    fk="$fk;[$k:v]trim=start_frame=27,setpts=PTS-STARTPTS[u];[$s][u]overlay=eof_action=pass[c$k]"; s=c$k; k=$((k+1)); fi
  if [ -n "$nasta" ]; then ex+=(-i $KO/bilder/$nasta.mov)
    fk="$fk;[$k:v]trim=end_frame=27,setpts=PTS+$(awk "BEGIN{print ($N-27)/30}")/TB[t];[$s][t]overlay=eof_action=pass[c$k]"; s=c$k; fi
  ffmpeg -loglevel error -y "${ss[@]}" -i "$B" "${ex[@]}" -filter_complex "$fk" -map "[$s]" -frames:v $N -r 30 -an -c:v libx264 -preset veryfast -crf 18 -pix_fmt yuv420p -color_range tv $T/$n.mp4
  Q=$(ffprobe -v error -select_streams v:0 -show_entries stream=nb_frames -of csv=p=0 $T/$n.mp4 | tr -d ',')
  [ "$Q" = "$N" ] || { echo "del $n ($namn): $Q bildrutor, ska vara $N" >&2; exit 1; }
  echo "$typ|$namn|$ov|$N" > $T/$n.txt; echo "klar $n $namn ${L}s" >&2
  ) &
  i=$((i+1))
done
wait
[ $(ls $T/[0-9][0-9].txt | wc -l) -eq ${#DELAR[@]} ] || { echo "någon del misslyckades" >&2; exit 1; }
cat $T/[0-9][0-9].txt > $T/delar.txt
for x in $T/[0-9][0-9].mp4; do echo "file '$(basename $x)'" >> $T/bild.txt; echo "file '$(basename $x .mp4).wav'" >> $T/ljud.txt; done
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/ljud.txt -c copy $T/hel.wav
ffmpeg -loglevel error -y -f concat -safe 0 -i $T/bild.txt -c copy $T/hel.mp4; rm $T/[0-9][0-9].mp4 $T/[0-9][0-9].wav

# övergångens ljud: fyra kritdrag medan bilden färgläggs och ett swoosh när den öppnas (som verktyg/kritovergang/skarv.sh)
ffmpeg -loglevel error -y -i $E/skrrrrt-kort/skrrrrt-kort-1.m4a -i $E/skrrrrt-kort/skrrrrt-kort-2.m4a -i $E/skrrrrt-kort/skrrrrt-kort-3.m4a -i $E/skrrrrt-kort/skrrrrt-kort-4.m4a -i $E/swoosh/swoosh-1.m4a -filter_complex \
 "[1]adelay=185:all=1[b];[2]adelay=370:all=1[c];[3]adelay=555:all=1[d];[4]adelay=980:all=1,volume=0.6[h];[0][b][c][d][h]amix=inputs=5:normalize=0:weights=$SVEPDRAG $SVEPDRAG $SVEPDRAG $SVEPDRAG 1,volume=${SVEP}dB,$F" $AU $T/svep.wav
afk=""; x=""; sm=""; m=0; j=0; : > kapitel.txt; : > skarvar.txt
while IFS='|' read -r typ namn ov N; do
  t=$((j/30)); printf "%d:%02d %s\n" $((t/60)) $((t%60)) "$namn" >> kapitel.txt
  if [ -n "$ov" ]; then m=$((m+1)); afk="$afk[x$m]adelay=$(( (j-27)*1000/30 )):all=1[s$m];"; x="$x[x$m]"; sm="$sm[s$m]"; fi
  if [ $j -gt 0 ]; then printf "%d.%03d %s\n" $((j/30)) $((j%30*1000/30)) "$namn" >> skarvar.txt; fi
  j=$((j+N))
done < $T/delar.txt
ffmpeg -loglevel error -y -i $T/hel.wav -i $T/svep.wav -filter_complex \
  "[1]asplit=$m$x;$afk[0]${sm}amix=inputs=$((m+1)):duration=first:normalize=0,alimiter=limit=0.84:level=false[a]" -map "[a]" $AU $T/omastrad.wav
rm $T/hel.wav
# mastringen: samma lyft över hela mixen till −14 LUFS, topparna under −1,5 dBTP efter AAC (som avsnitten)
ffmpeg -loglevel error -y -i $T/omastrad.wav -af "volume=$(awk "BEGIN{print -14-($(lufs $T/omastrad.wav))}")dB,alimiter=limit=0.73:level=false" $AU $T/ljud.wav; rm $T/omastrad.wav
ffmpeg -loglevel error -y -i $T/hel.mp4 -i $T/ljud.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
rm -rf $T
langd $UT; cat kapitel.txt
