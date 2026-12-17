#!/bin/bash
# Renderar en kodscen i molnet (GitHub Actions, .github/workflows/render.yml) och lägger in filmen som render-delat.mjs gör.
#   bash verktyg/molnrender.sh <scenmapp> [--bitar 16] [--gpu] [--ut fil.mp4] [--id körning] [flaggor till render.mjs: --en …]
# --gpu: render-gpu.yml i lilla-kritan/gpu-prov (Tesla T4, betalt per minut, budget i org:en) i stället för render.yml.
# Molnet ser bara det som är pushat: skriptet stoppar om scenens avsnitt, verktyg/ eller assets/ skiljer sig från origin.
# Efteråt: stoppar om en fil som saknades i molnet finns lokalt (inte pushad), flyttar den gamla filmen till aldre/,
# lägger in den nya och skriver effekt-wav:en lokalt och lägger den på som filmens ljud (AAC 192k, som render-delat.mjs;
# molnets film är bara bild). Med --ut blir det bara bilden. Se produktion/molnrendering-plan.md.
set -euo pipefail
cd "$(git rev-parse --show-toplevel)"
SCEN=${1:?användning: bash verktyg/molnrender.sh <scenmapp> [--bitar 16] [--ut fil.mp4] [--en …]}; shift
SCEN=${SCEN%/}; BITAR=16; UT=; ID=; FLAGGOR=(); REPO=$(gh repo view --json nameWithOwner -q .nameWithOwner); WF=render.yml; EXTRA=()
while [ $# -gt 0 ]; do case $1 in --bitar) BITAR=$2; shift 2;; --id) ID=$2; shift 2;; --gpu) REPO=lilla-kritan/gpu-prov; WF=render-gpu.yml; shift;; --ut) UT=$(cd "$(dirname "$2")" && pwd)/$(basename "$2"); shift 2;; *) FLAGGOR+=("$1"); shift;; esac; done
R=$(dirname "$SCEN")/render.mjs; AVSNITT=$(dirname "$(dirname "$SCEN")")
[ -f "$SCEN/index.html" ] && [ -f "$R" ] || { echo "ingen kodscen: $SCEN"; exit 1; }

GREN=$(git rev-parse --abbrev-ref HEAD)
git fetch -q origin "$GREN"
# Arbetskopian mot origin, även ocommittat, för det scenerna läser. ponytail: andra avsnitt som scenen lånar från
# (004 läser 003) kontrolleras inte här; ändrade filer där syns inte, saknade fångas av saknas-kontrollen nedan.
# Bokavsnitten (Kritans bok) läser också storyboard/rader.mjs och uppslaget.js och den delade koden i produktion/three-rum.
# three-rum bara för scener som använder det (bilderböckerna gör inte det, och ett annat avsnitts ocommittade bok-kod ska inte stoppa dem, 2026-12-04)
TRE=(); grep -rqE 'three-rum|popupbok' "$SCEN" "$R" 2>/dev/null && TRE=(produktion/three-rum/popupbok produktion/three-rum/render.mjs)
ANDRAT=$(git diff --name-only "origin/$GREN" -- "$AVSNITT/scener" "$AVSNITT/storyboard/*.mjs" "$AVSNITT/storyboard/*.js" verktyg assets "${TRE[@]+"${TRE[@]}"}" | grep -E '^avsnitt/|\.(png|jpe?g|json|m?js)$' | grep -v -e '^verktyg/uttal-de.json$' -e '^verktyg/miniatyr' || true)   # uttal-de.json läses bara av qa-uttal.py och miniatyr* bara av miniatyrerna, inte av scener (2026-12-17)
# assets/<typ>/<namn>/… räknas bara om <namn> står i scenens kod (scenmappen, render.mjs, grannarnas .js/.mjs och verktyg/*.js), så att
# ett annat avsnitts ocommittade rekvisita inte stoppar scenen (ABC A stoppades av 075:s ko-fyra, Sanna 2026-12-06: "narrow the check").
KOD=("$SCEN" "$R" $(ls "$(dirname "$SCEN")"/*.js "$(dirname "$SCEN")"/*.mjs verktyg/*.js 2>/dev/null || true))
namn() { case $1 in (assets/*/*/*) cut -d/ -f3 <<<"$1";; (assets/*) basename "${1%.*}";; (*) echo "$1";; esac; }
ANVANDS=" "; for n in $(while read -r f; do [ -n "$f" ] && namn "$f"; done <<<"$ANDRAT" | sort -u); do
  case $n in (*/*) ANVANDS+="$n "; continue;; esac   # avsnitt/… och verktyg/… räknas alltid
  if grep -rqF --include='*.html' --include='*.js' --include='*.mjs' --include='*.json' --exclude-dir=aldre --exclude-dir='stills*' -- "$n" "${KOD[@]}" 2>/dev/null; then ANVANDS+="$n "; fi
done
ANDRAT=$(while read -r f; do if [ -n "$f" ] && [[ "$ANVANDS" == *" $(namn "$f") "* ]]; then echo "$f"; fi; done <<<"$ANDRAT")
if [ -n "$ANDRAT" ]; then echo "Molnet skulle rendera en annan version. Committa och pusha först:"; echo "$ANDRAT" | head -20; exit 1; fi

STD=$(node "$R" "$SCEN" "${FLAGGOR[@]+"${FLAGGOR[@]}"}" --langd 2>/dev/null | tail -1 | node -pe 'JSON.parse(require("fs").readFileSync(0)).ut')
UT=${UT:-$STD}
START=$(date -u +%Y-%m-%dT%H:%M:%SZ)
[ "$WF" = render-gpu.yml ] && EXTRA=(-f ref="$GREN") || EXTRA=(--ref "$GREN")
# --id <körning>: starta ingen ny, vänta på och hämta en som redan går (omkörd med `gh run rerun <id> --failed` när en
# maskin tappat kontakten, eller startad av en session som inte finns kvar). Samma flaggor som när den startades.
[ -n "$ID" ] || gh workflow run "$WF" -R "$REPO" "${EXTRA[@]}" -f scen="$SCEN" -f bitar="$BITAR" -f flaggor="${FLAGGOR[*]+"${FLAGGOR[*]}"}"
[ -n "$ID" ] || for _ in $(seq 20); do
  sleep 3
  ID=$(gh run list -R "$REPO" -w "$WF" -e workflow_dispatch -L 10 --json databaseId,createdAt,displayTitle \
    --jq "[.[] | select(.createdAt >= \"$START\" and (.displayTitle | contains(\"$SCEN\")))] | last | .databaseId // empty")
  [ -n "$ID" ] && break
done
[ -n "$ID" ] || { echo "hittade inte körningen"; exit 1; }
echo "molnet renderar: https://github.com/$REPO/actions/runs/$ID"
# Vänta med ett anrop varannan minut (inte gh run watch, som frågar var tredje sekund och tömde API-gränsen när många
# luckor renderades samtidigt, 2026-11-16). Misslyckade anrop (t.ex. gränsen nådd) räknas som "inte klar än".
while :; do
  sleep "${VANTA:-120}"
  LAGE=$(gh run view "$ID" -R "$REPO" --json status,conclusion -q '.status + " " + .conclusion' 2>/dev/null) || continue
  case $LAGE in completed\ success) break ;; completed\ *) gh run view "$ID" -R "$REPO" --log-failed | tail -30; exit 1 ;; esac
