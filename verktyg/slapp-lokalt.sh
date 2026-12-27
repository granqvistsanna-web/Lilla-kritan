#!/bin/bash
# Släpper lokala kopior i iCloud-mappen Flytt/Lilla Kritan när de laddats upp (brctl evict
# lyckas bara för uppladdade filer). Går var 10:e minut tills allt är släppt, högst 24 h.
#   bash verktyg/slapp-lokalt.sh [mapp]   (standard Flytt/Lilla Kritan)
D="${1:-$HOME/Library/Mobile Documents/com~apple~CloudDocs/Flytt/Lilla Kritan}"
KLART=$(mktemp); trap 'rm -f "$KLART"' EXIT   # släppta filer: en fil som hämtats igen används av någon och rörs inte
for i in $(seq 144); do
  kvar=0
  while IFS= read -r -d '' f; do
    grep -qxF -- "$f" "$KLART" && continue
    ls -lO "$f" | grep -q dataless && { echo "$f" >> "$KLART"; continue; }
    if brctl evict "$f" >/dev/null 2>&1; then echo "$f" >> "$KLART"; else kvar=$((kvar+1)); fi
  done < <(find "$D" -type f ! -name .DS_Store ! -path "*/klipp/*" -print0)   # klipp/ är källklipp som renderingarna läser (27/12 stannade 106 på det)
  echo "$(date +%H:%M) kvar lokalt: $kvar  ledigt: $(df -h ~ | awk 'NR==2{print $4}')"
  [ "$kvar" = 0 ] && break
  sleep 600
done
