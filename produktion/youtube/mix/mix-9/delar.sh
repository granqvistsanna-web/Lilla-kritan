# Mix 9, Bondgården (2026-12-13, UTKAST 3, 2026-12-14): ordningen i ../mix-9-plan.md.
# typ | scen (utan .mp4) eller film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s)
# kallor/ är kopior av scenerna i avsnitt/ 14/12. 068, 069, 075, 076, 077, 080 och pusslen är slutrenderingar.
# Bytta 15/12: 081 förhandsvisning 8 (14/12 09:00) och 082 förhandsvisning (14/12 06:56), båda 960×540, väntar på Sanna; 083 slutrendering (14/12 23:16, 1080p). Klipptiderna oförändrade (samma längd).
# Klippen: 075, 076 och 077 slutar före "Och hej då, leoparden" (leoparden kommer tillbaka), 068, 069 och 080 före boken stängs eller "Vi ses snart!".
# 068 ligger sist (Sanna 15/12: "place this mouse morötter video last, spring earlier") och spelas hel, med hej då, stängningen och bokens slutmusik. 065 ligger fyra och slutar före stängningen (284,36). 080 slutar efter "Och hej då, leoparden! Vi ses!".
# kallor/081, 082, 083.mp4: kritirisen sist är borta (sista rena bilden fryst under övergången), sångerna är hela.
# Sanna 15/12: "add more gissa teckning to make it 50 min": katten, hunden och fåret där två delar låg direkt efter varandra. Traktorn inte (avslöjar pussel 2 och 082).
# Sanna 15/12: Ett, två, tre (084) in efter 080, långt från kycklingen i pussel 1.
# Sanna 14/12: Gröna sången (014) ut, Traktorn kör (082) och Tåget går (083) in. Gissa hästen ligger inte efter 082, där hästen är med.
# 068-utan-kritan: 068 utan "Hej då, kritan. Tack för hjälpen." (Sanna 13/12), görs med klipp-068.sh. Kör om det när kallor/068* byts.
KA=kallor
DELAR=(
  "intro|$INTROMAPP/intro.mp4|||||Intro"
  "bok|$KA/075|b-4fae4a|371.83|371.83|0.4|Leoparden matar djuren i boken"
  "gissa|$G/bondgarden/gris/gris-liggande-mix.mp4|a-f3a1bb-h||||Gissa teckningen: grisen"
  "bok|$KA/065|b-f28d3c|284.36|284.36|0.4|Våren i boken"   # före stängningen, efter musens hej då (som mix 5)
  "gissa|$G/arstider/blomma/blomma-liggande-mix.mp4|a-e93c8f-h||||Gissa teckningen: blomman"
  "bok|$KA/076|b-3b8fe0|324.27|324.27|0.4|Leoparden hälsar på djuren i boken"
  "pussel|$KA/pussel-mix-9.mp4|c-000000||||Pussel: fåret, hönan, kycklingen"
  "gissa|$G/bondgarden/katt/katt-liggande-mix.mp4|a-e93c8f-h||||Gissa teckningen: katten"   # Sanna 15/12: fler Gissa, 50 min
  "sang|$KA/082.mp4|a-4fae4a-h||||Traktorn kör"
  "gissa|$G/bondgarden/anka/anka-liggande-mix.mp4|a-f7c225||||Gissa teckningen: ankan"   # inte ankungen: den är gjord för ABC och säger "Ankungen börjar på A!"
  "bok|$KA/077|b-33cbbc|247.47|247.47|0.4|Leoparden mjölkar kon i boken"
  "gissa|$G/bondgarden/hund/hund-liggande-mix.mp4|a-e5302a||||Gissa teckningen: hunden"
  "sang|$KA/081.mp4|b-f28d3c||||Lilla morot"
  "gissa|$G/bondgarden/hast/hast-liggande-mix.mp4|a-3b8fe0-h||||Gissa teckningen: hästen"
  "bok|$KA/069|b-9a5a32-h|233.73|233.73|0.4|Räven och äpplena i boken"
  "gissa|$G/bondgarden/far/far-liggande-mix.mp4|a-3b8fe0||||Gissa teckningen: fåret"   # långt efter fåret i pussel 1
  "pussel|$KA/pussel-mix-9b.mp4|c-000000-h||||Pussel: fågelskrämman, ladan, traktorn"
  "sang|$KA/083.mp4|a-e5302a||||Tåget går"
  "gissa|$G/arstider/fagel/fagel-liggande-mix.mp4|a-3b8fe0||||Gissa teckningen: fågeln"
  "bok|$KA/080|b-f28d3c|257.60|257.60|0.4|Leoparden odlar morötter i boken"
  "sang|$KA/084.mp4|a-4fae4a||||Ett, två, tre"   # Sanna 15/12: "add 123 song". Förhandsvisning 3 (15/12 07:12), 960×540, irisen fryst bort som 081–083
  "gissa|$G/bondgarden/ko/ko-liggande-mix.mp4|a-f3a1bb-h||||Gissa teckningen: kon"
  "bok|$KA/068-utan-kritan|b-4fae4a||||Musen och moroten i boken"
  "kort|$R/produktion/youtube/prenumerera/prenumerera.mp4|||||Prenumerera"
)
