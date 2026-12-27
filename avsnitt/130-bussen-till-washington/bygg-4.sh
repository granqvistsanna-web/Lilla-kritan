#!/bin/bash
# Bygge 4 (130 och 131): bash verktyg/rendera-plats.sh bash avsnitt/130-bussen-till-washington/bygg-4.sh stopp nalle-flow/fika nalle-flow/intro
# Ett steg i taget i samma plats i kön. Före varje cargo väntar det tills ingen rendering använder programmen, så att de inte byts mitt i.
# Går ett steg fel behåller jobbet sin plats i 15 minuter: rätta och kör `touch bygg-4.forsok` i den här mappen, så byggs steget om. Ta bort när 130 bygger.
set -uo pipefail
H=$(cd "$(dirname "$0")" && pwd); K=$H/../../produktion/kritans-resa; T=$H/../../target-rust/release
sag() { echo "BYGGE4 $(date +%H.%M) $*"; }
sag "fick plats i kön"; rm -f "$H/bygg-4.forsok"
# vägen in i Tokyo och Washington ska ha den rättade landskapsfunktionen innan något byggs
n=0; until grep -q '"landskapet"' "$K/stopp/src/tokyo_vag.rs" && grep -q '"landskapet"' "$K/stopp/src/washington_vag.rs"; do
  [ $((n % 30)) -ne 0 ] || sag "väntar på \"landskapet\" i tokyo_vag.rs och washington_vag.rs"; n=$((n + 1)); [ $n -lt 180 ] || { sag "FEL: ingen rättning på 30 min, släpper platsen"; exit 1; }; sleep 10
done
for steg; do
  bin=kresa-$(basename "$steg"); cd "$K/$steg" || exit 1
  while :; do
    n=0; while pgrep -x 'kresa-(stopp|fika|intro)' >/dev/null; do [ $((n++ % 300)) -ne 0 ] || sag "$steg väntar på en rendering"; sleep 2; done
    fri=$(df -g . | awk 'NR==2{print $4}'); [ "$fri" -ge 20 ] || { sag "FEL $steg: bara $fri GB ledigt, bygger inte"; exit 1; }
    sag "cargo startar: $steg, $fri GB ledigt"; start=$(date +%s)
    if CARGO_INCREMENTAL=0 cargo build --release 2>&1; then
      [ "$(stat -f %m "$T/$bin")" -ge "$start" ] && sag "KLART $steg, $bin är ny" || sag "FEL $steg: cargo gick bra men $bin är inte ny"
      break
    fi
    sag "FEL $steg: bygget stannade, väntar 15 min på bygg-4.forsok"
    for i in $(seq 90); do [ -e "$H/bygg-4.forsok" ] && break; sleep 10; done
    [ -e "$H/bygg-4.forsok" ] || { sag "FEL $steg: inget nytt försök, släpper platsen"; exit 1; }
    rm -f "$H/bygg-4.forsok"
  done
done
sag "SLUT, alla steg gick igenom"
