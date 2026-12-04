#!/bin/bash
# Engelska Shorts ur 020-grisen-badar (2026-12-04), stående ur den engelska kodscenen (?en), som de engelska Shortsen ur 052, 053 och 056.
# De svenska Shortsen ligger i avsnitt/020-grisen-badar/shorts/ (äldre stil, 16:9 med suddig kant). Klippen börjar och slutar på radskarvar
# (storyboard/rader.mjs med EN=1), filmtid i avsnitt-020-en.mp4.
# Kör från repots rot: bash produktion/youtube/shorts/grisen-badar/en/klipp.sh
F=avsnitt/020-grisen-badar/film/avsnitt-020-en.mp4; O=produktion/youtube/shorts/grisen-badar/en; SIDA=?en
SCENER=("avsnitt/020-grisen-badar/scener/badet 5.266")
source produktion/youtube/shorts/staende.sh <<L
grisen-badar-1-i-badkaret-en|121.56|155.77
grisen-badar-2-var-ar-leran-en|200.71|228.91
L
