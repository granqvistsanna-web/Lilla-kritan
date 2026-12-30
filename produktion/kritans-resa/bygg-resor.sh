#!/bin/bash
# Bygger resornas program. Kör alltid genom kön: bash verktyg/rendera-plats.sh bash produktion/kritans-resa/bygg-resor.sh <a|b|c|d|alla> [stopp] [fika] [intro]
#   a = kresa-stopp och kresa-fika (bildmappen stopp/media: allt till och med 129)
#   b = kresa-stopp-b och kresa-fika-b (stopp/media-b: 130–132, se media-b.sh)
#   c = kresa-stopp-c och kresa-fika-c (stopp/media-c: 119, 134–137 och 141)
#   d = kresa-stopp-d (stopp/media-d: 138; fikan görs när den byggs)
# Utan steg byggs stopp och fika. Steget intro bygger kresa-intro, som är ett och samma för alla resor (liten, egen bildmapp).
# Bilderna bakas in avkodade (bredd × höjd × 4 byte per bild). macOS startar inte ett program över ca 2,0 GB:
# 1,98 GB startade 60 av 60 gånger, 2,07 GB kraschade var tredje (kod 134, "dyld cache '(null)' not loaded", mätt 27/12).
# Därför stoppar skriptet vid 1,95 GB och provstartar varje nytt program 20 gånger.
# Har inget ändrats sedan förra bygget hoppas det över. Mellanfilerna (5–7 GB per program) tas bort före och efter varje bygge
# (Sanna 28/12), se bygg-stada.py. Kör därför aldrig cargo direkt: det bygger om allt och fyller disken.
set -uo pipefail
K=$(cd "$(dirname "$0")" && pwd); T=$K/../../target-rust/release; GRANS=1950000000; export PATH="$HOME/.cargo/bin:$PATH"
export DYLD_LIBRARY_PATH=$(rustc --print sysroot)/lib/rustlib/aarch64-apple-darwin/lib
sag() { echo "BYGG-RESOR $(date +%H.%M) $*"; }
vilka=${1:?a, b eller alla}; shift; steg=("$@"); [ ${#steg[@]} -gt 0 ] || steg=(stopp fika)
[ "$vilka" = alla ] && varianter=(a b c) || varianter=("$vilka")
fel=0
for v in "${varianter[@]}"; do
  case $v in a) ;; b|c|d) bash "$K/media-b.sh" $v || exit 1;; *) sag "FEL: okänd variant $v"; exit 1;; esac
  for s in "${steg[@]}"; do
    case $s in stopp) mapp=$K/stopp;; fika) mapp=$K/nalle-flow/fika;; intro) mapp=$K/nalle-flow/intro;; *) sag "FEL: okänt steg $s"; exit 1;; esac
    bin=kresa-$s; arg=(); [ "$v" != a ] && [ "$s" != intro ] && { bin=$bin-$v; arg=(--features "$v" --bin "$bin"); }
    bilder=$K/stopp/media; [ "$v" = a ] || bilder=$bilder-$v
    if [ "$s" != intro ] && python3 "$K/bygg-stada.py" farskt "$T" "$bin" "$bilder"; then sag "$bin har redan alla ändringar, bygger inte om"; continue; fi
    n=0; while pgrep -x "$bin" >/dev/null; do [ $((n++ % 150)) -ne 0 ] || sag "$bin väntar på en rendering"; sleep 2; done
    [ "$s" = intro ] || sag "$(python3 "$K/bygg-stada.py" stada "$T" 2>&1)"
    fri=$(df -g "$K" | awk 'NR==2{print $4}'); [ "$fri" -ge 20 ] || { sag "FEL $bin: bara $fri GB ledigt, bygger inte"; exit 1; }
    sag "cargo startar: $bin, $fri GB ledigt"; start=$(date +%s); touch "$T/$bin.byggstart"
    (cd "$mapp" && CARGO_INCREMENTAL=0 cargo build --release ${arg[@]+"${arg[@]}"}) 2>&1 | tail -25
    kod=${PIPESTATUS[0]}; [ "$s" = intro ] || sag "$(python3 "$K/bygg-stada.py" stada "$T" 2>&1)"
    [ "$kod" -eq 0 ] || { sag "FEL $bin: bygget stannade"; exit 1; }
    [ "$(stat -f %m "$T/$bin")" -ge "$start" ] || sag "obs $bin: inget att bygga om, programmet är äldre än starten"
    stor=$(stat -f %z "$T/$bin"); sag "$bin: $((stor / 1000000)) MB"
    [ "$stor" -lt $GRANS ] || { sag "FEL $bin: över $((GRANS / 1000000)) MB, kraschar vid start. Ta bort eller krymp bilder (bredd × höjd × 4 byte)"; fel=1; continue; }
    ok=0; for i in $(seq 20); do "$T/$bin" --help >/dev/null 2>&1 && ok=$((ok + 1)); done
    [ $ok -eq 20 ] && sag "KLART $bin: 20 av 20 starter" || { sag "FEL $bin: bara $ok av 20 starter"; fel=1; }
  done
done
[ $fel -eq 0 ] && sag "SLUT, allt gick igenom" || sag "SLUT MED FEL"
exit $fel
