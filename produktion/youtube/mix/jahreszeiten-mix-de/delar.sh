# Die vier Jahreszeiten (tyska mixen till Kleine Kreide), 2026-12-15. Bygg: bash produktion/youtube/mix/jahreszeiten-mix-de/satt-ihop.sh
# typ | scen (utan .mp4) | övergång in i delen | bilden slutar (s) | ljudet slutar (s) | uttoning (s) | kapitel | delens början i scenen (s)
# De fyra tyska årstidsböckerna (Frühling, Sommer, Herbst, Winter) i årstidsordning, sedan 077 (Wir melken die Kuh) sist och hel med bokens slutmusik, och Abonnieren-kortet.
# Böckerna är scenerna (boken-de + effekter, bokens intromusik läggs av motorn), klippta efter sista repliken (Tschüss, … Bis bald!) före stängningen: 065 och 062 288,0, 063 333,0, 064 327,4.
# Inga Rate mal!, inga nya röster, ingen ny musik. Sanna 15/12: ut nu, trots att 065 egentligen har premiär 28 feb.
bok() { ls -d $A/$1-*/scener/boken | head -1; }
DELAR=(
  "bok|$(bok 065)/boken-de||288.0|288.0|0.4|Frühling im Buch: Die Blumen haben Durst"
  "bok|$(bok 062)/boken-de|a-f7c225|288.0|288.0|0.4|Sommer im Buch: Eis und eine Sandburg"
  "bok|$(bok 063)/boken-de|b-f28d3c|333.0|333.0|0.4|Herbst im Buch: Blätter, Regen und Pfützen"
  "bok|$(bok 064)/boken-de|a-3b8fe0|327.4|327.4|0.4|Winter im Buch: Wir bauen einen Schneemann"
  "bok|$(bok 077)/boken-de|b-33cbbc||||Wir melken die Kuh"
  "kort|$R/produktion/youtube/prenumerera/prenumerera-de.mp4|||||Abonnieren"
)
