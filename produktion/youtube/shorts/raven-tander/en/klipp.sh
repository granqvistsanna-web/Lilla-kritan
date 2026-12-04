#!/bin/bash
# Engelsk version av ../klipp.sh, gjord med verktyg/shorts-en.py (samma rader, engelska tider, scenen med ?en).
# Kör från repots rot: bash produktion/youtube/shorts/raven-tander/en/klipp.sh
UTAN_IN=1   # ingen toning in: Malin börjar direkt efter skarven
F=avsnitt/055-raven-borstar-tanderna/film/avsnitt-055-en.mp4; O=produktion/youtube/shorts/raven-tander/en; SIDA=?en
SCENER=("avsnitt/055-raven-borstar-tanderna/scener/badet 4.879")
source produktion/youtube/shorts/staende.sh <<L
raven-tander-1-lagom-tandborste-en|87.54|131.66|99.78-105.49:990,105.49-107.94:830,107.94-109.86:920,109.86-110.66:1080,110.66-116.99:1240,116.99-117.87:1030,117.87-122.51:790,122.51-127.84:900||82.16-84.82:1.25,1108,432;84.82-86.12:1.25,1108,432>0.9,1585,432;86.12-93.76:0.9,1585,432;93.76-94.84:0.9,1585,432>1.25,1072,432;94.84-99.78:1.25,1072,432
raven-tander-2-borsta-ett-tva-tre-en|193.48|219.84
L
