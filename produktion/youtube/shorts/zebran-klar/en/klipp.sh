#!/bin/bash
# Engelska Shorts ur 052-zebran-klar-pa-sig (2026-12-04), stående ur den engelska kodscenen (?en). Inga svenska Shorts finns för avsnittet.
# Klippen börjar och slutar på radskarvar (rader-en.json), filmtid i avsnitt-052-en.mp4.
# Kör från repots rot: bash produktion/youtube/shorts/zebran-klar/en/klipp.sh
F=avsnitt/052-zebran-klar-pa-sig/film/avsnitt-052-en.mp4; O=produktion/youtube/shorts/zebran-klar/en; SIDA=?en
SCENER=("avsnitt/052-zebran-klar-pa-sig/scener/sovrummet 5.233")
source produktion/youtube/shorts/staende.sh <<L
zebran-klar-1-var-ar-strumpan-en|71.36|127.70
zebran-klar-2-for-liten-for-stor-en|132.46|181.70|163.07-168.30:650,168.30-172.27:820
L
