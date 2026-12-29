#!/usr/bin/env python3
"""Alla tyska ABC-manus ur ett ställe. python3 abc-de/manus.py  ->  abc-de/manus.md (tyska + svensk betydelse) och abc-de/rost/<b>.txt (att spela in), ../abc-de-fast/rost.txt (raderna som är lika i alla bokstäver) och ../abc-h-recept-3/de/rost.txt.
Raderna som är lika i alla bokstäver står i GEMENSAMT och spelas in en gång. Ändra här, inte i de skapade filerna."""
import os
H = os.path.dirname(os.path.abspath(__file__))
TAG = dict(h='happy', w='warm', c='curious', p='playful', s='surprised', l='laughs')
ART = dict(m=('Ein', 'der', 'den', 'er', 'kleiner'), f=('Eine', 'die', 'die', 'sie', 'kleine'), n=('Ein', 'das', 'das', 'es', 'kleines'), p=('', 'die', 'die', 'sie', ''), x=('', 'das', 'das', 'es', ''))
GEMENSAMT = '''p-hej-hej|w|Hallo!|Hej!
p-kritan-ritar|w|Schau mal! Der Malstift malt einen Buchstaben.|Titta! Kritan ritar en bokstav.
n-ska-vi-leka|c|Wollen wir zusammen spielen?|Ska vi leka tillsammans?
n-ja-vad-kul|h|Au ja! Los geht's!|Åh ja! Nu börjar vi!
n-vad-ritar-nu|c|Was malt der Malstift denn jetzt?|Vad ritar kritan nu?
p-hmm|c|Hm?|Hm?
p-vem|c|Wer ist das wohl?|Vem är det, månne?
n-kan-du-kritan|p|Kannst du das, lieber Malstift?|Kan du det, kära kritan?
p-vad-blir|c|Was wird das wohl?|Vad blir det?
n-busiga|l|Haha! So ein frecher Malstift!|Ha ha! Vilken busig krita!
p-engang|h|Wir versuchen es noch mal!|Vi försöker en gång till!
n-tack|h|Danke, lieber Malstift!|Tack, kära kritan!
p-nuleker|h|Jetzt spielen wir mit den Bausteinen!|Nu leker vi med klossarna!
n-titta-noga-1|c|Schau genau hin!|Titta noga!
n-vad-gor-kritan|s|Huch! Was macht denn der Malstift da?|Oj! Vad gör kritan där?
p-nu-dansar|h|Jetzt wird getanzt!|Nu blir det dans!
p-hej-da-slut|w|Tschüss! Bis bald!|Hej då! Vi ses snart!'''
M = 'lieber Malstift'
# bokstav, scen att utgå från, ord 1 / fel sak / ord 2 / ord 3 (tyska, genus, svenska), sedan berättelsen: behov, fel, önskan, efter ord 2, före ord 3, efter ord 3.
# '+': bokstaven finns inne i ordet i stället för först. '=': den gemensamma "Danke, lieber Malstift!".
B = [
('A','A',('Affe','m','apa'),('Socke','f','strumpa'),('Apfel','m','äpple'),('Ananas','f','ananas'),
 ['s Huch! Was knurrt denn da?|Oj! Vad är det som kurrar?','w Der Affe hat Hunger!|Apan är hungrig!',f'p {M}, malst du was Leckeres?|Kära kritan, ritar du något gott?'],
 'p Eine Socke kann man doch nicht essen!|En strumpa kan man ju inte äta!','p Was Leckeres mit A, bitte!|Något gott på A, tack!',
 ['p Der Apfel rollt. Kuller, kuller!|Äpplet rullar. Rull, rull!','w Bitte schön, kleiner Affe!|Varsågod, lilla apan!','h Mampf, mampf! Lecker!|Mums, mums! Gott!'],
 f'c Noch mehr? Malst du noch was, {M}?|Mer? Ritar du något till, kära kritan?',
 ['p Huch! Die Blätter kitzeln!|Oj! Bladen kittlar!','l Ha… ha… hatschi!|A… a… atjo!','w Gesundheit, kleiner Affe!|Prosit, lilla apan!','h Jetzt ist der Affe satt!|Nu är apan mätt!']),
('B','B',('Bär','m','björn'),('Kuh','f','ko'),('Ball','m','boll'),('Ballon','m','ballong'),
 ['w Der Bär will spielen.|Björnen vill leka.','w Aber er hat gar nichts zum Spielen.|Men den har inget att leka med.',f'p {M}, malst du was zum Spielen?|Kära kritan, ritar du något att leka med?'],
 'p Die Kuh ist doch kein Spielzeug!|Kon är ju ingen leksak!','p Was zum Spielen mit B, bitte!|Något att leka med på B, tack!',
 ['h Der Ball hüpft! Boing, boing!|Bollen studsar! Boing, boing!','h Und der Bär hüpft mit!|Och björnen hoppar med!','p Hopp, hopp, hopp!|Hopp, hopp, hopp!'],
 f'p {M}, malst du was, das fliegt?|Kära kritan, ritar du något som flyger?',
 ['s Oh! Der Ballon fliegt!|Åh! Ballongen flyger!','p Hoch, hoch, hoch!|Upp, upp, upp!','w Und wieder runter. Das macht Spaß!|Och ner igen. Vad roligt!']),
('C','C (engelska)',('Clown','m','clown'),('Ball','m','boll'),('Cabrio','n','cabriolet'),('Cookie','m','kaka'),
 ['w Der Clown will losfahren.|Clownen vill åka i väg.','c Aber womit denn?|Men med vad då?',f'p {M}, malst du was zum Fahren?|Kära kritan, ritar du något att åka i?'],
 'p Mit einem Ball kann man doch nicht fahren!|Man kan ju inte åka i en boll!','p Was zum Fahren mit C, bitte!|Något att åka i på C, tack!',
 ['s Huch! Da fehlt ja ein Rad!|Oj! Det fattas ju ett hjul!'],
 f'p {M}, malst du was Rundes?|Kära kritan, ritar du något runt?',
 ['p Der Cookie rollt zum Cabrio.|Kakan rullar till cabrioleten.','h Jetzt ist der Cookie ein Rad!|Nu är kakan ett hjul!','h Brumm, brumm! Gute Fahrt!|Brum, brum! Trevlig resa!']),
('D','D',('Dino','m','dino'),('Schwein','n','gris'),('Dose','f','burk'),('Drache','m','drake'),
 ['w Der Dino will jemanden besuchen.|Dinon vill hälsa på någon.','c Aber wo kann er denn klopfen?|Men var kan den knacka?',f'p {M}, malst du was zum Anklopfen?|Kära kritan, ritar du något att knacka på?'],
 'p Ein Schwein ist doch keine Tür!|En gris är ju ingen dörr!','p Was zum Anklopfen mit D, bitte!|Något att knacka på på D, tack!',
 ['p Klopf, klopf, klopf!|Knack, knack, knack!','c Ist da jemand drin?|Är det någon där inne?','p Noch mal! Klopf, klopf!|En gång till! Knack, knack!'],
 f'c Wer wohnt denn in der Dose? Malst du uns das, {M}?|Vem bor i burken? Ritar du det, kära kritan?',
 ['s Schau mal! Der Drache schaut raus!|Titta! Draken tittar ut!','w Hallo, kleiner Drache!|Hej, lilla draken!','h Jetzt hat der Dino einen Freund!|Nu har dinon en vän!']),
('E','E',('Elefant','m','elefant'),('Katze','f','katt'),('Esel','m','åsna'),('Erdbeere','f','jordgubbe'),
 ['w Der Elefant will spielen.|Elefanten vill leka.','w Aber er ist ganz allein.|Men den är alldeles ensam.',f'p {M}, malst du einen Freund?|Kära kritan, ritar du en vän?'],
 'p Die Katze will lieber allein spielen!|Katten vill hellre leka själv!','p Einen Freund mit E, bitte!|En vän på E, tack!',
 ['w Hallo, kleiner Esel!|Hej, lilla åsnan!','c Spielst du mit dem Elefanten?|Leker du med elefanten?','h Der Esel hüpft, und der Elefant hüpft mit!|Åsnan hoppar, och elefanten hoppar med!'],
 f'w Oh, der Esel hat Hunger. Malst du was Leckeres, {M}?|Åh, åsnan är hungrig. Ritar du något gott, kära kritan?',
 ['w Bitte schön, kleiner Esel!|Varsågod, lilla åsnan!','h Mampf, mampf! Lecker!|Mums, mums! Gott!','h Jetzt ist der Esel satt!|Nu är åsnan mätt!']),
('F','F',('Flugzeug','n','flygplan'),('Kuh','f','ko'),('Fledermaus','f','fladdermus'),('Flagge','f','flagga'),
 ['h Das Flugzeug will um die Wette fliegen.|Flygplanet vill flyga ikapp.','w Aber es ist ganz allein.|Men det är alldeles ensamt.',f'p {M}, malst du einen Freund für das Flugzeug?|Kära kritan, ritar du en vän till flygplanet?'],
 'p Die Kuh kann doch nicht fliegen!|Kon kan ju inte flyga!','p Einen Freund mit F, bitte!|En vän på F, tack!',
 ['w Hallo, kleine Fledermaus!|Hej, lilla fladdermusen!','c Fliegst du mit?|Flyger du med?','p Flatter, flatter, flatter!|Fladder, fladder, fladder!'],
 f'c Aber wohin denn? Malst du uns das, {M}?|Men vart då? Ritar du det, kära kritan?',
 ['h Eins… zwei… drei… los!|Ett … två … tre … kör!','h Geschafft! Beide sind da!|Klart! Båda är framme!']),
('G','G',('Giraffe','f','giraff'),('Katze','f','katt'),('Grashüpfer','m','gräshoppa'),('Gurke','f','gurka'),
 ['h Die Giraffe will hüpfen.|Giraffen vill hoppa.','w Zu zweit macht das mehr Spaß.|På tu man hand är det roligare.',f'p {M}, malst du einen Freund?|Kära kritan, ritar du en vän?'],
 'p Die Katze will aber nicht hüpfen!|Men katten vill inte hoppa!','p Einen Freund mit G, bitte!|En vän på G, tack!',
 ['w Hallo, kleiner Grashüpfer!|Hej, lilla gräshoppan!','h Der Grashüpfer hüpft, und die Giraffe hüpft mit!|Gräshoppan hoppar, och giraffen hoppar med!','p Hopp, hopp, hopp!|Hopp, hopp, hopp!'],
 f'w Puh, ist das warm! Malst du was Kühles, {M}?|Puh, vad varmt! Ritar du något svalt, kära kritan?',
 ['p Knack! Die Giraffe beißt ab.|Knak! Giraffen tar en tugga.','h Und jetzt der Grashüpfer!|Och nu gräshoppan!','h Mmm, schön frisch!|Mmm, vad fräscht!']),
('H','H',('Hund','m','hund'),('Schwein','n','gris'),('Hut','m','hatt'),('Hummel','f','humla'),
 ['w Puh! Ist das heiß!|Puh! Vad hett det är!','w Der Hund braucht Schatten.|Hunden behöver skugga.',f'p {M}, malst du was, das Schatten macht?|Kära kritan, ritar du något som ger skugga?'],
 'p Ein Schwein gehört doch nicht auf den Kopf!|En gris hör ju inte hemma på huvudet!','p Was mit H für den Kopf, bitte!|Något på H till huvudet, tack!',
 ['w Bitte schön, kleiner Hund!|Varsågod, lilla hunden!','h Hut auf!|På med hatten!','w Ah, schön schattig!|Åh, skön skugga!','=','c Schau mal, am Hut ist eine Blume!|Titta, det sitter en blomma på hatten!'],
 f'p {M}, malst du noch was mit H?|Kära kritan, ritar du något mer på H?',
 ['w Hallo, kleine Hummel!|Hej, lilla humlan!','p Summ, summ! Die Hummel fliegt zum Hut.|Surr, surr! Humlan flyger till hatten.','h Da! Sie sitzt auf der Blume!|Där! Den sitter på blomman!','p Huch! Der Hut wackelt!|Oj! Hatten vickar!','h Und der Hund kichert!|Och hunden fnissar!']),
('I','I',('Igel','m','igelkott'),('Töpfchen','n','potta'),('Insel','f','ö'),('Iglu','n','igloo'),
 ['w Der Igel will ein Haus bauen.|Igelkotten vill bygga ett litet hus.','c Aber wo denn?|Men var då?',f'p {M}, malst du einen Platz für das Haus?|Kära kritan, ritar du en plats för huset?'],
 'p Auf dem Töpfchen kann man doch nicht bauen!|På pottan kan man ju inte bygga!','p Einen Platz mit I, bitte!|En plats på I, tack!',
 ['h Hopp! Der Igel springt auf die Insel.|Hopp! Igelkotten hoppar upp på ön.','='],
 f'c Und das Haus? Malst du eins mit I, {M}?|Och huset? Ritar du ett på I, kära kritan?',
 ['w Das ist ein Haus aus Schnee.|Det är ett hus av snö.','p Schnell rein, kleiner Igel!|Snabbt in, lilla igelkotten!','c Wo ist der Igel denn?|Var är igelkotten?','h Kuckuck! Da ist er!|Tittut! Där är den!']),
('J','J',('Junge','m','pojke'),('Eis','n','glass'),('Jacke','f','jacka'),('Joghurt','m','yoghurt'),
 ['s Brrr! Dem Jungen ist kalt!|Brr! Pojken fryser!','w Er braucht was Warmes zum Anziehen.|Han behöver något varmt att ta på sig.',f'p {M}, malst du was Warmes?|Kära kritan, ritar du något varmt?'],
 'p Eis ist doch kalt!|Glass är ju kallt!','p Was Warmes mit J, bitte!|Något varmt på J, tack!',
 ['p Jacke an!|På med jackan!','w Ah, schön warm!|Åh, skönt och varmt!','=','p Hopp, hopp, hopp!|Hopp, hopp, hopp!'],
 f'w Jetzt hat der Junge Hunger. Malst du was Leckeres, {M}?|Nu är pojken hungrig. Ritar du något gott, kära kritan?',
 ['h Mmm, lecker!|Mmm, gott!','p Noch ein Löffel!|En sked till!','h Alles aufgegessen!|Allt är uppätet!']),
('K','K',('Kaninchen','n','kanin'),('Schwein','n','gris'),('Kuchen','m','tårta'),('Krone','f','krona'),
 ['h Das Kaninchen hat Geburtstag!|Kaninen fyller år!',f'p {M}, malst du was Leckeres?|Kära kritan, ritar du något gott?'],
 'p Das Schwein wollte nur mal schauen!|Grisen ville bara titta!','p Was Leckeres mit K, bitte!|Något gott på K, tack!',
 ['w Bitte schön, kleines Kaninchen!|Varsågod, lilla kaninen!','c Schau mal, da brennt eine Kerze!|Titta, där brinner ett ljus!','p Pusten!|Blås!','h Die Kerze ist aus!|Ljuset är släckt!','='],
 f'p {M}, malst du noch was Schönes mit K?|Kära kritan, ritar du något fint till på K?',
 ['p Krone auf!|På med kronan!','h So ein schönes Kaninchen!|Vilken fin kanin!','h Alles Gute zum Geburtstag!|Grattis på födelsedagen!']),
('L','L',('Lamm','n','lamm'),('Kuh','f','ko'),('Lastwagen','m','lastbil'),('Laub','x','löv'),
 ['h Das Lamm will Kuckuck spielen.|Lammet vill leka tittut.','c Aber hinter was denn?|Men bakom vad då?',f'p {M}, malst du was Großes?|Kära kritan, ritar du något stort?'],
 'p Die Kuh läuft doch weg!|Kon går ju i väg!','p Was Großes mit L, bitte!|Något stort på L, tack!',
 ['p Schnell dahinter, kleines Lamm!|Snabbt bakom, lilla lammet!','c Wo ist das Lamm denn?|Var är lammet?','h Kuckuck! Da ist es!|Tittut! Där är det!','p Noch mal! Kuckuck!|En gång till! Tittut!','='],
 f'p {M}, malst du noch was mit L?|Kära kritan, ritar du något mer på L?',
 ['h So ein großer Laubhaufen!|En stor hög löv!','p Rein ins Laub!|In i löven!','c Oh, ich sehe zwei Ohren!|Åh, jag ser två öron!','h Kuckuck!|Tittut!','h Hui! Das Laub fliegt!|Hui! Löven flyger!']),
('M','M',('Maus','f','mus'),('Katze','f','katt'),('Mond','m','måne'),('Mütze','f','mössa'),
 ['w Die Maus gähnt. Sie ist müde.|Musen gäspar. Den är trött.','w Aber es ist so dunkel hier.|Men det är så mörkt här.',f'p {M}, malst du was, das leuchtet?|Kära kritan, ritar du något som lyser?'],
 'p Die Katze will doch spielen, nicht schlafen!|Katten vill ju leka, inte sova!','p Was mit M, das leuchtet, bitte!|Något på M som lyser, tack!',
 ['w Der Mond leuchtet so schön.|Månen lyser så fint.','='],
 f's Brrr! Die Maus hat kalte Ohren. Malst du was Warmes, {M}?|Brr! Musen har kalla öron. Ritar du något varmt, kära kritan?',
 ['p Mütze auf! Über beide Ohren!|På med mössan! Över båda öronen!','w Ah, schön kuschelig!|Åh, mysigt!','w Gute Nacht, kleine Maus! Schlaf schön!|God natt, lilla musen! Sov gott!','h Guten Morgen, kleine Maus!|God morgon, lilla musen!']),
('N','ny (rullandet ur A)',('Nashorn','n','noshörning'),('Auto','n','bil'),('Nuss','f','nöt'),('Nest','n','bo'),
 ['h Das Nashorn will was anstupsen.|Noshörningen vill knuffa på något.','w Aber hier ist gar nichts.|Men här finns ingenting.',f'p {M}, malst du was Kleines?|Kära kritan, ritar du något litet?'],
 'p Das Auto ist doch viel zu groß!|Bilen är ju alldeles för stor!','p Was Kleines mit N, bitte!|Något litet på N, tack!',
 ['p Ein Stups mit der Nase! Kuller, kuller!|En knuff med nosen! Rull, rull!','s Huch! Die Nuss rollt ja weg!|Oj! Nöten rullar ju i väg!'],
 f'c Wo kommt die Nuss denn hin? Malst du uns das, {M}?|Var kan nöten ligga? Ritar du det, kära kritan?',
 ['p Noch ein Stups! Kuller, kuller, plopp!|En knuff till! Rull, rull, plopp!','h Die Nuss liegt im Nest!|Nöten ligger i boet!','h Toll gemacht, kleines Nashorn!|Bra gjort, lilla noshörningen!']),
('O','O (engelska)',('Otter','m','utter'),('Katze','f','katt'),('Orange','f','apelsin'),('Ochse','m','oxe'),
 ['c Schau mal, ein Teller!|Titta, en tallrik!','w Der Otter bekommt Besuch.|Uttern ska få besök.','s Huch! Der Teller ist leer!|Oj! Tallriken är tom!',f'p {M}, malst du was Leckeres?|Kära kritan, ritar du något gott?'],
 'p Die Katze wollte nur mal schauen!|Katten ville bara titta!','p Was Leckeres mit O, bitte!|Något gott på O, tack!',
 ['p Hopp, auf den Teller!|Hopp, upp på tallriken!','='],'c Oh! Wer kommt denn da?|Åh! Vem kommer där?',
 ['w Hallo, lieber Ochse! Komm rein!|Hej, kära oxen! Kom in!','h Der Otter und der Ochse essen zusammen.|Uttern och oxen äter tillsammans.','h Mampf, mampf! Lecker!|Mums, mums! Gott!']),
('P','P (engelska)',('Panda','m','panda'),('Ente','f','anka'),('Palmblatt','n','palmblad'),('Pinguin','m','pingvin'),
 ['c Schau mal, eine Wolke!|Titta, ett moln!','s Tropf, tropf! Es regnet!|Dropp, dropp! Det regnar!','w Oje! Der Panda wird ganz nass.|Oj då! Pandan blir alldeles blöt.',f'p {M}, malst du was gegen den Regen?|Kära kritan, ritar du något mot regnet?'],
 'p Die Ente mag den Regen!|Ankan gillar regnet!','p Was mit P gegen den Regen, bitte!|Något mot regnet på P, tack!',
 ['h Jetzt bleibt der Panda trocken!|Nu håller sig pandan torr!','='],'c Platsch, platsch! Wer kommt denn da?|Plask, plask! Vem kommer där?',
 ['w Oje! Der Pinguin ist ganz nass.|Oj då! Pingvinen är alldeles blöt.','w Komm her! Hier ist Platz für zwei.|Kom hit! Här finns plats för två.','h Schau mal, der Regen ist weg!|Titta, regnet är borta!','p Platsch! Rein in die Pfütze!|Plask! Ner i vattenpölen!']),
('Q','Q (quokkan)',('Quokka','n','quokka'),('Kissen','n','kudde'),('Quilt','m','lapptäcke'),('Quietscheente','f','badanka som piper'),
 ['s Huch! Der Boden ist aber hart!|Oj! Golvet är hårt!','w Das Quokka will weich sitzen.|Quokkan vill sitta mjukt.',f'p {M}, malst du was Weiches?|Kära kritan, ritar du något mjukt?'],
 'p Das Kissen ist viel zu klein!|Kudden är alldeles för liten!','p Was Weiches mit Q, bitte!|Något mjukt på Q, tack!',
 ['w Das ist eine bunte Decke.|Det är ett täcke i många färger.','h Ah, schön weich!|Åh, så mjukt!','='],'c Oh! Wer kommt denn da?|Åh! Vem kommer där?',
 ['w Hallo, kleine Quietscheente!|Hej, lilla badankan!','w Komm her! Hier ist Platz für zwei.|Kom hit! Här finns plats för två.','p Quietsch!|Pip!','l Haha! Die Ente quietscht!|Ha ha! Ankan piper!']),
('R','R',('Roboter','m','robot'),('Schal','m','halsduk'),('Reifen','m','rockring'),('Rentier','n','ren'),
 ['h Der Roboter wackelt mit dem Bauch!|Roboten vickar på magen!','w Er will was um den Bauch drehen.|Den vill snurra något runt magen.',f'p {M}, malst du was zum Drehen?|Kära kritan, ritar du något att snurra med?'],
 'p Der Schal dreht sich doch nicht!|Halsduken snurrar ju inte!','p Was zum Drehen mit R, bitte!|Något att snurra med på R, tack!',
 ['p Und drehen! Rundherum, rundherum!|Och snurra! Runt, runt!','=','s Huch! Der Reifen rollt weg!|Oj! Rockringen rullar i väg!'],'c Wer hat den Reifen denn gefunden?|Vem har hittat rockringen?',
 ['w Hallo, kleines Rentier!|Hej, lilla renen!','h Das Rentier bringt den Reifen zurück!|Renen kommer tillbaka med rockringen!']),
('S','S',('Seehund','m','säl'),('Mond','m','måne'),('Sonne','f','sol'),('Seestern','m','sjöstjärna'),
 ['w Dem Seehund ist kalt.|Sälen fryser.',f'p {M}, malst du was Warmes, das leuchtet?|Kära kritan, ritar du något varmt som lyser?'],
 's Huch! Jetzt ist es ja Nacht!|Oj! Nu blev det ju natt!','p Was Warmes mit S, bitte!|Något varmt på S, tack!',
 ['w Mmm, schön warm!|Mmm, skönt och varmt!','='],'c Oh! Wer kommt denn da?|Åh! Vem kommer där?',
 ['w Hallo, kleiner Seestern!|Hej, lilla sjöstjärnan!','c Willst du auch in die Sonne?|Vill du också sola?','h Jetzt liegen beide in der Sonne.|Nu ligger båda i solen.']),
('T','T',('Teddy','m','nalle'),('Frosch','m','groda'),('Trommel','f','trumma'),('Triceratops','m','triceratops'),
 ['h Der Teddy klatscht!|Nallen klappar!','w Er will Musik machen.|Den vill spela musik.',f'p {M}, malst du was zum Musikmachen?|Kära kritan, ritar du något att spela på?'],
 'p Der Frosch macht doch nur quak, quak!|Grodan säger ju bara kvack, kvack!','p Was zum Musikmachen mit T, bitte!|Något att spela på på T, tack!',
 ['p Bumm, bumm, bumm!|Bom, bom, bom!','h Der Teddy trommelt!|Nallen trummar!','='],'c Oh! Wer hat die Trommel denn gehört?|Åh! Vem har hört trumman?',
 ['w Hallo, kleiner Triceratops!|Hej, lilla triceratopsen!','p Stampf, stampf! Er macht mit!|Stamp, stamp! Den är med!','h Der Teddy trommelt, und der Triceratops stampft.|Nallen trummar, och triceratopsen stampar.']),
('U','U',('Uhu','m','uv'),('Sonne','f','sol'),('Uhr','f','klocka'),('Ufo','n','ufo'),
 ['h Der Uhu backt Brötchen.|Uven bakar bullar.','c Sind sie schon fertig?|Är de klara än?',f'p {M}, malst du was, das klingelt?|Kära kritan, ritar du något som ringer?'],
 'p Die Sonne klingelt doch nicht!|Solen ringer ju inte!','p Was mit U, das klingelt, bitte!|Något på U som ringer, tack!',
 ['p Tick, tack, tick, tack!|Tick, tack, tick, tack!','h Kling! Die Brötchen sind fertig!|Pling! Bullarna är klara!','w Mmm, wie das duftet!|Mmm, vad det doftar!','='],'c Schau mal, da oben! Was kommt denn da?|Titta, där uppe! Vad kommer där?',
 ['s Das Ufo landet!|Ufot landar!','w Bitte schön, ein Brötchen für das Ufo!|Varsågod, en bulle till ufot!','h Mampf, mampf! Lecker!|Mums, mums! Gott!']),
('V','ny (växten ur V)',('Vogel','m','fågel'),('Stiefel','m','stövel'),('Vase','f','vas'),('Veilchen','n','viol'),
 ['c Schau mal, eine Blume!|Titta, en blomma!','w Oje! Die Blume hat Durst.|Oj då! Blomman är törstig.',f'p {M}, malst du was für die Blume?|Kära kritan, ritar du något till blomman?'],
 'p Der Stiefel ist doch nichts für eine Blume!|Stöveln är ju inget för en blomma!','p Was mit V für die Blume, bitte!|Något på V till blomman, tack!',
 ['p Wasser rein! Gluck, gluck!|I med vattnet! Gluck, gluck!','p Und jetzt die Blume!|Och nu blomman!','h Schau mal, wie sie sich freut!|Titta så glad den blir!','='],
 f'p {M}, malst du noch eine Blume mit V?|Kära kritan, ritar du en blomma till på V?',
 ['w Das Veilchen duftet so schön.|Violen doftar så gott.','p Rein in die Vase!|Ner i vasen!','h Wie schön!|Vad fint!']),
('W','V (svenska)',('Wal','m','val'),('Badeente','f','badanka'),('Wolke','f','moln'),('Wassermelone','f','vattenmelon'),
 ['c Schau mal, eine kleine Pflanze!|Titta, en liten planta!','w Oje! Sie hat Durst.|Oj då! Den är törstig.','p Der Wal pustet. Pfff! Nur Luft!|Valen blåser. Pfff! Bara luft!',f'p {M}, malst du was mit Wasser?|Kära kritan, ritar du något med vatten?'],
 'p Die Badeente will doch nur baden!|Badankan vill ju bara bada!','p Was Nasses mit W, bitte!|Något blött på W, tack!',
 ['p Tropf, tropf, tropf!|Dropp, dropp, dropp!','h Schau mal, die Pflanze wächst!|Titta, plantan växer!','='],'s Sie wächst und wächst! Was hängt denn da?|Den växer och växer! Vad hänger där?',
 ['s Oh! Ist die groß!|Åh! Vad stor den är!','h Toll gemacht, kleiner Wal!|Bra gjort, lilla valen!']),
('X+','T (musiken)',('Taxi','n','taxi'),('Trommel','f','trumma'),('Xylofon','n','xylofon'),('Box','f','låda'),
 ['h Das Taxi will Musik machen. Tut, tut!|Taxin vill spela musik. Tut, tut!','w Aber es kann nur tuten.|Men den kan bara tuta.',f'p {M}, malst du was zum Musikmachen?|Kära kritan, ritar du något att spela på?'],
 'p Bumm! Das ist eine Trommel!|Bom! Det är en trumma!','p Was zum Musikmachen mit X, bitte!|Något att spela på med X, tack!',
 ['p Pling, plang, plong!|Pling, plang, plong!','h Wie schön das klingt!|Så fint det låter!','='],
 f'w Jetzt räumen wir auf. Wo kommt das Xylofon rein? Malst du uns das, {M}?|Nu städar vi. Vad ska xylofonen ligga i? Ritar du det, kära kritan?',
 ['p Rein mit dem Xylofon!|I med xylofonen!','p Klapp! Deckel zu!|Klapp! På med locket!','h Alles aufgeräumt!|Allt är undanplockat!']),
('Y','Y',('Leopard','m','leopard'),('Eimer','m','hink'),('Yak','n','jak'),('Yeti','m','yeti'),
 ['c Was macht der Leopard denn da?|Vad gör leoparden där?','h Der Leopard macht Yoga!|Leoparden gör yoga!','h Yoga fängt mit Y an!|Yoga börjar på Y!','p Ganz hoch strecken!|Sträck dig högt upp!','w Zu zweit macht Yoga mehr Spaß.|På tu man hand är yoga roligare.',f'p {M}, malst du einen Freund?|Kära kritan, ritar du en vän?'],
 'p Ein Eimer macht doch kein Yoga!|En hink gör ju inte yoga!','p Einen Freund mit Y, bitte!|En vän på Y, tack!',
 ['w Hallo, kleines Yak!|Hej, lilla jaken!','h Das Yak streckt sich auch!|Jaken sträcker sig också!','='],
 f'p {M}, malst du noch einen Freund mit Y?|Kära kritan, ritar du en vän till på Y?',
 ['w Hallo, kleiner Yeti!|Hej, lilla yetin!','w Der Yeti ist ganz weich und weiß.|Yetin är alldeles mjuk och vit.','h Jetzt machen alle drei Yoga!|Nu gör alla tre yoga!']),
('Z','Z',('Zebra','n','zebra'),('Seifenblase','f','såpbubbla'),('Zeppelin','m','zeppelinare'),('Zucchini','f','zucchini'),
 ['s Schau mal, da oben! Ein Paket!|Titta, där uppe! Ett paket!','w Das Zebra will das Paket haben.|Zebran vill ha paketet.','w Aber es ist viel zu hoch.|Men det är alldeles för högt upp.',f'p {M}, malst du was, das fliegt?|Kära kritan, ritar du något som flyger?'],
 'p Eine Seifenblase kann doch kein Paket tragen!|En såpbubbla kan ju inte bära ett paket!','p Was mit Z, das fliegt, bitte!|Något på Z som flyger, tack!',
 ['p Hoch zur Wolke!|Upp till molnet!','h Hopp! Das Paket ist an Bord!|Hopp! Paketet är ombord!','w Bitte schön, kleines Zebra!|Varsågod, lilla zebran!','='],'c Was ist denn in dem Paket?|Vad är det i paketet?',
 ['h So eine schöne Zucchini!|Vilken fin zucchini!','w Danke, lieber Zeppelin!|Tack, kära zeppelinaren!']),
('Ä','Ä',('Äffchen','n','liten apa'),('Ballon','m','ballong'),('Äpfel','p','äpplen'),('Äste','p','grenar'),
 ['h Schau mal, eine Rutsche!|Titta, en rutschkana!','w Das Äffchen will nicht allein rutschen.|Den lilla apan vill inte åka ensam.',f'p {M}, malst du was zum Mitrutschen?|Kära kritan, ritar du något som kan åka med?'],
 'p Der Ballon rutscht nicht, der fliegt weg!|Ballongen åker inte, den flyger i väg!','p Was zum Mitrutschen mit Ä, bitte!|Något som kan åka på Ä, tack!',
 ['p Hui! Die Äpfel rutschen!|Hui! Äpplena åker!','p Und das Äffchen hinterher! Hui!|Och den lilla apan efter! Hui!','='],
 f'c Wo kommen die Äpfel denn her? Malst du uns das, {M}?|Var kommer äpplena ifrån? Ritar du det, kära kritan?',
 ['h Da hängen noch mehr Äpfel!|Där hänger det fler äpplen!','p Pflücken! Und noch mal rutschen!|Plocka! Och åka en gång till!','p Hui!|Hui!']),
('Ö+','Ö (havet)',('Löwe','m','lejon'),('Buch','n','bok'),('Brötchen','n','bulle'),('Möwe','f','fiskmås'),
 ['w Der Löwe ist am Meer.|Lejonet är vid havet.','w Er hat Hunger.|Det är hungrigt.',f'p {M}, malst du was Leckeres?|Kära kritan, ritar du något gott?'],
 'p Ein Buch kann man lesen, aber nicht essen!|En bok kan man läsa, men inte äta!','p Was Leckeres mit Ö, bitte!|Något gott med Ö, tack!',
 ['w Bitte schön, kleiner Löwe!|Varsågod, lilla lejonet!','h Mampf, mampf! Lecker!|Mums, mums! Gott!','='],'c Flatter, flatter! Wer kommt denn da?|Fladder, fladder! Vem kommer där?',
 ['w Hallo, kleine Möwe! Hast du auch Hunger?|Hej, lilla fiskmåsen! Är du också hungrig?','h Der Löwe teilt sein Brötchen.|Lejonet delar med sig av sin bulle.','h Jetzt sind beide satt!|Nu är båda mätta!']),
('Ü+','N (svenska)',('Küken','n','kyckling'),('Banane','f','banan'),('Schlüssel','m','nyckel'),('Glühwürmchen','n','eldfluga'),
 ['c Schau mal, eine Kiste!|Titta, en kista!','c Was ist da wohl drin?|Vad finns i den?','s Huch! Die Kiste ist zu!|Oj! Kistan är stängd!',f'p {M}, malst du was zum Aufmachen?|Kära kritan, ritar du något att öppna med?'],
 'p Mit einer Banane geht die Kiste nicht auf!|Med en banan går kistan inte upp!','p Was zum Aufmachen mit Ü, bitte!|Något att öppna med, med Ü, tack!',
 ['p Klick! Die Kiste ist auf!|Klick! Kistan är öppen!','='],'s Oh! Eine Überraschung! Wer ist denn da drin?|Åh! En överraskning! Vem är där inne?',
 ['w Hallo, kleines Glühwürmchen!|Hej, lilla eldflugan!','h Schau mal, es leuchtet!|Titta, den lyser!','p Und das Küken hüpft hinterher!|Och kycklingen hoppar efter!']),
('ß+','Ö (havet)',('Strauß','m','struts'),('Badeball','m','badboll'),('Floß','n','flotte'),('Blumenstrauß','m','blombukett'),
 ['p Wir spielen: Der Boden ist Wasser!|Vi leker att golvet är vatten!','s Huch! Der Strauß steht im Wasser!|Oj! Strutsen står i vattnet!',f'p {M}, malst du was zum Draufstehen?|Kära kritan, ritar du något att stå på?'],
 'p Der Badeball wackelt viel zu sehr!|Badbollen vickar alldeles för mycket!','p Was zum Draufstehen mit Eszett, bitte!|Något att stå på med Eszett, tack!',
 ['h Hopp! Der Strauß steht auf dem Floß!|Hopp! Strutsen står på flotten!','='],
 f'p {M}, malst du noch was mit Eszett?|Kära kritan, ritar du något mer med Eszett?',
 ['l Haha! Ein Strauß für den Strauß!|Ha ha! En bukett till strutsen! (samma ord på tyska)','w Mmm, wie der duftet!|Mmm, vad den doftar!']),
]
NYTT = {'A':'strumpan','C':'cabrioleten','D':'burken','F':'fladdermusen','G':'giraffen som figur, gurkan','N':'noshörningen som figur','O':'uttern som figur','R':'roboten (ny figur)','S':'sjöstjärnan','T':'nallen som ABC-figur, triceratopsen i ABC-stilen','U':'örontofsar på ugglan, ufot','V':'fågeln som figur, vasen, violen','X':'taxin (bilen med taxiskylt)','Y':'jaken, yetin','Ä':'grenarna med äpplen','Ö':'brödbullen, fiskmåsen','ß':'strutsen som figur, flotten, blombuketten'}
gross = lambda s: s[0].upper() + s[1:]
def rader(b):
    L, _, h, f, o2, o3, behov, fel, vill, efter2, fore3, efter3 = b
    inne = L.endswith('+'); L = L.rstrip('+'); N = 'Eszett' if L == 'ß' else L
    fa = lambda w: 'fangen' if w in ('Äpfel', 'Äste') else 'fängt'
    mit = (lambda w, auch='': f'{w} hat {"auch " if auch else ""}ein {N}!') if inne else (lambda w, auch='': f'{w} {fa(w)} {"auch " if auch else ""}mit {N} an!')
    svm = (lambda w, o='': f'{w} har {o}ett {N}!') if inne else (lambda w, o='': f'{w} börjar {o}på {N}!')
    ein = lambda o: f'{ART[o[1]][0]} {o[0]}'.strip()
    lieb = {'Clown': 'lieber Clown', 'Taxi': 'liebes Taxi', 'Strauß': 'lieber Strauß', 'Roboter': 'lieber Roboter', 'Flugzeug': 'liebes Flugzeug', 'Affe': 'kleiner Affe', 'Äffchen': 'liebes Äffchen'}.get(h[0], f'{ART[h[1]][4]} {h[0]}')
    djur = f[0] in ('Kuh', 'Katze', 'Schwein', 'Ente', 'Frosch'); fl = {'Kuh': 'liebe Kuh', 'Katze': 'liebe Katze'}.get(f[0], f'{ART[f[1]][4]} {f[0]}' if djur else f[0])
    er = ART[h[1]][3]; r = []
    g = lambda n: r.append(('g', *next(x.split('|') for x in GEMENSAMT.splitlines() if x.startswith(n + '|'))[1:]))
    def e(tag, de, sv): r.append(('e', tag, de, sv))
    def s(x):
        if x == '=': return g('n-tack')
        a, sv = x.split('|'); e(a[0], gross(a[2:]), sv)
    svh = h[2]
    g('p-hej-hej'); g('p-kritan-ritar'); e('w', f'Schau mal! Das ist der Buchstabe {N}!', f'Titta! Det här är bokstaven {N}!')
    if L == 'X': e('c', 'Das X sieht aus wie ein Kreuz!', 'X ser ut som ett kryss!')
    e('h', f'Hallo, {N}!', f'Hej, {N}!'); g('n-ska-vi-leka'); g('n-ja-vad-kul'); g('n-vad-ritar-nu'); g('p-hmm'); g('p-vem')
    e('h', ein(h) + '!', gross(svh) + '!')
    if L != 'Y': e('h', mit(h[0]), svm(gross(svh)))
    e('w', f'Hallo, {lieb}!', f'Hej! (till: {svh})')
    for x in behov: s(x)
    e('c', f'Was sagst du, {lieb}?', f'Vad säger du? (till: {svh})')
    e('c', f'Da muss ein {N} drin sein?' if inne else f'Es soll mit {N} anfangen?', f'Måste det ha ett {N}?' if inne else f'Ska det börja på {N}?')
    g('n-kan-du-kritan'); g('p-vad-blir'); e('s', f'{ein(f)}!', f'{gross(f[2])}!'); g('n-busiga'); s(fel)
    e('p', f'{f[0]} hat kein {N}.' if inne else f'{f[0]} fängt nicht mit {N} an.', f'{gross(f[2])} har inget {N}.' if inne else f'{gross(f[2])} börjar inte på {N}.')
    e('w', f'Tschüss, {fl}!', f'Hej då! (till: {f[2]})'); g('p-engang'); s(vill); g('p-vad-blir')
    e('h', ein(o2) + '!', gross(o2[2]) + '!'); e('h', mit(o2[0], 1), svm(gross(o2[2]), 'också ' if not inne else 'också '))
    for x in efter2: s(x)
    s(fore3); e('h', ein(o3) + '!', gross(o3[2]) + '!'); e('h', mit(o3[0], 1), svm(gross(o3[2]), 'också '))
    for x in efter3: s(x)
    g('p-nuleker'); g('n-titta-noga-1'); (e('c', 'Wo siehst du Yoga?', 'Var ser du yoga? (klossen visar leoparden på yogamattan)'), e('h', 'Da! Yoga!', 'Där! Yoga!')) if L == 'Y' else (e('c', f'Wo ist {ART[h[1]][1]} {h[0]}?', f'Var är … ? ({svh})'), e('h', f'Da ist {er}!', 'Där!'))
    g('n-vad-gor-kritan'); e('l', f'Haha! Der Malstift hat {ART[f[1]][2]} {f[0]} fallen lassen!', f'Ha ha! Kritan tappade … ! ({f[2]})')
    e('c', f'Was hat kein {N}?' if inne else f'Was fängt nicht mit {N} an?', f'Vad har inget {N}?' if inne else f'Vad börjar inte på {N}?')
    w1 = 'Yoga' if L == 'Y' else h[0]
    e('w', f'{w1}, {o2[0]}, {o3[0]}.', f'{gross("yoga" if L == "Y" else svh)}, {o2[2]}, {o3[2]}.')
    e('h', f'Alle drei haben ein {N}!' if inne else f'Alle drei fangen mit {N} an!', f'Alla tre har ett {N}!' if inne else f'Alla tre börjar på {N}!')
    g('p-nu-dansar'); e('h', f'Tanz, {lieb}, tanz!', f'Dansa, dansa! (till: {svh})'); g('p-hej-da-slut')
    return L, r
