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
# UTKAST 9 (2026-12-25, Sanna: "move toothbrush song to last and make it short version and add new song from suno", "use new intro", "gissa ljudet to add too"):
#  - 031 ligger sist i en kort version på 72 s (öppningen, grisen, alla tre, slutet, dansen) med sin egen kritiris till svart. 113 Borsta tänderna! (Suno 24/12, hel) på dess gamla plats, förhandsvisning tills 113 är slutrenderad.
#  - 068 slutar nu efter "Hej då, musen!" (286,3), före "Hej då! Vi ses snart!" (286,6) och stängningen.
#  - Introt är sångintro v2 (render.sh gron "Bondgården"), 075 öppnas ur dess gröna svep. Fem Gissa ljudet: hönan före pussel 1, tåget före 083, biet, musen, tandborsten före borstasången. Aldrig två gissa i rad.
#  - Källorna: bygg-utkast-9.sh. Bygg: UT=mix-9-utkast-9.mp4 bash ../scenmix.sh mix-9 (mix-9.mp4 är den uppladdade).
# UTKAST 10 (2026-12-25, Sanna: "update farm mix with 116 and remove the other borsta video"): 116 Borsta tänderna på bondgården sist, hel. 113 och 031 kort är ute.
#  - Gissa blomman och Gissa ljudet: hönan ligger nu direkt efter varandra, där 113 låg.
#  - UTKAST 11 (25/12): 116 slutrenderad i 1080p (film/116-scen.mp4, utan prenumerera-kortet), med putsad tandkräm och hästens mindre mun.
# UTKAST 12 (26/12, QA, inte byggt): 081, 082 och 084 ur de färdiga filmerna i 1080p, de rättade 075, 076 och 077, 015 utan grönt i början (allt i bygg-utkast-12.sh).
#  - Målen −13 och −16 sist på raden: pusslen låg 2 LU under grannarna, musen började starkt efter Bä, bä, vita lamm.
#  - 116 läses direkt ur film/116-scen.mp4: lägg den med hästens rättade klapp (0:46) där först.
# UTKAST 13 (27/12, Sanna: "in the farm mix remove the blomma from gissa"): Gissa blomman är ute. Mellan 065 och pussel 1 ligger bara Gissa ljudet: hönan.
# UTKAST 14 (27/12, Sanna till managern: "Ja, bygg om"): 075, 076 och 077 med svag vit kant inne i djuren (avsnitt-NNN-kant.mp4 ur farm-sessionens arbetsträd, se bygg.sh). Allt annat som utkast 13.
#  - BF väljer bokfilmerna: kant (utkast 14) eller ny (utkast 12 och 13). 082 (hönan, hästen) och 084 (hönan) har samma dockor och kommer också med ny kant (managern 27/12), som kallor/082-kant.mp4 och 084-kant.mp4.
KA=kallor; BF=${BF:-kant}; SF=hel; [ $BF != kant ] || SF=kant   # SF: sångerna 082 och 084 (hel = före kantbytet)
# 16/12 (Sanna: "update with less yellow videos"): räven (069) och leopardens morotsbok (080) ut; 031 Borsta bondgården, 067 Grodan och badbollen och 015 Bä, bä, vita lamm in.
# Leoparden tre gånger, utspridd. 077 är nu sista leopardboken och behåller "Och hej då, leoparden!". kallor/015 och 031: ur färdiga avsnitten utan intro, irisen sist fryst bort.
DELAR=(
  "kort|intro/intro-v2.mp4|||||Intro"
  "bok|$KA/075-$BF||371.83|371.83|0.4|Leoparden matar djuren i boken"
  "gissa|$G/bondgarden/gris/gris-liggande-mix.mp4|a-f3a1bb-h||||Gissa teckningen: grisen"
  "bok|$KA/065|b-f28d3c|284.36|284.36|0.4|Våren i boken"   # före stängningen, efter musens hej då (som mix 5)
  "ljud|$KA/ljud-hona.mp4|a-f28d3c||||Gissa ljudet: hönan"
  "pussel|$KA/pussel-mix-9.mp4|c-000000||||Pussel: fåret, hönan, kycklingen||-13"
  "gissa|$G/bondgarden/katt/katt-liggande-mix.mp4|a-e93c8f-h||||Gissa teckningen: katten"   # Sanna 15/12: fler Gissa, 50 min
  "sang|$KA/082-$SF.mp4|a-4fae4a-h||||Traktorn kör"
  "gissa|$G/bondgarden/anka/anka-liggande-mix.mp4|a-f7c225||||Gissa teckningen: ankan"   # inte ankungen: den är gjord för ABC och säger "Ankungen börjar på A!"
  "bok|$KA/076-$BF|b-3b8fe0|324.27|324.27|0.4|Leoparden hälsar på djuren i boken"
  "gissa|$G/bondgarden/hund/hund-liggande-mix.mp4|a-e5302a||||Gissa teckningen: hunden"
  "sang|$KA/081-hel.mp4|b-f28d3c||||Lilla morot"
  "gissa|$G/bondgarden/hast/hast-liggande-mix.mp4|a-3b8fe0-h||||Gissa teckningen: hästen"
  "bok|$KA/067|b-4fae4a|258.50|258.50|0.4|Grodan och badbollen i boken"
  "gissa|$G/bondgarden/far/far-liggande-mix.mp4|a-3b8fe0||||Gissa teckningen: fåret"   # långt efter fåret i pussel 1
  "pussel|$KA/pussel-mix-9b.mp4|c-000000-h||||Pussel: fågelskrämman, ladan, traktorn||-13"
  "ljud|$KA/ljud-tag.mp4|a-3b8fe0-h||||Gissa ljudet: tåget"
  "sang|$KA/083.mp4|a-e5302a||||Tåget går"
  "gissa|$G/arstider/fagel/fagel-liggande-mix.mp4|a-3b8fe0||||Gissa teckningen: fågeln"
  "bok|$KA/077-$BF|b-33cbbc|252.40|252.40|0.4|Leoparden mjölkar kon i boken"
  "ljud|$KA/ljud-bi.mp4|a-f7c225-h||||Gissa ljudet: biet"
  "sang|$KA/015-ren.mp4|a-e93c8f-h||||Bä, bä, vita lamm"
  "ljud|$KA/ljud-mus.mp4|a-3b8fe0-h||||Gissa ljudet: musen||-16"
  "sang|$KA/084-$SF.mp4|a-4fae4a||||Ett, två, tre"   # Sanna 15/12: "add 123 song"
  "gissa|$G/bondgarden/ko/ko-liggande-mix.mp4|a-f3a1bb-h||||Gissa teckningen: kon"
  "bok|$KA/068-utan-kritan|b-4fae4a|286.3|286.3|0.4|Musen och moroten i boken"
  "ljud|$KA/ljud-tandborste.mp4|a-f28d3c-h||||Gissa ljudet: tandborsten"
  "sang|$A/116-borsta-tanderna-pa-bondgarden/film/116-scen.mp4|a-2fb5a8|163.9|163.9|0.1|Borsta tänderna på bondgården"   # slutslaget klingar ut 163,8, irisen är stängd 163,3
  "kort|$R/produktion/youtube/prenumerera/prenumerera.mp4|||||Prenumerera"
)
