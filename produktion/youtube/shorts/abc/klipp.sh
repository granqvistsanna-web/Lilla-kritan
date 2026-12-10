#!/bin/bash
# Kritans ABC A–E som Shorts, stående 1080×1920 renderat ur filmernas egna kodscener (staende.sh, verktyg/render-staende.mjs). Filmtid = scentid.
# Två per bokstav: 1 "Vem är det?" (kritan ritar bokstaven, bokstaven hälsar, kritan ritar kompisen, gissningspausen, svaret, "Hej, …!")
# och 2 "Busiga kritan!" (kritan ritar fel sak, gissningspausen, Malin skrattar, "Hej då, …!"). Tiderna är replikernas start i window.LJUD:
# klippen börjar och slutar mellan Malins repliker, och musiken är instrumentala slingor, så den tonar in och ut på 0,3 s.
# Fönstret följer bokstavens figur (FIGUR, utan mellanslag: staende.sh delar på dem). --fast (scentid:skärmens x) låser det på bokstavsklossen
# i introt och medan kritan ritar figuren (960), på det felritade till höger (1150) från "Nu ritar kritan" tills bokstaven undrar,
# och längst till vänster (300, fönstret mot bildkanten) när figuren står till vänster i helbild, så att bokstavsmärket i hörnet syns helt
# i stället för halvt. I närbilderna följer fönstret figuren. Slutet ligger strax före kamerans nästa zoom (mätt i #topp:s viewBox).
# Kör från repots rot: bash produktion/youtube/shorts/abc/klipp.sh [a b c d e]
kor() {   # kor <bokstav> <namn>|<start>|<slut>[|fast]
  local l=$1 rad=$2; F=produktion/youtube/alfabet/abc-$l-recept-3/abc-$l-recept-3.mp4; SCENER=("produktion/youtube/alfabet/abc-$l-recept-3 0")
  O=produktion/youtube/shorts/abc/${rad%%|*}; mkdir -p $O
  source produktion/youtube/shorts/staende.sh <<< "$rad"
}
for l in ${@:-a b c d e}; do FIGUR='#saker>g:first-child'; case $l in
  a) kor a 'abc-a-1-vem-ar-det|2.3|44.4|2-27.9:960,42.0-44.4:300'
     kor a 'abc-a-2-busiga-kritan|61.0|86.6|61.0-72.6:1150,72.6-74.4:300,76.9-86.6:300' ;;
  b) kor b 'abc-b-1-vem-ar-det|2.3|43.9|2-27.9:960,41.5-43.9:300'
     kor b 'abc-b-2-busiga-kritan|59.7|86.2|59.7-73.1:1150,73.1-75.4:300,77.8-86.2:300' ;;
  c) kor c 'abc-c-1-vem-ar-det|2.3|43.4|2-27.9:960,41.0-43.4:300'
     kor c 'abc-c-2-busiga-kritan|62.3|84.65|62.3-72.6:1150,72.6-74.8:300,77.0-84.65:300' ;;
  d) FIGUR='#saker>g:nth-child(3)'   # dinon är tredje saken i D
     kor d 'abc-d-1-vem-ar-det|2.3|43.9|2-27.9:960,41.7-43.9:300'
     kor d 'abc-d-2-busiga-kritan|60.7|84.3|60.7-71.9:1150,71.9-73.6:300,76.0-84.3:300' ;;
  e) kor e 'abc-e-1-vem-ar-det|2.3|42.9|2-27.9:960,40.5-42.9:300'
     kor e 'abc-e-2-busiga-kritan|59.1|82.6|59.1-70.3:1150,70.3-72.2:300,74.4-82.6:300' ;;
  # F–P (9/12): samma recept ur scenerna som renderades om 8/12. Bara F har "Nu ritar kritan", de andra börjar på "Hmm …".
  # Helbilden och den felritade saken mätta per bokstav (9/12): figuren står inte alltid längst till vänster, och i J, K, L, M och N ryms figuren inte med märket, så fönstret visar hela figuren utan märke (ett halvt märke ser fel ut),
  # utom när bokstaven undrar över det felritade (400): då syns märket och figuren delvis.
  # Slutet på 1 strax före nästa zoom (N: före nästa replik), på 2 strax före "Prova igen, kritan!". P har en andra närbild i 2.
  f) kor f 'abc-f-1-vem-ar-det|2.46|45.6|2-31.07:960,41.96-45.6:300'
     kor f 'abc-f-2-busiga-kritan|64.35|92.57|64.35-77.15:1180,77.15-79.8:300,82.3-92.57:300' ;;
  g) kor g 'abc-g-1-vem-ar-det|3.63|42.25|3-29.87:960,39.88-42.25:330'
     kor g 'abc-g-2-busiga-kritan|60.49|83.11|60.49-70.57:1210,70.57-72.9:330,75.4-83.11:330' ;;
  h) kor h 'abc-h-1-vem-ar-det|2.33|42.95|2-30.8:960,40.67-42.95:330'
     kor h 'abc-h-2-busiga-kritan|59.17|84.25|59.17-69.54:1180,69.54-72.0:330,74.5-84.25:330' ;;
  i) kor i 'abc-i-1-vem-ar-det|2.31|39.45|2-26.67:960,36.89-39.45:330'
     kor i 'abc-i-2-busiga-kritan|55.02|79.25|55.02-65.73:1180,65.73-67.9:330,69.8-79.25:330' ;;
  j) kor j 'abc-j-1-vem-ar-det|2.3|43.25|2-28.5:960,38.86-43.25:600'
     kor j 'abc-j-2-busiga-kritan|62.86|90.35|62.86-74.58:1240,74.58-77.3:400,79.8-90.35:600' ;;
  k) kor k 'abc-k-1-vem-ar-det|2.46|41.45|2-28.53:960,38.9-41.45:600'
     kor k 'abc-k-2-busiga-kritan|63.86|90.74|63.86-74.62:1240,74.62-77.2:400,79.7-90.74:600' ;;
  l) FIGUR='#saker>g:nth-child(2)'   # figuren är andra saken i L, M och N
     kor l 'abc-l-1-vem-ar-det|2.4|41.15|2-28.85:960,38.98-41.15:600'
     kor l 'abc-l-2-busiga-kritan|61.02|90.38|61.02-74.26:1240,74.26-76.7:400,79.2-90.38:600' ;;
  m) FIGUR='#saker>g:nth-child(2)'
     kor m 'abc-m-1-vem-ar-det|2.43|41.35|2-28.66:960,39.05-41.35:600'
     kor m 'abc-m-2-busiga-kritan|64.63|93.33|64.63-76.31:1240,76.31-79.2:400,81.7-93.33:600' ;;
  n) FIGUR='#saker>g:nth-child(2)'
     kor n 'abc-n-1-vem-ar-det|2.45|43.42|2-28.5:960,39.13-43.42:600'
     kor n 'abc-n-2-busiga-kritan|68.5|95.82|68.5-78.93:1530,78.93-81.8:400,84.3-95.82:600' ;;
  p) FIGUR='#saker>g:nth-child(3)'   # pandan är tredje saken i P
     kor p 'abc-p-1-vem-ar-det|2.42|40.55|2-27.28:960,37.39-40.55:300'
     kor p 'abc-p-2-busiga-kritan|64.13|91.77|64.13-75.01:930,75.01-77.5:300,80.0-82.9:300,86.7-91.77:300' ;;
esac; done
