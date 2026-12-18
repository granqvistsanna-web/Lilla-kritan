#!/bin/bash
# Gissa ljudet: djur och fordon (ca 10 min, 16:9). Gissa teckningen-Shortsen i läget ljudet först: lätet hörs på tomt papper,
# "Hör du?", lätet igen, "Vem låter så?", sedan ritar kritan, och svaret som vanligt. Plan: plan.md. Själva bygget: ../gissa-bygg.sh
# Före bygget, per Short (sist = cykeln, med --sist):
#   bash verktyg/rendera-plats.sh node avsnitt/004-bussen-badar/scener/render.mjs produktion/youtube/shorts/gissa/<tema>/<ord> --liggande --mix --ljudforst [--sist] [--en]
#   node produktion/youtube/shorts/gissa/srt.mjs --mix --ljudforst   (TEMA=bondgarden,skogen,djur,fordon)
# Kör: bash verktyg/rendera-plats.sh produktion/youtube/mix/gissa-ljudet-liggande/satt-ihop.sh
cd "$(dirname "$0")"
NAMN=gissa-ljudet-liggande
LIGG=1
MIXSUF=-ljud
INTRO=intro-ny   # mixintrot (Mix 10:s, "Gissa ljudet"), inte avsnittens "Kort i himlen" (Sanna 2026-12-18: "wrong intro")
DELAR=(
  # del 1: djuren
  "ko|" "gris|" "far|" "hast|" "hona|" "anka|" "katt|" "hund|" "groda|" "mus|" "bi|" "uggla|"
  # del 2: fordonen
  "traktor|" "bil|" "buss|" "tag|" "bat|" "flygplan|" "cykel|"
)
source ../gissa-bygg.sh
