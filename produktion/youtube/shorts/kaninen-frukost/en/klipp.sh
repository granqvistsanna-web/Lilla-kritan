#!/bin/bash
# Engelska Shorts ur 022-kaninen-ater-frukost (2026-12-04), stående ur den engelska kodscenen (?en), som de engelska Shortsen ur 052, 053 och 056.
# De svenska Shortsen ligger i avsnitt/022-kaninen-ater-frukost/shorts/ (äldre stil, 16:9 med suddig kant). Klippen börjar och slutar på radskarvar
# (storyboard/rader.mjs med EN=1), filmtid i avsnitt-022-en.mp4.
# Kör från repots rot: bash produktion/youtube/shorts/kaninen-frukost/en/klipp.sh
F=avsnitt/022-kaninen-ater-frukost/film/avsnitt-022-en.mp4; O=produktion/youtube/shorts/kaninen-frukost/en; SIDA=?en
SCENER=("avsnitt/022-kaninen-ater-frukost/scener/koket 5.266")
source produktion/youtube/shorts/staende.sh <<L
kaninen-frukost-1-en-banan-en|53.40|79.57|48.13-62.26:900
kaninen-frukost-2-mjolkmustasch-en|161.45|190.66
L
