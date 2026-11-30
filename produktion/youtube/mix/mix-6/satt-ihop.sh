#!/bin/bash
# Mix 6 "Pussla, gissa och bläddra" (16:9, ca 73 min), se ../mix-6-plan.md. Motorn är Mix 5:s, men delarna tas ur scenerna
# (inga egna intron och outron) och varje skarv får en kritövergång (verktyg/kritovergang, skillen kritovergang).
# Kör: bash produktion/youtube/mix/mix-6/satt-ihop.sh   (UT=… annan utfil, P=… delar samtidigt)
set -e
cd "$(dirname "$0")"
R=../../../..; A=$R/avsnitt; G=$R/produktion/youtube/shorts/gissa; PU=$R/produktion/youtube/pussel; E=$R/assets/ljud/effekter; KO=$R/verktyg/kritovergang
UT=${UT:-mix-6.mp4}; P=${P:-3}; T=.tmp; rm -rf $T; mkdir -p $T
F=aformat=sample_rates=48000:channel_layouts=stereo
AU="-ar 48000 -ac 2 -c:a pcm_s16le -vn"
INTRO=9
langd() { ffprobe -v error -show_entries format=duration -of csv=p=0 "$1"; }
lufs() { ffmpeg -nostats -i "$1" -vn -af ebur128 -f null - 2>&1 | grep -E "^ +I:" | tail -1 | awk '{print $2}'; }

