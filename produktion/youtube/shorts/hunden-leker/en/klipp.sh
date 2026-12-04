#!/bin/bash
# Engelska Shorts ur 021-hunden-leker (2026-12-04), stående ur den engelska kodscenen (?en), som de engelska Shortsen ur 052, 053 och 056.
# De svenska Shortsen ligger i avsnitt/021-hunden-leker/shorts/ (äldre stil, 16:9 med suddig kant). Klippen börjar och slutar på radskarvar
# (storyboard/rader.mjs med EN=1), filmtid i avsnitt-021-en.mp4.
# Kör från repots rot: bash produktion/youtube/shorts/hunden-leker/en/klipp.sh
F=avsnitt/021-hunden-leker/film/avsnitt-021-en.mp4; O=produktion/youtube/shorts/hunden-leker/en; SIDA=?en
SCENER=("avsnitt/021-hunden-leker/scener/lekplatsen 5.199")
source produktion/youtube/shorts/staende.sh <<L
hunden-leker-1-var-ar-bollen-en|111.46|151.00
hunden-leker-2-en-stege-en|171.00|210.47
L
