#!/bin/bash
# Engelsk version av ../klipp.sh, gjord med verktyg/shorts-en.py (samma rader, engelska tider, scenen med ?en).
# Kör från repots rot: bash produktion/youtube/shorts/raven-blabar/en/klipp.sh
UTAN_IN=1   # ingen toning in: Malin börjar direkt efter skarven
F=avsnitt/059-raven-plockar-blabar/film/avsnitt-059-en.mp4; O=produktion/youtube/shorts/raven-blabar/en; SIDA=?en
SCENER=("avsnitt/059-raven-plockar-blabar/scener/skogen 4.799")
source produktion/youtube/shorts/staende.sh <<L
raven-blabar-1-korgen-och-bla-tunga-en|74.42|116.98|68.49-82.57:860,83.47-87.4:860,87.4-92.86:880,92.86-97.97:860
raven-blabar-2-var-finns-fler-en|187.97|235.58|212.49-218.05:960
L