# H-scenens egna replik-namn, i manusets ordning (de skrivs till abc-h-recept-3/de/rost.txt)
SCEN_H = '''p-bokstaven-h n-hej-h p-hund p-hund-h n-hej-hunden n-varmt n-vill-skugga n-rita-skugga n-vad-sa-du n-maste-h p-gris n-ingen-hatt p-gris-inte p-hej-da-grisen
n-nagot-pa-h p-hatt p-ocksa-hatt n-varsagod n-hatten-pa n-skugga n-blomma n-rita-mer-h p-humla p-ocksa-humla n-hej-humlan n-humlan-flyger n-humlan-landar n-hatten-vickar
n-hunden-fnissar n-var-ar-hunden n-dar-ar-den n-kritan-grisen p-inte-h n-tre-pa-h p-alla-h n-hunden-dansar'''.split()
if __name__ == '__main__':
    os.makedirs(H + '/rost', exist_ok=True)
    fil = lambda L: {'Ä': 'ae', 'Ö': 'oe', 'Ü': 'ue', 'ß': 'eszett'}.get(L, L.lower())
    os.makedirs(H + '/../abc-h-recept-3/de', exist_ok=True)
    egna = [x for x in rader(next(b for b in B if b[0] == 'H'))[1] if x[0] == 'e']; assert len(egna) == len(SCEN_H)
    open(H + '/../abc-h-recept-3/de/rost.txt', 'w').write(''.join(f'{n}  [{TAG[t]}] {de}\n' for n, (_, t, de, _) in zip(SCEN_H, egna)))
    with open(H + '/../abc-de-fast/rost.txt', 'w') as f:
        for x in GEMENSAMT.splitlines(): n, t, de, _ = x.split('|'); f.write(f'{n}  [{TAG[t]}] {de}\n')
    ut = ['# Tyska ABC – alla manus', '', 'Skapad av `abc-de/manus.py`, ändra där. Utkast, inget är inspelat. Regler och bokstavsljud: `../abc-de-plan.md`.', '',
          'Å utgår. Ä, Ö, Ü och ß tillkommer jämfört med det engelska alfabetet: 30 filmer. **Ü, Ö, ß och X** har bokstaven *inne i* orden (som svenska X-filmen), för det finns för få bildord som börjar på dem.', '',
          '## Översikt', '', '| Bokstav | Ord 1 | Ord 2 | Ord 3 | Kritan ritar fel | Scen att utgå från | Ny bild eller figur |', '|---|---|---|---|---|---|---|']
    for b in B:
        L = b[0].rstrip('+'); o = lambda x: f'{x[0]} ({x[2]})'
        ut.append(f'| **{L}** | {"Yoga (yoga), med leoparden" if L == "Y" else o(b[2])} | {o(b[4])} | {o(b[5])} | {o(b[3])} | {b[1]} | {NYTT.get(L, "–")} |')
    ut += ['', '## Rader som är lika i alla bokstäver', '', '| Tyska | Betyder |', '|---|---|'] + [f'| {x.split("|")[2]} | {x.split("|")[3]} |' for x in GEMENSAMT.splitlines()]
    ut += ['', '## Att lyssna extra på när bokstaven spelas in', '', '- G: *Giraffe* med hårt G. I: *Schnee* sist i meningen. R: *Rentier* som *Ren-tier*, aldrig som franska. V: *Vase* låter som W, *Vogel* och *Veilchen* som F.',
           '- J heter *Jot* och Q heter *Ku* i Tyskland (*Je* och *Kwe* i Österrike). ß kallas också *scharfes S* och används inte i Schweiz; båda namnen i videobeskrivningen.',
           '- Bilderna: rockringen får inte se ut som ett däck, inga bokstäver på zeppelinaren, ingen gul och svart uv (lim-märke).']
    tot = 0
    for b in B:
        L, r = rader(b); ut += ['', f'## {L}', '', '*Kursiv = gemensam rad.*', '', '| Tyska | Betyder |', '|---|---|']
        i = 0
        with open(f'{H}/rost/{fil(L)}.txt', 'w') as f:
            for k, t, de, sv in r:
                ut.append(f'| {"*" + de + "*" if k == "g" else de} | {sv} |')
                if k == 'e': i += 1; f.write(f'{fil(L)}{i:02}  [{TAG[t]}] {de}\n'); tot += len(de)
    open(H + '/manus.md', 'w').write('\n'.join(ut) + '\n')
    print(len(B), 'bokstäver,', tot, 'tecken utöver', sum(len(x.split('|')[2]) for x in GEMENSAMT.splitlines()), 'gemensamma')
