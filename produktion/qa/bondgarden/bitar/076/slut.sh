# slut.sh: renderar bitarna i bitar.txt som saknar .klar; 6 min tidsgräns, tre varv
cd ~/Documents/Lilla-kritan; S=/Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076; E=avsnitt/076-leoparden-halsar-pa-djuren-i-boken
export LK_KODA=1; unset LK_FPS
bit() { # ut a b [flaggor]
 perl -e 'alarm 360; exec @ARGV' node $E/scener/render.mjs $E/scener/boken --fran $2 --till $3 --ut $1 "${@:4}" </dev/null 2>&1 | tail -1
 k=$(ffprobe -v error -select_streams v:0 -count_packets -show_entries stream=nb_read_packets -of csv=p=0 $1 | tr -d ,); [ "$k" = "$(python3 -c "print(round(($3-$2)*30))")" ]; }
for varv in 1 2 3; do
while read n a b; do [ -s $S/r/$n.klar ] && continue; bit $S/r/$n.mp4 $a $b && echo $a > $S/r/$n.klar; done < $S/bitar.txt
for q in "f1b 7.5 13.5 1" "f2b 280.4 287.8 2" "f5b 288 294 5"; do set -- $q; [ -s $S/r/$1.klar ] && continue; LK_FPS=30 bit $S/p/$1.mp4 $2 $3 --snabb --fraga "forslag=$4" && echo $2 > $S/r/$1.klar; done
done
