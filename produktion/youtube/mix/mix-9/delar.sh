# Mix 9, Bondgården (2026-12-13, UTKAST 1): ordningen i ../mix-9-plan.md.
# typ | scen (utan .mp4) eller film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s)
# kallor/ är kopior av filmerna som de såg ut 13/12 (andra sessioner renderar om 075, 080, 081 och pusslen). Byt till scenerna i avsnitt/ i slutbygget:
# 075, 069, 080 och 081 är förhandsvisningar (960×540, 15 bilder/s). Mät om klipptiderna om en scen ändras.
# Klippen: 075, 076 och 077 slutar före "Och hej då, leoparden" (leoparden kommer tillbaka), 065, 068 och 069 före boken stängs eller "Vi ses snart!".
# 080 spelas hel, med hej då, stängningen och bokens slutmusik. Gröna sången som i mix 8, hel.
# kallor/081.mp4: kritirisen sist är borta (bilden fryst 74,87–75,80 under övergången), sången är hel.
# 068-utan-kritan: 068 utan "Hej då, kritan. Tack för hjälpen." (Sanna 13/12), görs med klipp-068.sh. Kör om det när kallor/068* byts.
KA=kallor
DELAR=(
  "intro|$INTROMAPP/intro.mp4|||||Intro"
  "bok|$KA/075|b-4fae4a|371.83|371.83|0.4|Leoparden matar djuren i boken"
  "gissa|$G/bondgarden/gris/gris-liggande-mix.mp4|a-f3a1bb-h||||Gissa teckningen: grisen"
  "bok|$KA/068-utan-kritan|b-f28d3c|286.03|286.03|0.4|Musen och moroten i boken"
  "gissa|$G/arstider/blomma/blomma-liggande-mix.mp4|a-e93c8f-h||||Gissa teckningen: blomman"
  "bok|$KA/076|b-3b8fe0|324.27|324.27|0.4|Leoparden hälsar på djuren i boken"
  "pussel|$KA/pussel-mix-9.mp4|c-000000||||Pussel: fåret, hönan, kycklingen"
  "sang|$A/014-grona-traktorn/film/avsnitt-014-v2-grovklipp.mp4|a-4fae4a-h|206.40|206.40|0.5|Gröna sången|7.32"
  "gissa|$G/bondgarden/hast/hast-liggande-mix.mp4|a-a8784e||||Gissa teckningen: hästen"
  "bok|$KA/077|b-33cbbc|247.47|247.47|0.4|Leoparden mjölkar kon i boken"
  "sang|$KA/081.mp4|b-f28d3c||||Lilla morot"
  "gissa|$G/bondgarden/anka/anka-liggande-mix.mp4|a-f7c225||||Gissa teckningen: ankan"   # inte ankungen: den är gjord för ABC och säger "Ankungen börjar på A!"
  "bok|$KA/065|b-4fae4a|284.36|284.36|0.5|Våren i boken"
  "gissa|$G/bondgarden/ko/ko-liggande-mix.mp4|a-f3a1bb-h||||Gissa teckningen: kon"
  "bok|$KA/069|b-9a5a32-h|233.73|233.73|0.4|Räven och äpplena i boken"
  "pussel|$KA/pussel-mix-9b.mp4|c-000000-h||||Pussel: fågelskrämman, ladan, traktorn"
  "gissa|$G/arstider/fagel/fagel-liggande-mix.mp4|a-3b8fe0||||Gissa teckningen: fågeln"
  "bok|$KA/080|b-f28d3c||||Leoparden odlar morötter i boken"
  "kort|$R/produktion/youtube/prenumerera/prenumerera.mp4|||||Prenumerera"
)