done

TMP=$(mktemp -d); trap 'rm -rf "$TMP"' EXIT
gh run download "$ID" -R "$REPO" -n film -D "$TMP"
LOKALT=$(sed -n 's/^saknas: \/*//p' "$TMP/saknas.txt" | while read -r f; do [ -e "$f" ] && echo "$f"; done || true)
if [ -n "$LOKALT" ]; then echo "Saknades i molnet men finns lokalt (inte pushat?), filmen läggs inte in:"; echo "$LOKALT"; exit 1; fi

FILM="$TMP/film.mp4" ANM="utan ljud"
if [ "$UT" = "$STD" ]; then
  # effekt-wav:en (render.mjs --bara-ljud skriver ut sökvägen) under bilden; saknas den blir filmen stum med en varning
  LJUD=(); for f in "${FLAGGOR[@]+"${FLAGGOR[@]}"}"; do [ "$f" = --snabb ] || LJUD+=("$f"); done
  WAV=$(node "$R" "$SCEN" "${LJUD[@]+"${LJUD[@]}"}" --bara-ljud | grep '\.wav$' | tail -1 || true)
  if [ -n "$WAV" ] && [ -f "$WAV" ]; then
    # -shortest tappade fyra slutrutor i 062 trots rätt wav-längd. Bildens längd styr;
    # hela molnets bildström ska följa med även när ljudet är någon millisekund kortare.
    VLANGD=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$TMP/film.mp4")
    ffmpeg -loglevel error -y -i "$TMP/film.mp4" -i "$WAV" -map 0:v -map 1:a -c:v copy -c:a aac -b:a 192k -t "$VLANGD" -movflags +faststart "$TMP/med-ljud.mp4"
    FILM="$TMP/med-ljud.mp4" ANM="med ljud"
  else echo "varning: ingen effekt-wav, filmen blir utan ljud"; fi
fi
if [ -e "$UT" ]; then mkdir -p "$(dirname "$UT")/aldre"; mv "$UT" "$(dirname "$UT")/aldre/$(basename "$UT" .mp4)-$(date +%Y%m%d%H%M).mp4"; fi
cp "$FILM" "$UT"
echo "$UT: $(ffprobe -v error -show_entries format=duration -of csv=p=0 "$UT") s från molnet, $ANM"
