#!/bin/bash
# Engelska Shorts ur 056-raven-gar-och-lagger-sig (2026-12-04), stående ur den engelska kodscenen (?en). Inga svenska Shorts finns för avsnittet.
# Klippen börjar och slutar på radskarvar (rader-en.json), filmtid i avsnitt-056-en.mp4.
# Kör från repots rot: bash produktion/youtube/shorts/raven-sover/en/klipp.sh
F=avsnitt/056-raven-gar-och-lagger-sig/film/avsnitt-056-en.mp4; O=produktion/youtube/shorts/raven-sover/en; SIDA=?en
SCENER=("avsnitt/056-raven-gar-och-lagger-sig/scener/sovrummet 5.233")
source produktion/youtube/shorts/staende.sh <<L
raven-sover-1-for-liten-for-stor-lampa-en|101.40|144.96|106.77-116.00:450,117.40-119.57:450,123.00-126.90:800,126.90-128.97:520
raven-sover-2-skuggravar-en|153.24|176.57|148.0-163.87:1150
L
