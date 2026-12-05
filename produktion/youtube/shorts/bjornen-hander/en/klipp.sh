#!/bin/bash
# Engelska Shorts ur 023-bjornen-tvattar-handerna (2026-12-04), stående ur den engelska kodscenen (?en), som de engelska Shortsen ur 052, 053 och 056.
# De svenska Shortsen ligger i avsnitt/023-bjornen-tvattar-handerna/shorts/ (äldre stil, 16:9 med suddig kant). Klippen börjar och slutar på radskarvar
# (storyboard/rader.mjs med EN=1), filmtid i avsnitt-023-en.mp4.
# Kör från repots rot: bash produktion/youtube/shorts/bjornen-hander/en/klipp.sh
F=avsnitt/023-bjornen-tvattar-handerna/film/avsnitt-023-en.mp4; O=produktion/youtube/shorts/bjornen-hander/en; SIDA=?en
SCENER=("avsnitt/023-bjornen-tvattar-handerna/scener/badet 5.233")
source produktion/youtube/shorts/staende.sh <<L
bjornen-hander-1-hal-tval-en|60.74|101.87|58.37-67.77:620
bjornen-hander-2-var-ar-honungen-en|121.92|159.76
L