# delar: typ | scen (utan .mp4) eller film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel
# Klipptiderna är mätta 2026-11-30 i scenernas ljud (nästa replik) och bild (nästa klipp): bilden slutar före scenens nästa klipp,
# ljudet före "Hej då! Vi ses snart!". Där repliken kommer tätt slutar ljudet först och övergångens kritljud tar över.
DELAR=(
  "intro|intro/intro.mp4|||||Kritan ritar"
  "djur|$A/052-zebran-klar-pa-sig/scener/sovrummet/sovrummet|a-f7c225|224.85|224.85|0.5|Zebran klär på sig"
  "gissa|$G/bondgarden/katt/katt-liggande-mix.mp4|a-f28d3c-h||||Gissa teckningen: katten"
  "bok|$A/065-varen-i-boken/scener/boken/boken|b-4fae4a|274.7|274.7|0.5|Våren i boken"
  "gissa|$G/arstider/blomma/blomma-liggande-mix.mp4|a-e93c8f-h||||Gissa teckningen: blomman"
  "djur|$A/060-kaninen-gar-pa-pottan/scener/badrummet/badrummet|a-2fb5a8|226|226|0.5|Kaninen går på pottan"
  "pussel|$PU/pussel-mix-6.mp4|c-000000-h|134.8|134.8|0.4|Pussel: badankan, paraplyet, tandborsten"
  "djur|$A/057-katten-tvattar-handerna/scener/badet/badet|a-8e44c9|222.6|222.6|0.4|Katten tvättar händerna"
  "djur|$A/055-raven-borstar-tanderna/scener/badet/badet|a-f7c225-h|202.1|202.1|0.4|Räven borstar tänderna"
  "gissa|$G/fordon/buss/buss-liggande-mix.mp4|a-de4b2b||||Gissa teckningen: bussen"
  "gissa|$G/fordon/tag/tag-liggande-mix.mp4|a-3b8fe0-h||||Gissa teckningen: tåget"
  "bok|$A/062-sommaren-i-boken/scener/boken/boken|b-f28d3c|261.2|261.2|0.5|Sommaren i boken"
  "gissa|$G/arstider/glass/glass-liggande-mix.mp4|a-f3a1bb-h||||Gissa teckningen: glassen"
  "djur|$A/049-kaninen-gar-till-tandlakaren/scener/mottagningen/mottagningen|a-2fb5a8|254.2|254.2|0.5|Kaninen går till tandläkaren"
  "djur|$A/058-pandan-leker-ute/scener/lekplatsen/lekplatsen|a-f7c225-h|287.5|286.75|0.2|Pandan leker ute"
  "gissa|$G/bondgarden/hund/hund-liggande-mix.mp4|a-a8784e||||Gissa teckningen: hunden"
  "djur|$A/059-raven-plockar-blabar/scener/skogen/skogen|c-000000|181.6|181.4|0.4|Räven plockar blåbär"
  "djur|$A/061-tvattbjornen-bygger-i-sanden/scener/stranden/stranden|a-f2c230-h|206.5|206.5|0.5|Tvättbjörnen bygger i sanden"
  "bok|$A/064-vintern-i-boken/scener/boken/boken|b-3b8fe0|310.4|310.4|0.5|Vintern i boken"
  "gissa|$G/arstider/snogubbe/snogubbe-liggande-mix.mp4|a-de4b2b-h||||Gissa teckningen: snögubben"
  "djur|$A/053-leoparden-stadar/scener/sovrummet/sovrummet|a-4fae4a|201.7|200.95|0.2|Leoparden städar"
  "bok|$A/063-hosten-i-boken/scener/boken/boken|b-9a5a32-h|299.3|299.3|0.5|Hösten i boken"
  "gissa|$G/arstider/lov/lov-liggande-mix.mp4|a-f7c225||||Gissa teckningen: lövet"
  "djur|$A/054-lammet-badar/scener/badet/badet|a-2fb5a8-h|243.6|243.15|0.25|Lammet badar"
  "gissa|$G/bondgarden/gris/gris-liggande-mix.mp4|a-f3a1bb||||Gissa teckningen: grisen"
  "gissa|$G/bondgarden/hast/hast-liggande-mix.mp4|a-a8784e-h||||Gissa teckningen: hästen"
  "pussel|$PU/pussel-mix-6b.mp4|c-000000|130.9|130.9|0.3|Pussel: vattenkannan, glassen, vanten"
  "bok|$A/066-kaninen-och-vanten-i-boken/scener/boken/boken|b-3b8fe0-h|255.3|255.3|0.5|Kaninen och vanten i boken"
  "djur|$A/056-raven-gar-och-lagger-sig/scener/sovrummet/sovrummet|a-8e44c9||||Räven går och lägger sig"
  "kort|$R/produktion/youtube/prenumerera/prenumerera.mp4|||||Prenumerera"
)
fil() { [ -f "$1" ] && echo "$1" || echo "$1.mp4"; }
OV=(); for d in "${DELAR[@]}"; do IFS='|' read -r _ f o _ <<< "$d"; OV+=("$o")
  [ -f "$(fil $f)" ] || { echo "saknas: $f" >&2; exit 1; }
  [ -z "$o" ] || [ -f $KO/bilder/$o.mov ] || { echo "saknas: övergång $o (node $KO/render.mjs $o)" >&2; exit 1; }; done

