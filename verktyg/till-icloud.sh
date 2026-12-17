#!/bin/bash
# Flyttar färdiga filmer (*.mp4, orörda i N dagar, standard 3) till iCloud Drive/Flytt/Lilla Kritan (delad mapp, räknas på 1 TB-kontot)
# och lämnar en länk i repot. Mixar (produktion/youtube/mix/X/X.mp4) går till Mixar/,
# allt annat till Repo-filmer/ med samma sökväg. Flytten är ett namnbyte på samma disk.
# Sedan släpper iCloud de lokala kopiorna (brctl evict) när de laddats upp.
#   bash verktyg/till-icloud.sh [dagar] [--prov] [--typ wav]   (standard mp4)
cd "$(dirname "$0")/.."
IC="$HOME/Library/Mobile Documents/com~apple~CloudDocs/Flytt/Lilla Kritan"
DAGAR=${1:-3}; PROV=; [[ "$*" == *--prov* ]] && PROV=1
TYP=mp4; [[ "$*" =~ --typ\ ([a-z0-9]+) ]] && TYP=${BASH_REMATCH[1]}
n=0
while IFS= read -r -d '' f; do
  f=${f#./}
  git ls-files --error-unmatch "$f" >/dev/null 2>&1 && continue   # spårad i git: rör ej
  d=$(basename "$(dirname "$f")")
  if [[ "$f" == produktion/youtube/mix/*/"$d".mp4 && ! -e "$IC/Mixar/$d.mp4" ]]; then
    mal="$IC/Mixar/$d.mp4"
  else
    mal="$IC/Repo-filmer/$f"
  fi
  if [[ -e "$mal" ]]; then echo "finns redan, hoppar över: $f" >&2; continue; fi
  n=$((n+1))
  [[ -n $PROV ]] && { echo "$f -> ${mal#$IC/}"; continue; }
  mkdir -p "$(dirname "$mal")" && mv "$f" "$mal" && ln -s "$mal" "$f" && echo "$f"
done < <(find avsnitt produktion -type f -name "*.$TYP" -mtime +"$DAGAR" -print0)
echo "$n filer ($TYP)" >&2
