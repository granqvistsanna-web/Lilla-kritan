# foga.sh: lägger in bitarna i scenfilmen och gör film/avsnitt-076-qa.mp4 (aldrig avsnitt-076.mp4, den är en länk till iCloud). Kräver alla bitar i bitar.txt.
set -e; S=/Users/sannagranqvist/Documents/Lilla-kritan/produktion/qa/bondgarden/bitar/076; cd $S; A=()
while read n a b; do [ -s r/$n.klar ] || { echo "saknas: $n ($a–$b s)"; exit 1; }; A+=("$(python3 -c "print(round($a*30))"):$S/r/$n.mp4"); done < bitar.txt
python3 splice.py $S/boken-qa.mp4 "${A[@]}"
bash ihop.sh film/avsnitt-076-qa.mp4
