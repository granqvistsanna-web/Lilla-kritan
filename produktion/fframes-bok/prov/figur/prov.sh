#!/bin/bash
# Figurprovet: JS-bilderna (facit), Rust-bilderna och jämförelsen, för en eller flera figurer i ett bygge.
#   bash produktion/fframes-bok/prov/figur/prov.sh <mapp> <feature> [<mapp> <feature> …] [--rust]     t.ex. raven-rut rut
#   bash produktion/fframes-bok/prov/figur/prov.sh --alla [--rust]                                     alla figurer i v2/mod.rs och de sju äldre modulerna
# --tat kör det täta rörelseprovet i stället (6 bilder/s genom rörelserna), sparat som <mapp>-tat.
# --rust hoppar över JS-sidan (när bara Rust-koden ändrats). En figur utan feature (lammet-ludde) får "-" som feature.
# Godkänt: varje fall under 0,5 av 255 (slutar med 0 bara om alla figurer är godkända).
# Ett prov åt gången, genom renderplatserna (högst två tunga jobb på datorn, Sanna 2026-12-24): provet väntar på plats 1.
export PATH="$HOME/.cargo/bin:$PATH"
HAR="$(cd "$(dirname "$0")" && pwd)"; ROT="$(cd "$HAR/../../../.." && pwd)"
RUST=; TAT=; PAR=()
for a in "$@"; do
  case "$a" in
    --rust) RUST=1 ;;
    --tat) TAT=tat ;;
    --alla) PAR+=(lammet-ludde - kaninen-kanel - algen-ella - hunden-hugo - dinon-disa - elefanten-elsa - kycklingen-pip -); while read -r feat mapp; do PAR+=("$mapp" "$feat"); done < <(grep -oE '"[a-z_]+" [a-z_]+ "[a-z-]+"' "$HAR/../../src/v2/mod.rs" | sed -E 's/"([a-z_]+)" [a-z_]+ "([a-z-]+)"/\1 \2/') ;;
    *) PAR+=("$a") ;;
  esac
done
[ ${#PAR[@]} -ge 2 ] && [ $((${#PAR[@]} % 2)) = 0 ] || { echo "ange mapp och feature (parvis), eller --alla"; exit 1; }
[ -n "$LK_I_PLATS" ] || { LK_I_PLATS=1 LK_PLATSER=1 exec bash "$ROT/verktyg/rendera-plats.sh" bash "$0" "$@"; }
FEATS=; for ((i = 1; i < ${#PAR[@]}; i += 2)); do [ "${PAR[i]}" = "-" ] || FEATS="$FEATS${FEATS:+,}kritan/${PAR[i]}"; done
FEL=0
if [ -z "$RUST" ]; then for ((i = 0; i < ${#PAR[@]}; i += 2)); do (cd "$ROT" && node produktion/fframes-bok/prov/figur/facit.mjs "${PAR[i]}" $TAT) || FEL=1; done; fi
cd "$HAR" || exit 1
for ((i = 0; i < ${#PAR[@]}; i += 2)); do MAPP="${PAR[i]}"; NAMN="$MAPP${TAT:+-tat}"
  N=$(python3 -c "import json; print(len(json.load(open('fall/$NAMN.json'))['fall']))") || { FEL=1; continue; }
  rm -rf "rust/$NAMN"; mkdir -p "rust/$NAMN"
  FIGUR="$MAPP" FALL="$NAMN" cargo run --release ${FEATS:+--features "$FEATS"} -- frame "$(seq -s, 0 $((N - 1)))" -o "rust/$NAMN" 2>&1 | grep -vE "^\s*(Compiling|Finished|Running|Blocking)" | tail -40
  python3 jamfor.py "$NAMN" || FEL=1
done
exit $FEL
