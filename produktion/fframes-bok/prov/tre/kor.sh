#!/bin/bash
# Renderar treprovet två gånger med flera GPU-rörledningar och en gång med en, och jämför dem bildruta för bildruta.
# Bygget och varje rendering tar var sin tur i renderkön (korta anrop, så att andra kommer emellan).
# Kräver ../figur/fall/{lejonet-lage,zebran-zebbe,alligatorn-allie}-tat.json och ../figur/media/<mapp>/ (figurprovet med --tat).
#   bash produktion/fframes-bok/prov/tre/kor.sh [antal bildrutor, 3000]
cd "$(dirname "$0")" || exit 1; ROT=$(git rev-parse --show-toplevel)
export PATH="$HOME/.cargo/bin:$PATH" BILDER=${1:-3000}; mkdir -p ut
PLATS="bash $ROT/verktyg/rendera-plats.sh"
$PLATS cargo build --release 2>&1 | grep -E "^error|Finished" -A6 | tail -20
for n in max max2 en; do
  RORLED=$([ $n = en ] && echo en || echo max) $PLATS cargo run --release -- render -o ut/$n.mp4 2>&1 | grep -vE "^\s*(Compiling|Finished|Running|Blocking)" | tail -4
done
FEL=0
python3 jamfor.py ut/max.mp4 ut/en.mp4 || FEL=1
python3 jamfor.py ut/max2.mp4 ut/en.mp4 || FEL=1
python3 jamfor.py ut/max.mp4 ut/max2.mp4 || FEL=1
exit $FEL
