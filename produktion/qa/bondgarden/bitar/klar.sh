#!/bin/bash
# klar.sh NNN: lägger in de nya bitarna i scenfilmen (075, 080) eller tar Rust-filmen (077), och sätter ihop med det nya prenumerera-kortet och ljudet
# → avsnitt/NNN-…/film/avsnitt-NNN-qa.mp4. Den gamla filmen skrivs aldrig över. Kör: bash verktyg/rendera-plats.sh bash produktion/qa/bondgarden/bitar/klar.sh 075
set -e; cd "$(dirname "$0")/../../../.."; R=$PWD; n=$1; E=$(ls -d $R/avsnitt/$n-*); H=$R/produktion/qa/bondgarden/bitar; export O=$E/scener/boken/boken.mp4; A=()
rutor() { ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 "$1" | tr -d ,; }
export TOT=$(rutor $O); export BOK=$E/film/boken-qa.mp4
case $n in
  075) B=$E/film/qa-bitar/bit; for r in 1752-1878 1914-2010 3072-3198 3234-3330 4350-4820 4820-4821 4974-5240 5271-5397 5433-5532 6706-6975 7011-7107 8305-8356 9359-9400 9930-10400 10400-10930 10930-11460; do
         [ -s $B/$r.mp4.ok ] || { echo "saknas: $r"; exit 1; }; A+=("${r%-*}:$B/$r.mp4"); done;;
  080) while read b f t; do F=$H/080/bit/$b.mp4; s=$(python3 -c "print(round($f*30))"); [ "$(rutor $F)" = "$(python3 -c "print(round($t*30)-round($f*30))")" ] || { echo "saknas eller fel antal rutor: $b"; exit 1; }; A+=("$s:$F"); done < $H/080/bitar.txt;;
  077) BOK=$E/fframes/film/boken-fframes.mp4; [ "$(rutor $BOK)" = "$TOT" ] || { echo "fel antal rutor: $(rutor $BOK) mot $TOT"; exit 1; };;
esac
[ ${#A[@]} = 0 ] || python3 $H/076/splice.py $BOK "${A[@]}"
bash $E/film/satt-ihop.sh film/avsnitt-$n-qa.mp4
[ $n = 077 ] || rm -f $BOK
