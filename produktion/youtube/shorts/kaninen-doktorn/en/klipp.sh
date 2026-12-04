#!/bin/bash
# Engelsk version av ../klipp.sh, gjord med verktyg/shorts-en.py (samma rader, engelska tider, scenen med ?en).
# Kör från repots rot: bash produktion/youtube/shorts/kaninen-doktorn/en/klipp.sh

F=avsnitt/046-kaninen-gar-till-doktorn/film/avsnitt-046-en.mp4; O=produktion/youtube/shorts/kaninen-doktorn/en; SIDA=?en
SCENER=("avsnitt/046-kaninen-gar-till-doktorn/scener/mottagningen 4.818")
source produktion/youtube/shorts/staende.sh <<L
doktorn-1-dunk-dunk-en|108.67|151.85
doktorn-2-gapa-aaa-en|195.99|246.97
doktorn-3-var-ar-leoparden-en|246.97|284.74|272.5-278.83:700,278.83-279.92:1000
L
