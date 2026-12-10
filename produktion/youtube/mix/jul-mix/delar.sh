# Julmix (2026-12-09, utkast): julkalenderns 24 luckor i ordning, plus ett extra (Gissa teckningen: snögubben).
# typ | film | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i filmen (s)
# Delarna är de underliggande filmerna, inte luckfilmerna (ingen kalenderram, inget "Idag öppnar vi lucka …", inget "Vi ses i morgon!").
# Början: där kritan börjar rita (luckans fran), 0 för scenfilmer. Slutet, berättelser: efter berättelsens egen hej då, före Malins "(God jul!) Hej då! Vi ses snart!" och kritirisen;
# bilden slutar ca 0,9 s efter sista ordet (övergångens första halva täcker de sista 0,9 s), ljudet tonas ut 0,25-0,4 s efter ordet. Alla slut kontrollerade med whisper på den klippta ljudbiten.
# Extrorna ligger så att två sånger aldrig står bredvid varandra: Gissa teckningen: snögubben mellan Gröna och Röda sången (lucka 13 och 14), pussel-jul är struket (Sanna, 9 dec): Rosa sången följer direkt på Borsta, borsta jul (kalenderordning).
# Sånger (11, 13, 14, 18, 20, 21) klipps aldrig i sången: de behåller sin egen kritiris och slutar när musiken tonat ut eller i svart (som Mix 6 och 8).
# Lucka 2 och 4 är byggda i kod inne i luckan: delen är luckfilmens bild från första helt öppna bild till sista bild före stängningen (lucka-2/lucka-4: klipp-lucka.sh),
#   ljudet är sidans egna ljud utan öppningsjingeln (verktyg/render-lucka.mjs --bara-ljud, lucka-N/lucka-N-effekter.wav).
# Pussel: lucka 5 och 10 slutar efter "Så fint!", före Malins "Hej då!". Sista delen (lucka 24) behåller sitt eget slut och kritiris, prenumerera-kortet börjar 0,75 s in som i Mix 8.
DELAR=(
  "intro|$INTROMAPP/intro.mp4|||||Intro"
  "film|$A/039-kaninen-aker-pulka/film/avsnitt-039.mp4|a-3b8fe0|253.30|252.50|0.4|Kaninen åker pulka|"
  "djur|lucka-2/lucka-2|a-de4b2b-h||151.03|0.5|Lammet och julkulan|"
  "film|$A/040-leoparden-gar-och-lagger-sig/film/avsnitt-040.mp4|a-8e44c9|216.80|216|0.4|Leoparden går och lägger sig|"
  "djur|lucka-4/lucka-4|a-f3a1bb-h||172.20|0.5|Grisen åker pulka|"
  "pussel|$PU/pussel-lucka-13.mp4|a-f7c225|113.20|112.70|0.4|Pussel: pepparkakan, tomten och kälken|"
  "film|$A/035-katten-hittar-julklappar/film/avsnitt-035-lucka.mp4|a-2b3a8f-h|233.10|232.50|0.25|Katten hittar julklappar|4.4"
  "film|$A/036-hunden-ater-julmat/film/avsnitt-036.mp4|a-e0803a|214.56|213.86|0.4|Hunden äter julmat|3.34"
  "film|$A/044-katten-gor-en-snogubbe/film/avsnitt-044.mp4|a-2fb5a8-h|253.20|252.45|0.4|Katten gör en snögubbe|"
  "djur|$A/041-kaninen-badar-varmt/scener/badet/badet|a-d8719c|214.40|213.75|0.25|Kaninen badar varmt|"
  "pussel|$PU/pussel-lucka-10.mp4|a-f2c230-h|111.60|111.10|0.4|Pussel: julgranen, snögubben och julklappen|"
  "sang|$A/016-blinka-lilla-stjarna/film/avsnitt-016-grovklipp.mp4|a-2e78d2|146.10|146.10|0.5|Blinka lilla stjärna|9.9"
  "film|$R/produktion/youtube/tittut/julskogen/grisen-greta/grisen-greta.mp4|a-f3a1bb-h|93.80|93|0.4|Tittut med grisen|4.0"
  "sang|$A/014-grona-traktorn/film/avsnitt-014-v2-grovklipp.mp4|a-4fae4a|206.40|206.40|0.5|Gröna sången|7.32"
  "gissa|$G/arstider/snogubbe/snogubbe-liggande-mix.mp4|a-3b8fe0-h||||Gissa teckningen: snögubben|"
  "sang|$A/013-rod-brandbil/film/avsnitt-013-final.mp4|a-e5302a|149.50|149.50|0.4|Röda sången|9.9"
  "djur|$A/045-lammet-bakar-pepparkakor/scener/julkoket/julkoket|a-a8784e-h|223.60|222.90|0.4|Lammet bakar pepparkakor|"
  "djur|$A/043-grisen-matar-faglarna/scener/snogarden/snogarden|a-3b8fe0|251.50|250.95|0.4|Grisen matar fåglarna|"
  "djur|$A/042-hunden-gar-pa-pottan/scener/badrummet/badrummet|a-33cbbc-h|219.60|218.85|0.4|Hunden går på pottan|"
  "sang|$A/007-bruna-ladbilen/film/avsnitt-007-v2-final.mp4|a-a8784e|221|221|0.6|Bruna sången|8.8"
  "djur|$A/047-katten-aker-buss/scener/resan/resan|a-f7c225-h|297.30|296.70|0.25|Katten åker buss|"
  "sang|$A/038-borsta-borsta-jul/film/avsnitt-038.mp4|a-2fb5a8|159.70|159.70|0.3|Borsta, borsta jul|8.8"
  "sang|$A/019-rosa-favoritfarg/film/avsnitt-019.mp4|a-f3a1bb-h|205.10|205.10|0.6|Rosa sången|11.1"
  "djur|$A/034-musen-pyntar-granen/scener/vardagsrummet/vardagsrummet|a-4fae4a|247.60|246.85|0.4|Musen pyntar granen|"
  "djur|$A/050-kaninen-bygger-torn/scener/granstugan/granstugan|a-3b8fe0-h|173.60|173|0.25|Kaninen bygger torn|"
  "djur|$A/051-leoparden-vaknar-pa-julafton/scener/julsovrummet/julsovrummet|c-000000-h||||Leoparden vaknar på julafton|"
  "kort|$R/produktion/youtube/prenumerera/prenumerera.mp4|||||Prenumerera|0.75"
)