i=0; for d in "${DELAR[@]}"; do
  [ $i -gt 0 ] && [ $((i % P)) -eq 0 ] && wait
  (
  IFS='|' read -r typ f ov slut aslut ton namn <<< "$d"; n=$(printf %02d $i); nasta=${OV[$((i+1))]:-}; B=$(fil "$f")
  VL=$(ffprobe -v error -select_streams v:0 -show_entries stream=duration -of csv=p=0 "$B" | tr -d ',')
  [ $typ = intro ] && { VL=$INTRO; nasta=; }   # introt slutar täckt av sitt eget gula svep
  N=$(awk "BEGIN{printf \"%d\", ${slut:-$VL}*30+0.5}"); L=$(awk "BEGIN{printf \"%.6f\", $N/30}")
  # ljudet, sedan till −15 LUFS (bara nivå, limiter för topparna)
  case $typ in
    intro) ffmpeg -loglevel error -y -i intro/jingel.m4a -i intro/intro-effekter.wav -filter_complex \
        "[0:a]$F,atrim=0:9,afade=t=out:st=8.6:d=0.4,apad[j];[1:a]$F,atrim=0:9,afade=t=out:st=8.6:d=0.4,volume=6dB[ie];[j][ie]amix=inputs=2:duration=longest:normalize=0,atrim=0:$INTRO[a]" -map "[a]" $AU $T/$n.wav ;;
    kort) ffmpeg -loglevel error -y -i "$B" -af "$F" $AU $T/$n.wav ;;   # kortets eget ljud, orört som i Mix 5
    *)
      K="$B"; [ $typ = djur ] && case $f in *mottagningen) ;; *) K=$f-effekter.wav ;; esac   # 049: bädden ligger bara i filmens ljud
      if [ $typ = bok ]; then   # bokens intromusik (musik.sh), men inte slutmusiken: den läggs 60 s efter scenens slut och klipps bort
        ffmpeg -loglevel error -y -i $f-effekter.wav -af "$F,volume=6dB" -c:a pcm_f32le $T/$n-b.wav
        K=$T/$n-m.wav; bash $R/produktion/three-rum/popupbok/musik.sh $T/$n-b.wav $(awk "BEGIN{print $VL+60}") $K; rm $T/$n-b.wav
      fi
      af=$F; [ -n "$aslut" ] && af="$af,atrim=0:$aslut,afade=t=out:st=$(awk "BEGIN{print $aslut-$ton}"):d=$ton"
      [ $i -gt 0 ] && af="$af,afade=t=in:d=0.1"
      ffmpeg -loglevel error -y -i "$K" -af "$af" -ar 48000 -c:a pcm_f32le -vn $T/$n-r.wav
      # loudnorm i ett pass är ojämnt: mät, lyft, mät om efter limitern
      g=$(awk "BEGIN{print -15-($(lufs $T/$n-r.wav))}")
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
  ffmpeg -loglevel error -y -i "$B" "${ex[@]}" -filter_complex "$fk" -map "[$s]" -frames:v $N -r 30 -an -c:v libx264 -preset veryfast -crf 19 -pix_fmt yuv420p -color_range tv $T/$n.mp4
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
 "[1]adelay=185:all=1[b];[2]adelay=370:all=1[c];[3]adelay=555:all=1[d];[4]adelay=980:all=1,volume=0.6[h];[0][b][c][d][h]amix=inputs=5:normalize=0,volume=-10dB,$F" $AU $T/svep.wav
afk=""; x=""; sm=""; m=0; j=0; : > kapitel.txt; : > skarvar.txt
while IFS='|' read -r typ namn ov N; do
  t=$((j/30)); printf "%d:%02d %s\n" $((t/60)) $((t%60)) "$namn" >> kapitel.txt
  # in i första delen hörs svepet redan i introts ljud
  if [ -n "$ov" ] && [ $j -gt 270 ]; then m=$((m+1)); afk="$afk[x$m]adelay=$(( (j-27)*1000/30 )):all=1[s$m];"; x="$x[x$m]"; sm="$sm[s$m]"; fi
  if [ $j -gt 0 ]; then printf "%d.%03d %s\n" $((j/30)) $((j%30*1000/30)) "$namn" >> skarvar.txt; fi
  j=$((j+N))
done < $T/delar.txt
ffmpeg -loglevel error -y -i $T/hel.wav -i $T/svep.wav -filter_complex \
  "[1]asplit=$m$x;$afk[0]${sm}amix=inputs=$((m+1)):duration=first:normalize=0,alimiter=limit=0.84:level=false[a]" -map "[a]" $AU $T/ljud.wav
rm $T/hel.wav
ffmpeg -loglevel error -y -i $T/hel.mp4 -i $T/ljud.wav -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -movflags +faststart $UT
rm -rf $T
langd $UT; cat kapitel.txt
