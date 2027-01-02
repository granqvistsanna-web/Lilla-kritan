"""De 21 pusslen i Vanliga och Jul (äpplet och bilen ligger i pussel-prov.py). Snitten är lagda för hand per bild.
Bitarna: 0 överst till vänster, 1 överst till höger, 2–4 nederst från vänster. ordning: (bit, id, replik). Sist avgör."""
B = 'produktion/youtube/pussel/bilder/cut/'
R = 'assets/rekvisita/'

NYA = [
    # ---------- Vanliga ----------
    dict(namn='kaninen', bild=B + 'kanin.png', bg=(200, 222, 246), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.50, topp=0.56, botten=(0.30, 0.62)),
         ordning=[(3, 'kaninen-brunt', '[curious] Något brunt.'), (2, 'kaninen-svans', '[curious] En rund svans.'),
                  (4, 'kaninen-tass', '[curious] En liten tass.'), (1, 'kaninen-oga', '[curious] Ett litet öga.'),
                  (0, 'kaninen-oron', '[excited] Långa öron!')],
         svar=('en-kanin', '[excited] En kanin!'), levande='skutta', ljud='kanin-gullig'),
    dict(namn='kon', bild=B + 'ko.png', bg=(222, 208, 238), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.30, topp=0.45, botten=(0.45, 0.68), agare=dict(h0=2)),
         ordning=[(1, 'kon-vitt', '[curious] Något vitt.'), (4, 'kon-svans', '[curious] En svans.'),
                  (3, 'kon-flackar', '[curious] Svarta fläckar.'), (0, 'kon-horn', '[curious] Två horn.'),
                  (2, 'kon-nos', '[excited] En stor rosa nos!')],
         svar=('en-ko', '[excited] En ko!'), levande='skutta', ljud='mu'),
    dict(namn='grisen', bild=B + 'gris.png', bg=(200, 226, 238), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.35, topp=0.55, botten=(0.38, 0.62), agare=dict(h0=2, b1=2)),
         ordning=[(3, 'grisen-rosa', '[curious] Något rosa.'), (1, 'grisen-knorr', '[curious] En liten knorr.'),
                  (4, 'grisen-ben', '[curious] Små ben.'), (0, 'grisen-ora', '[curious] Ett öra.'),
                  (2, 'grisen-tryne', '[excited] Ett tryne!')],
         svar=('en-gris', '[excited] En gris!'), levande='skutta', ljud='noff'),
    dict(namn='katten', bild=B + 'katt.png', bg=(200, 220, 246), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.50, topp=0.42, botten=(0.30, 0.62)),
         ordning=[(0, 'katten-orange', '[curious] Något orange.'), (4, 'katten-rander', '[curious] Ränder.'),
                  (2, 'katten-svans', '[curious] En lång svans.'), (3, 'katten-tassar', '[curious] Vita tassar.'),
                  (1, 'katten-morrhar', '[excited] Morrhår!')],
         svar=('en-katt', '[excited] En katt!'), levande='skutta', ljud='mjau-gullig'),
    dict(namn='hunden', bild=B + 'hund.png', bg=(204, 230, 200), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.42, topp=0.33, botten=(0.35, 0.66), agare=dict(topp=1)),
         ordning=[(2, 'hunden-brunt', '[curious] Något brunt.'), (4, 'hunden-svans', '[curious] En svans.'),
                  (3, 'hunden-tass', '[curious] En tass.'), (0, 'hunden-ora', '[curious] Ett långt öra.'),
                  (1, 'hunden-tunga', '[excited] En rosa tunga!')],
         svar=('en-hund', '[excited] En hund!'), levande='skutta', ljud='vov-gullig'),
    dict(namn='traktorn', bild=B + 'traktor.png', bg=(204, 230, 200), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.40, topp=0.58, botten=(0.49, 0.68), agare=dict(b1=2, h0=2, b2=4)),
         ordning=[(3, 'traktorn-rott', '[curious] Oj, något rött.'), (1, 'traktorn-ror', '[curious] Och ett rör.'),
                  (0, 'traktorn-ratt', '[excited] Titta, en ratt!'), (4, 'traktorn-litet-hjul', '[curious] Ett litet hjul.'),
                  (2, 'traktorn-stort-hjul', '[excited] Och ett stort hjul!')],
         svar=('en-traktor', '[excited] En traktor!'), levande='kora', ljud='tuff-tuff'),
    dict(namn='flygplanet', bild=B + 'flygplan.png', bg=(246, 228, 170), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.62, topp=0.72, botten=(0.35, 0.60)),
         ordning=[(3, 'flygplanet-rott', '[amused] Rött igen!'), (4, 'flygplanet-hjul', '[curious] Små, små hjul.'),
                  (2, 'flygplanet-mer-rott', '[curious] Ännu mer rött …'), (0, 'flygplanet-fonster', '[excited] Runda fönster!'),
                  (1, 'flygplanet-propeller', '[excited] Och en propeller!')],
         svar=('ett-flygplan', '[excited] Ett flygplan!'), levande='flyga', ljud='flygplan'),
    dict(namn='brandbilen', bild=R + 'brandbil-rod/cut/brandbil-hel.png', bg=(200, 222, 246), hojd=1.0, yfast=1.0,
         snitt=dict(y=0.32, topp=0.58, botten=(0.40, 0.60), agare=dict(b2=4)),
         ordning=[(3, 'brandbilen-rott', '[curious] Mycket rött.'), (2, 'brandbilen-slang', '[curious] Här är en slang.'),
                  (0, 'brandbilen-stege', '[excited] En stege!'), (4, 'brandbilen-hjul', '[curious] Ett hjul.'),
                  (1, 'brandbilen-blaljus', '[excited] Blåljus!')],
         svar=('en-brandbil', '[excited] En brandbil!'), levande='kora', ljud='siren'),
    dict(namn='baten', bild=B + 'bat.png', bg=(246, 228, 170), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.40, topp=0.58, botten=(0.33, 0.62), agare=dict(h1=0)),
         ordning=[(3, 'baten-rott', '[curious] Hmm … rött, här också.'), (1, 'baten-flagga', '[excited] Titta, en flagga!'),
                  (2, 'baten-vagor', '[curious] Vågor …'), (4, 'baten-streck', '[curious] Ett vitt streck.'),
                  (0, 'baten-skorsten', '[excited] En skorsten!')],
         svar=('en-bat', '[excited] En båt!'), levande='gunga', ljud='vagor'),
    # ---------- Jul ----------
    dict(namn='pepparkakan', bild=B + 'pepparkaka.png', bg=(200, 226, 238), hojd=0.94, yfast=0.5,   # Sanna 2026-11-18: hela saken syns i brickan
         snitt=dict(y=0.45, topp=0.38, botten=(0.36, 0.64)),
         ordning=[(2, 'pepparkakan-brunt', '[curious] Brunt …'), (0, 'pepparkakan-streck', '[curious] Vita, vita streck.'),
                  (3, 'pepparkakan-knappar', '[excited] Knappar!'), (4, 'pepparkakan-ben', '[curious] Och ett ben.'),
                  (1, 'pepparkakan-ansikte', '[excited] Ett glatt ansikte!')],
         svar=('en-pepparkaksgubbe', '[excited] En pepparkaksgubbe!'), levande='skutta', ljud='fniss'),
    dict(namn='julgranen', extra='lysa', bild=B + 'julgran.png', bg=(246, 228, 170), hojd=0.94, yfast=0.5,
         snitt=dict(y=0.40, topp=0.62, botten=(0.40, 0.60)),
         ordning=[(1, 'julgranen-gront', '[curious] Oj, grönt.'), (3, 'julgranen-stam', '[curious] Och en stam.'),
                  (2, 'julgranen-kula', '[excited] En röd kula!'), (4, 'julgranen-hjarta', '[curious] Ett hjärta.'),
                  (0, 'julgranen-stjarna', '[excited] En stjärna!')],
         svar=('en-julgran', '[excited] En julgran!'), levande='gunga', ljud='tindra'),
    dict(namn='tomten', extra='vinka', bild=R + 'tomte/cut/tomte.png', bg=(200, 226, 238), hojd=1.35, yfast=0.0,
         snitt=dict(y=0.40, topp=0.50, botten=(0.36, 0.64)),
         ordning=[(2, 'tomten-rott', '[curious] Något rött.'), (4, 'tomten-vante', '[excited] En vante!'),
                  (1, 'tomten-tofs', '[curious] En vit tofs.'), (0, 'tomten-luva', '[curious] Och en luva …'),
                  (3, 'tomten-skagg', '[excited] Ett vitt skägg!')],
         svar=('en-tomte', '[excited] En tomte!'), levande='skutta', ljud='hoho-tomte'),
    dict(namn='tomteluvan', bild=R + 'tomteluva/cut/tomteluva.png', bg=(204, 230, 200), hojd=1.0, yfast=1.0,
         snitt=dict(y=0.45, topp=0.62, botten=(0.35, 0.62)),
         ordning=[(4, 'tomteluvan-vitt', '[curious] Vitt …'), (2, 'tomteluvan-rott', '[curious] Och rött.'),
                  (3, 'tomteluvan-rott-vitt', '[curious] Rött och vitt …'), (0, 'tomteluvan-spets', '[curious] En liten spets.'),
                  (1, 'tomteluvan-tofs', '[excited] En tofs!')],
         svar=('en-tomteluva', '[excited] En tomteluva!'), levande='gunga', ljud='bjallror'),
    dict(namn='snoflingan', bild=R + 'snoflinga/cut/snoflinga.png', bg=(222, 208, 238), hojd=0.94, yfast=0.5,
         snitt=dict(y=0.42, topp=0.50, botten=(0.36, 0.64)),
         ordning=[(0, 'snoflingan-vitt', '[amused] Vitt igen!'), (4, 'snoflingan-blatt', '[curious] Något blått.'),
                  (2, 'snoflingan-gren', '[curious] Titta, en gren.'), (1, 'snoflingan-grenar', '[curious] Fler grenar!'),
                  (3, 'snoflingan-manga', '[excited] Så många grenar!')],
         svar=('en-snoflinga', '[excited] En snöflinga!'), levande='singla', ljud='tindra'),
    dict(namn='snogubben', extra='vinka', bild=R + 'snogubbe/cut/snogubbe.png', bg=(246, 214, 190), hojd=1.6, yfast=0.0,
         snitt=dict(y=0.42, topp=0.50, botten=(0.36, 0.64), agare=dict(h1=0, topp=1)),
         ordning=[(2, 'snogubben-vitt', '[amused] Ännu mer vitt!'), (4, 'snogubben-runt', '[curious] Runt och vitt.'),
                  (3, 'snogubben-halsduk', '[curious] En röd halsduk.'), (0, 'kaninen-oga', '[curious] Ett litet öga.'),
                  (1, 'snogubben-morot', '[excited] En morot!')],
         svar=('en-snogubbe', '[excited] En snögubbe!'), levande='gunga', ljud='jippi'),
    dict(namn='julklappen', bild=B + 'julklapp.png', bg=(204, 230, 200), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.48, topp=0.62, botten=(0.38, 0.64)),
         ordning=[(2, 'julklappen-rott', '[curious] Här är något rött.'), (4, 'julklappen-stjarnor', '[excited] Vita stjärnor!'),
                  (3, 'julklappen-snore', '[curious] Ett snöre.'), (1, 'julklappen-kvist', '[curious] Och en grankvist.'),
                  (0, 'julklappen-rosett', '[excited] En rosett!')],
         svar=('en-julklapp', '[excited] En julklapp!'), levande='studsa'),
    dict(namn='groten', extra='anga', bild=R + 'risgrynsgrot/cut/risgrynsgrot.png', bg=(246, 214, 190), hojd=1.0, yfast=1.0,
         snitt=dict(y=0.45, topp=0.62, botten=(0.33, 0.67), agare=dict(h1=0)),
         ordning=[(3, 'groten-blatt', '[curious] Något blått.'), (2, 'groten-runt', '[curious] Något runt.'),
                  (4, 'groten-prickar', '[curious] Små vita prickar.'), (1, 'groten-sked', '[excited] En sked!'),
                  (0, 'groten-smor', '[excited] Smör och kanel!')],
         svar=('risgrynsgrot', '[excited] Risgrynsgröt!'), levande='gunga', ljud='mums'),
    dict(namn='julskinkan', extra='anga', bild=R + 'julskinka/cut/julskinka.png', bg=(200, 226, 238), hojd=1.0, yfast=0.5, bredd=0.92,   # Sanna 2026-11-18: hela skinkan i brickan
         snitt=dict(y=0.52, topp=0.55, botten=(0.33, 0.70)),
         ordning=[(0, 'julskinkan-gult', '[curious] Något gult.'), (2, 'julskinkan-rosa', '[curious] Och rosa.'),
                  (1, 'julskinkan-rutor', '[curious] Rutor!'), (3, 'julskinkan-gult-rosa', '[curious] Gult och rosa …'),
                  (4, 'julskinkan-ben', '[excited] Ett litet ben!')],
         svar=('en-julskinka', '[excited] En julskinka!'), levande='gunga', ljud='mums'),
    dict(namn='kalken', riktning=-1, bild=B + 'kalke.png', bg=(222, 208, 238), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.45, topp=0.50, botten=(0.30, 0.60)),
         ordning=[(1, 'kalken-brunt', '[curious] Något brunt.'), (2, 'kalken-snore', '[curious] Ett snöre.'),
                  (0, 'kalken-bradar', '[curious] Brädor av trä.'), (4, 'kalken-medar', '[excited] Två medar!'),
                  (3, 'kalken-boj', '[excited] En böj!')],
         svar=('en-kalke', '[excited] En kälke!'), levande='kora', ljud='glid'),
    # ---------- Mix 6 (Sanna 2026-11-28) ----------
    # Snitten handlagda 2026-11-28 mot rutnät (remsor/rutnat-*.png). Bilderna: Sannas Flow-bilder 28/11.
    dict(namn='badankan', bild=B + 'badanka.png', bg=(246, 214, 222), hojd=0.94, yfast=0.5,
         snitt=dict(y=0.38, topp=0.68, botten=(0.33, 0.62), agare=dict(h2=1)),   # h2: hakan hör till näbb-biten, inte till "runt"
         # 2: stjärten (gult)  4: rumpan (runt)  3: vingen  0: ögat  1: näbben (avgör)
         ordning=[(2, 'badankan-gult', '[curious] Något gult.'), (4, 'badankan-runt', '[curious] Något runt.'),
                  (3, 'badankan-vinge', '[curious] En liten vinge.'), (0, 'badankan-oga', '[curious] Ett litet öga.'),
                  (1, 'badankan-nabb', '[happy] En orange näbb!')],
         svar=('en-badanka', '[happy] En badanka!'), levande='gunga', ljud='badanka-pip'),
    dict(namn='paraplyet', bild=B + 'paraply.png', bg=(246, 228, 170), hojd=0.94, yfast=0.5,
         snitt=dict(y=0.45, topp=0.42, botten=(0.33, 0.62), agare=dict(h1=1, h2=1)),   # h1: skaftets topp hör till pinne-biten
         # 4: högra hörnet (rött)  0: vänstra prickarna  2: vänstra spetsen  1: lilla pinnen upptill  3: skaft+handtag (avgör)
         ordning=[(4, 'paraplyet-rott', '[curious] Något rött.'), (0, 'paraplyet-prickar', '[curious] Vita prickar!'),
                  (2, 'paraplyet-spets', '[curious] En liten spets.'), (1, 'paraplyet-pinne', '[curious] En pinne.'),
                  (3, 'paraplyet-handtag', '[happy] Ett böjt handtag!')],
         svar=('ett-paraply', '[happy] Ett paraply!'), levande='gunga', ljud='regn-droppar'),
    dict(namn='tandborsten', bild=B + 'tandborste.png', bg=(246, 228, 170), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.55, topp=0.64, botten=(0.30, 0.60), agare=dict(topp=1, h2=1)),   # topp/h2: tandkrämen och stråna hålls ur grannbitarna
         # 2: handtagets ände (blått)  0: hela längden (långt)  3: greppet (gult)  4: stråna  1: tandkrämen (avgör)
         ordning=[(2, 'tandborsten-blatt', '[curious] Något blått.'), (0, 'tandborsten-langt', '[curious] Något långt.'),
                  (3, 'tandborsten-gult', '[curious] Lite gult.'), (4, 'tandborsten-stran', '[curious] Vita strån!'),
                  (1, 'tandborsten-tandkram', '[happy] Tandkräm!')],
         svar=('en-tandborste', '[happy] En tandborste!'), levande='gunga', ljud='borsta'),
    dict(namn='vattenkannan', bild=B + 'vattenkanna.png', bg=(246, 214, 222), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.28, topp=0.50, botten=(0.30, 0.52), agare=dict(h0=2)),   # h0: handtagets ögla hör till handtags-biten; dropparna helt i bit 4
         # 0: kannans topp (grönt)  3: magen (runt)  2: handtaget  1: pipens topp  4: dropparna (avgör)
         ordning=[(0, 'vattenkannan-gront', '[curious] Något grönt.'), (3, 'vattenkannan-runt', '[curious] Något runt.'),
                  (2, 'vattenkannan-handtag', '[curious] Ett handtag.'), (1, 'vattenkannan-pip', '[curious] En lång pip.'),
                  (4, 'vattenkannan-droppar', '[happy] Vattendroppar!')],
         svar=('en-vattenkanna', '[happy] En vattenkanna!'), levande='gunga', ljud='plask'),
    dict(namn='glassen', bild=B + 'glass.png', bg=(200, 222, 246), hojd=0.94, yfast=0.5,
         snitt=dict(y=0.42, topp=0.52, botten=(0.48, 0.64)),   # strutens spets ligger helt i bit 3
         # 0: vänstra kulan (rosa)  4: högra droppen (runt)  1: strösslet  2: våffelkanten (rutor)  3: struten med spets (avgör)
         ordning=[(0, 'glassen-rosa', '[curious] Något rosa.'), (4, 'glassen-runt', '[curious] Något runt.'),
                  (1, 'glassen-prickar', '[curious] Små färgprickar!'), (2, 'glassen-rutor', '[curious] Rutor.'),
                  (3, 'glassen-strut', '[happy] En strut!')],
         svar=('en-glass', '[happy] En glass!'), levande='studsa', ljud='mums'),
    dict(namn='vanten', bild=B + 'vante.png', bg=(204, 230, 200), hojd=0.94, yfast=0.5,
         snitt=dict(y=0.68, topp=0.35, botten=(0.35, 0.65)),   # tummen hel i bit 0, mudden mitt i bit 3
         # 4: höger nederkant (rött)  2: vänster nederkant (mjukt)  1: prickraden  3: vita mudden  0: tummen (avgör)
         ordning=[(4, 'vanten-rott', '[curious] Något rött.'), (2, 'vanten-mjukt', '[curious] Något mjukt.'),
                  (1, 'vanten-prickar', '[curious] Vita prickar.'), (3, 'vanten-kant', '[curious] En vit kant.'),
                  (0, 'vanten-tumme', '[happy] En tumme!')],
         svar=('en-vante', '[happy] En vante!'), levande='studsa', ljud='klapp'),
    # ---------- ABC-mixen A–J (2026-12-08): nya saker som inte finns i A–J-filmerna, i Gissa teckningen eller i andra pussel ----------
    # bokstav: (bokstav, bokstavsrösten, Malins rad). Efter svaret landar märket (verktyg/klistermarke.js) och säger bokstaven,
    # sedan säger Malin vad saken börjar på (som Gissa teckningen i samma mix: "Ankunge börjar på A!").
    dict(namn='ambulansen', bild=R + 'ambulans/cut/ambulans.png', bg=(204, 230, 200), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.45, topp=0.48, botten=(0.40, 0.62), agare=dict(topp=1)),   # topp: knoppen går in i bakre fönstret, inte i blåljuset
         # 3: gult och rutor  2: bakhjulet  0: bakre fönstret  4: framhjulet  1: blåljuset och främre fönstret (avgör)
         ordning=[(3, 'ambulansen-gult', '[curious] Något gult.'), (2, None, None),
                  (0, 'ambulansen-fonster', '[curious] Ett fönster.'), (4, None, None),
                  (1, 'ambulansen-blaljus', '[happy] Ett blått ljus!')],
         svar=('en-ambulans', '[happy] En ambulans!'), levande='kora', ljud='siren',
         bokstav=('A', 'assets/ljud/roster/alfabet/abc-a-recept-3/a-ja.m4a', 'ambulans-a', '[warm] Ambulans börjar på A!')),
    dict(namn='bananen', bild=R + 'banan/cut/banan-v2.png', bg=(222, 208, 238), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.55, topp=0.78, botten=(0.35, 0.60), agare=dict(h0=2)),   # h0: den bruna spetsen stannar i bit 2
         # 3: mitten (gult)  2: vänstra spetsen  4: högra böjen  0: mitten uppe  1: stjälken (avgör)
         ordning=[(3, 'bananen-gult', '[curious] Något gult.'), (2, None, None),
                  (4, 'bananen-langt', '[curious] Långt och gult …'), (0, None, None),
                  (1, 'bananen-stjalk', '[happy] En stjälk!')],
         svar=('en-banan', '[happy] En banan!'), levande='gunga', ljud='mums',
         bokstav=('B', 'assets/ljud/roster/alfabet/abc-b-recept-3/x-ja.m4a', 'banan-b', '[warm] Banan börjar på B!')),
    dict(namn='delfinen', bild=R + 'delfin/cut/delfin-ogon-stor.png', bg=(246, 228, 170), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.55, topp=0.62, botten=(0.24, 0.45)),
         # 4: hörnet nere till höger (tyst)  3: stjärtens mitt (blått)  2: stjärtfenan  0: ryggfenan (tyst)  1: huvudet med nosen (avgör)
         ordning=[(4, None, None), (3, 'delfinen-blatt', '[curious] Något blått.'),
                  (2, 'delfinen-stjart', '[curious] En stjärt.'), (0, None, None),
                  (1, 'delfinen-nos', '[happy] En lång nos!')],
         svar=('en-delfin', '[happy] En delfin!'), levande='gunga', ljud='plask',
         bokstav=('D', 'assets/ljud/roster/alfabet/abc-d-recept-3/x-ja.m4a', 'delfin-d', '[warm] Delfin börjar på D!')),
    # ---------- ABC Mix 2, E–H (2026-12-09): enhörningen, fåret, hönan; G hoppas över som C i Mix 1 ----------
    dict(namn='enhorningen', bild=R + 'enhorning/cut/enhorning-ansikte.png', bg=(200, 226, 238), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.45, topp=0.66, botten=(0.30, 0.62)),
         # 2: manen (rosa)  4: kroppens kant (tyst)  3: hovarna  0: ryggen och manen (tyst)  1: huvudet med hornet (avgör)
         ordning=[(2, 'enhorningen-rosa', '[curious] Något rosa.'), (4, None, None),
                  (3, 'enhorningen-hovar', '[curious] Små hovar.'), (0, None, None),
                  (1, 'enhorningen-horn', '[happy] Ett gult horn!')],
         svar=('en-enhorning', '[happy] En enhörning!'), levande='skutta', ljud='tindra',
         bokstav=('E', 'assets/ljud/roster/alfabet/abc-e-recept-3-v2/x-ja.m4a', 'enhorning-e', '[warm] Enhörning börjar på E!')),
    dict(namn='faret', bild=R + 'far-vitt/cut/far-vitt-ogon.png', bg=(204, 230, 200), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.50, topp=0.62, botten=(0.38, 0.55), agare=dict(h2=1)),   # h2: knoppen över bakbenen hör till huvudet, annars syns huvudet för tidigt
         # 3: ull (mjukt och vitt)  4: bakbenen (tyst)  2: frambenen  0: ullen uppe (tyst)  1: det svarta huvudet (avgör)
         ordning=[(3, 'faret-mjukt', '[curious] Något mjukt och vitt.'), (4, None, None),
                  (2, 'faret-ben', '[curious] Svarta ben.'), (0, None, None),
                  (1, 'faret-huvud', '[happy] Ett svart huvud!')],
         svar=('ett-far', '[happy] Ett får!'), levande='skutta', ljud='ba-gullig',
         bokstav=('F', 'assets/ljud/roster/alfabet/abc-f-recept-3/x-ja.m4a', 'far-f', '[warm] Får, det börjar på F!')),
    dict(namn='honan', bild=R + 'hona-brun/cut/hona-brun-pussel.png', bg=(246, 228, 170), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.42, topp=0.62, botten=(0.35, 0.65)),
         # 3: magen (brunt)  4: bröstet (tyst)  0: stjärtfjädrarna  2: baken (tyst)  1: huvudet med kammen och näbben (avgör)
         ordning=[(3, 'honan-brunt', '[curious] Något brunt.'), (4, None, None),
                  (0, 'honan-fjadrar', '[curious] Vita fjädrar.'), (2, None, None),
                  (1, 'honan-kam', '[happy] En röd kam!')],
         svar=('en-hona', '[happy] En höna!'), levande='gunga', ljud='kluck',
         bokstav=('H', 'assets/ljud/roster/alfabet/abc-h-recept-3/x-ja.m4a', 'hona-h', '[warm] Höna börjar på H!')),
    # ---------- ABC Mix 3, I–L (2026-12-25): jordgloben, krokodilen, lejonet; I hoppas över som C och G. Bilderna: bilder_abc_i_l.py ----------
    dict(namn='jordgloben', bild=R + 'jordglob-abc/cut/jordglob-abc.png', bg=(246, 228, 170), hojd=0.98, yfast=0.5,
         snitt=dict(y=0.50, topp=0.50, botten=(0.36, 0.62)),
         # 0: havet (blått)  2: kanten (tyst)  1: landet (grönt)  4: bågen (tyst)  3: foten (tyst, avgör)
         ordning=[(0, 'jordgloben-blatt', '[curious] Något blått.'), (2, None, None),
                  (1, 'jordgloben-gront', '[curious] Något grönt.'), (4, None, None), (3, None, None)],
         svar=('en-jordglob', '[happy] En jordglob!'), levande='gunga', ljud='tindra',
         bokstav=('J', 'assets/ljud/roster/alfabet/abc-j-recept-3/x-ja.m4a', 'jordglob-j', '[warm] Jordglob börjar på J!')),
    dict(namn='krokodilen', bild=B + 'krokodil.png', bg=(200, 226, 238), hojd=1.0, yfast=0.55, bredd=1.14, xfast=0.0,   # större, svansspetsen beskuren (som strutsens fötter)
         snitt=dict(y=0.58, topp=0.46, botten=(0.38, 0.66)),
         # 1: ryggen (grönt)  4: svansen (tyst)  3: benen  2: (tyst)  0: huvudet med nosen (avgör)
         ordning=[(1, 'krokodilen-gront', '[curious] Något grönt.'), (4, None, None),
                  (3, 'krokodilen-ben', '[curious] Korta ben.'), (2, None, None),
                  (0, 'krokodilen-nos', '[happy] En lång nos!')],
         svar=('en-krokodil', '[happy] En krokodil!'), levande='gunga', ljud='krokodil-brum',
         bokstav=('K', 'assets/ljud/roster/alfabet/abc-k-recept-3/x-ja.m4a', 'krokodil-k', '[warm] Krokodil börjar på K!')),
    dict(namn='lejonet', bild=B + 'lejon.png', bg=(204, 230, 200), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.66, topp=0.52, botten=(0.34, 0.68), agare=dict(h2=1)),   # h2: hela svansen i bit 1
         # 3: benen (gult)  2: tassarna (tyst)  1: ryggen och svansen  4: baktassen (tyst)  0: huvudet med manen (avgör)
         ordning=[(3, 'lejonet-gult', '[curious] Något gult.'), (2, None, None),
                  (1, 'lejonet-svans', '[curious] En svans.'), (4, None, None),
                  (0, 'lejonet-man', '[happy] Så mycket hår!')],
         svar=('ett-lejon', '[happy] Ett lejon!'), levande='skutta', ljud='lejon-muller',
         bokstav=('L', 'assets/ljud/roster/alfabet/abc-l-recept-3/x-ja.m4a', 'lejon-l', '[warm] Lejon börjar på L!')),
    # ---------- Mix 9, bondgården (2026-12-13): bilder som redan finns, hopsatta med bilder_mix9.py. Fåordigt som ABC-pusslen ----------
    dict(namn='kycklingen', bild=B + 'kyckling.png', bg=(200, 226, 238), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.50, topp=0.53, botten=(0.38, 0.62)),
         # 2: magen (gult)  4: baken (tyst)  3: fötterna  1: ryggen (tyst)  0: huvudet med näbben (avgör)
         ordning=[(2, 'kycklingen-gult', '[curious] Något gult.'), (4, None, None),
                  (3, 'kycklingen-fotter', '[curious] Små fötter.'), (1, None, None),
                  (0, 'kycklingen-nabb', '[happy] En liten näbb!')],
         svar=('en-kyckling', '[happy] En kyckling!'), levande='skutta', ljud='fagelunge-pip'),
    # hönan från 075 (Sanna 2026-12-13: "use höna from kritans bok"), huvudet till vänster; ABC-pusslet har kvar den sidovända
    dict(namn='honan-bok', bild=B + 'hona-bok.png', bg=(246, 228, 170), hojd=1.0, yfast=0.5,
         snitt=dict(y=0.56, topp=0.52, botten=(0.36, 0.66)),
         # 3: magen och benen (brunt)  4: baken (tyst)  1: stjärtfjädrarna  2: bröstet (tyst)  0: huvudet med kammen och näbben (avgör)
         ordning=[(3, 'honan-brunt', '[curious] Något brunt.'), (4, None, None),
                  (1, 'honan-bruna-fjadrar', '[curious] Bruna fjädrar.'), (2, None, None),
                  (0, 'honan-kam', '[happy] En röd kam!')],
         svar=('en-hona', '[happy] En höna!'), levande='gunga', ljud='kluck'),
    # svåra: sju till nio bitar i rutnät, de flesta tysta, frågan efter den femte (Sanna 2026-12-13: "more hard puzzles", "farming is the theme", "not flower")
    dict(namn='fagelskramman', bild=B + 'fagelskramma.png', bg=(200, 226, 238), hojd=0.98, yfast=0.5,
         snitt=dict(x=(0.37, 0.63), y=(0.385, 0.70), agare={(1, 4): 1}, ihop={6: 7, 8: 7}),
         ordning=[(7, 'fagelskramman-pinne', '[curious] En pinne.'), (5, None, None), (3, 'fagelskramman-halm', '[curious] Lite halm.'),
                  (0, None, None), (4, 'fagelskramman-lapp', '[curious] En gul lapp.'),
                  (2, None, None), (1, 'fagelskramman-hatt', '[happy] En stor hatt!')],
         svar=('en-fagelskramma', '[happy] En fågelskrämma!'), levande='gunga', ljud='prassel-ho'),
    dict(namn='ladugarden', bild=R + 'ladugard/cut/ladugard.png', bg=(204, 230, 200), hojd=0.98, yfast=0.5,
         snitt=dict(x=(0.36, 0.64), y=(0.40, 0.70), agare={(1, 4): 1}),
         ordning=[(3, 'ladugarden-rott', '[curious] Något rött.'), (8, None, None), (0, 'ladugarden-tak', '[curious] Ett tak.'),
                  (5, None, None), (2, None, None), (6, None, None), (1, 'ladugarden-fonster', '[curious] Ett runt fönster.'),
                  (7, None, None), (4, 'ladugarden-dorrar', '[happy] Två stora dörrar!')],
         svar=('en-rod-lada', '[happy] En röd lada!'), levande='gunga', ljud='mu'),
    dict(namn='traktorn-svar', bild=B + 'traktor.png', bg=(246, 228, 170), hojd=0.98, yfast=0.5,
         snitt=dict(x=(0.37, 0.64), y=(0.36, 0.66), agare={(1, 4): 1}),
         ordning=[(5, 'traktorn-rott', '[curious] Oj, något rött.'), (0, None, None), (2, 'traktorn-ror', '[curious] Och ett rör.'),
                  (7, None, None), (4, None, None), (1, 'traktorn-ratt', '[excited] Titta, en ratt!'),
                  (8, None, None), (3, None, None), (6, 'traktorn-stort-hjul', '[excited] Och ett stort hjul!')],
         svar=('en-traktor', '[excited] En traktor!'), levande='kora', ljud='tuff-tuff'),
    # ---------- Svårare, prov (2026-12-25, Sanna: "harder puzzles, more small pieces, more intricate but not too slow") ----------
    # Ladan igen med 12 och 16 mindre bitar: tätare beskuren, fina snitt (fin = frö) och det raskare tempot (snabb).
    # Det runda fönstret ligger i två bitar och dörrarna i fyra; fönsterrepliken sägs på den andra halvan, dörrarna på den allra sista biten.
    # 16 bitar är högsta nivån (Sanna 2026-12-25: "Keep 16"). Inte bestämt än: gissningspausen 3,5 s (4 s i de andra) och var de svårare pusslen ska ligga.
    dict(namn='ladugarden-12', bild=R + 'ladugard/cut/ladugard.png', bg=(204, 230, 200), hojd=1.12, yfast=0.55, bredd=2, snabb=True,
         snitt=dict(x=(0.26, 0.50, 0.74), y=(0.43, 0.72), fin=12),
         # 0–3: taket (1 och 2 med var sin fönsterhalva)  4, 7: väggarna  5, 6: dörrarnas överdel  8, 11: väggarna nertill  9, 10: dörrarnas nederdel
         ordning=[(8, 'ladugarden-rott', '[curious] Något rött.'), (3, None, None), (0, 'ladugarden-tak', '[curious] Ett tak.'), (11, None, None),
                  (1, None, None), (2, 'ladugarden-fonster', '[curious] Ett runt fönster.'),
                  (4, None, None), (7, None, None), (10, None, None), (6, None, None), (9, None, None),
                  (5, 'ladugarden-dorrar', '[happy] Två stora dörrar!')],
         svar=('en-rod-lada', '[happy] En röd lada!'), levande='gunga', ljud='mu'),
    dict(namn='ladugarden-16', bild=R + 'ladugard/cut/ladugard.png', bg=(204, 230, 200), hojd=1.12, yfast=0.0, bredd=2, snabb=True,
         snitt=dict(x=(0.26, 0.50, 0.74), y=(0.23, 0.49, 0.75), fin=16),
         # 0–3: takets topp  4, 7: takfoten  5, 6: fönsterhalvorna  8, 11: väggarna  9, 10: dörrarnas överdel  12, 15: väggarna nertill  13, 14: dörrarnas nederdel
         ordning=[(12, 'ladugarden-rott', '[curious] Något rött.'), (7, None, None), (1, 'ladugarden-tak', '[curious] Ett tak.'), (15, None, None),
                  (8, None, None), (0, None, None), (5, None, None), (11, None, None), (6, 'ladugarden-fonster', '[curious] Ett runt fönster.'),
                  (3, None, None), (4, None, None), (2, None, None), (14, None, None), (13, None, None), (10, None, None),
                  (9, 'ladugarden-dorrar', '[happy] Två stora dörrar!')],
         svar=('en-rod-lada', '[happy] En röd lada!'), levande='gunga', ljud='mu'),
    # ---------- Resa-mixen, savannen (2026-12-23): dockorna i vila (verktyg/djur_rund_riggtest.py, rita(0)). Båda tittar åt vänster ----------
    dict(namn='noshorningen', bild=B + 'noshorning.png', bg=(246, 228, 170), hojd=1.0, yfast=0.5, bredd=0.97,
         snitt=dict(y=0.57, topp=0.45, botten=(0.36, 0.62)),
         # 3: frambenet (grått)  4: bakbenet  1: ryggen och svansen  2: munnen (tyst)  0: hornen, ögat och öronen (avgör)
         ordning=[(3, 'noshorningen-gratt', '[curious] Något grått.'), (4, 'noshorningen-ben', '[curious] Stora ben.'),
                  (1, 'kon-svans', '[curious] En svans.'), (2, None, None),
                  (0, 'noshorningen-horn', '[happy] Ett stort horn!')],
         svar=('en-noshorning', '[happy] En noshörning!'), levande='skutta', ljud='fnys', riktning=-1),
    dict(namn='strutsen', bild=B + 'struts.png', bg=(200, 226, 238), hojd=1.12, yfast=0.0,   # fötterna beskurna, annars blir två bitar nästan tomma
         snitt=dict(y=0.52, topp=0.43, botten=(0.43, 0.62), agare=dict(h0=2, h2=1)),
         # 2: kroppen till vänster (brunt)  4: vingens vita fjädrar  3: benen  1: ryggen (tyst)  0: huvudet och halsen (avgör)
         ordning=[(2, 'kaninen-brunt', '[curious] Något brunt.'), (4, 'honan-fjadrar', '[curious] Vita fjädrar.'),
                  (3, 'strutsen-ben', '[curious] Långa ben.'), (1, None, None),
                  (0, 'strutsen-hals', '[happy] En lång hals!')],
         svar=('en-struts', '[happy] En struts!'), levande='skutta', ljud='vingflax', riktning=-1),
]

# Fordon-mixen (2026-12-25): ett pussel i taget, så "Rött igen!" och "rött, här också" (skrivna för den långa filmen) byts mot repliker som står för sig själva
def _byt_forsta(namn, rid, text):
    p = next(p for p in NYA if p['namn'] == namn)
    return dict(p, namn=namn + '-mix', ordning=[(p['ordning'][0][0], rid, text), *p['ordning'][1:]])


NYA += [_byt_forsta('flygplanet', 'julklappen-rott', '[curious] Här är något rött.'), _byt_forsta('baten', 'vanten-rott', '[curious] Något rött.')]

# Städmixen (2026-12-29): fem helt nya saker, ett pussel per film. Snitten är rutnät där tomma eller lika rutor slås ihop till fem bitar
ST = 'assets/rekvisita/stader-mix/cut/'
NYA += [
    dict(namn='kikaren', bild=ST + 'kikare.png', bg=(250, 226, 160), hojd=1.0, yfast=0.5,
         snitt=dict(x=(0.5,), y=(0.31, 0.63), ihop={1: 0}, utan=[(0, 1)], agare={(0, 2): 0, (2, 3): 2, (2, 4): 4, (3, 5): 5}),
         # 0: remmen  2, 3: rören  4, 5: glasen
         ordning=[(3, 'kikaren-blatt', '[curious] Något blått.'), (0, 'kikaren-band', '[curious] Ett rött band.'),
                  (2, 'kikaren-langt', '[curious] Något långt.'), (4, 'kikaren-glas', '[curious] Ett runt glas.'),
                  (5, 'kikaren-glas-till', '[happy] Ett runt glas till!')],
         svar=('en-kikare', '[happy] En kikare!'), levande='gunga', ljud='tindra'),
    dict(namn='sparkcykeln', bild=ST + 'sparkcykel.png', bg=(200, 226, 238), hojd=0.98, yfast=0.5,
         snitt=dict(x=(0.345, 0.60), y=(0.29, 0.58), ihop={0: 6, 3: 6, 1: 7, 4: 7},
                    utan=[(0, 3), (3, 6), (1, 4), (4, 7), (3, 4), (1, 2), (5, 8)], agare={(4, 5): 5, (7, 8): 7, (6, 7): 6, (2, 5): 5}),
         # 5: röda stången  7: brädan  6: bakhjulet  8: framhjulet  2: styret
         ordning=[(5, 'sparkcykeln-rott', '[curious] Något rött.'), (7, 'sparkcykeln-brada', '[curious] En bräda.'),
                  (6, 'sparkcykeln-hjul', '[curious] Ett hjul.'), (8, 'sparkcykeln-hjul-till', '[curious] Ett hjul till.'),
                  (2, 'sparkcykeln-styre', '[happy] Ett styre!')],
         svar=('en-sparkcykel', '[happy] En sparkcykel!'), levande='kora', ljud='cykelklocka'),
    dict(namn='kameran', bild=ST + 'kamera.png', bg=(196, 230, 214), hojd=1.0, yfast=0.5,
         snitt=dict(x=(0.29, 0.71), y=(0.30, 0.80), ihop={1: 0, 5: 2, 7: 6, 8: 6}, utan=[(0, 1), (2, 5), (6, 7), (7, 8)]),
         # 6: det röda nertill  3: vita randen  0: gula knappen  2: fönstret  4: objektivet
         ordning=[(6, 'kameran-rott', '[curious] Något rött.'), (3, 'kameran-rand', '[curious] En vit rand.'),
                  (0, 'kameran-knapp', '[curious] En gul knapp.'), (2, 'kameran-fonster', '[curious] Ett litet fönster.'),
                  (4, 'kameran-glas', '[happy] Ett stort, runt glas!')],
         svar=('en-kamera', '[happy] En kamera!'), levande='gunga', ljud='lampa-klick'),
    dict(namn='solglasogonen', bild=ST + 'solglasogon.png', bg=(204, 230, 200), hojd=1.0, yfast=0.5, bredd=0.96,
         snitt=dict(x=(0.40, 0.60), y=(0.36, 0.57), ihop={3: 0, 1: 4, 7: 4, 8: 5},
                    utan=[(1, 4), (4, 7), (0, 3), (5, 8), (3, 4), (4, 5), (2, 5)], agare={(0, 1): 1, (1, 2): 1, (6, 7): 6, (7, 8): 8}),
         # 2: skalmen  4: bryggan  0: vänstra glasets överdel  6: dess nederdel  5: högra glaset
         ordning=[(2, 'solglasogonen-gult', '[curious] Något gult.'), (4, 'solglasogonen-rosa', '[curious] Något rosa.'),
                  (0, 'solglasogonen-morkt', '[curious] Något mörkt.'), (6, 'solglasogonen-runt', '[curious] Mörkt och runt …'),
                  (5, 'solglasogonen-glas-till', '[happy] Ett mörkt glas till!')],
         svar=('ett-par-solglasogon', '[happy] Ett par solglasögon!'), levande='skutta', ljud='tindra'),
    dict(namn='taxin', bild=ST + 'taxi.png', bg=(196, 218, 240), hojd=0.9, yfast=0.5, bredd=0.97,
         snitt=dict(y=0.50, topp=0.36, botten=(0.36, 0.64), agare=dict(topp=1, h0=0, b1=2, b2=4)),
         # 0: taket baktill  2: bakhjulet  4: framhjulet  3: rutorna  1: skylten
         ordning=[(0, 'taxin-gult', '[curious] Något gult.'), (2, 'taxin-hjul', '[curious] Ett hjul.'),
                  (4, 'taxin-hjul-till', '[curious] Ett hjul till.'), (3, 'taxin-rutor', '[curious] Svarta och vita rutor.'),
                  (1, 'taxin-skylt', '[happy] En skylt på taket!')],
         svar=('en-taxi', '[happy] En taxi!'), levande='kora', ljud='leksakstut'),
]

# Städer 2 (2026-12-30): fem nya saker, valda och godkända av Sanna 30/12. Samma rutnät som städmixen
ST2 = 'assets/rekvisita/stader-mix-2/cut/'
NYA += [
    dict(namn='barnvagnen', bild=ST2 + 'barnvagn.png', bg=(250, 226, 160), hojd=0.95, yfast=0.5,
         snitt=dict(x=(0.30, 0.60), y=(0.42, 0.66), ihop={2: 1, 3: 4, 5: 4, 6: 7}, utan=[(1, 2), (3, 4), (4, 5), (6, 7), (0, 1), (3, 6), (2, 5), (5, 8), (7, 8)],
                    agare={(0, 3): 0, (1, 4): 4, (4, 7): 7}),
         # 4: korgen  7: stora hjulet  8: lilla hjulet  0: handtaget  1: suffletten
         ordning=[(4, 'barnvagnen-blatt', '[curious] Något blått.'), (7, 'barnvagnen-stort-hjul', '[curious] Ett stort hjul.'),
                  (8, 'barnvagnen-litet-hjul', '[curious] Ett litet hjul.'), (0, 'barnvagnen-handtag', '[curious] Ett handtag.'),
                  (1, 'barnvagnen-tak', '[happy] Ett runt tak!')],
         svar=('en-barnvagn', '[happy] En barnvagn!'), levande='gunga', ljud='ding'),
    dict(namn='brevladan', bild=ST + 'brevlada.png', bg=(200, 226, 238), hojd=0.96, yfast=0.5,
         snitt=dict(x=(0.27, 0.73), y=(0.236, 0.325, 0.452, 0.711), ihop={0: 1, 2: 1, 3: 1, 5: 1, 6: 1, 8: 1, 9: 10, 11: 10, 12: 13, 14: 13},
                    utan=[(0, 1), (1, 2), (0, 3), (2, 5), (3, 6), (5, 8), (9, 10), (10, 11), (12, 13), (13, 14), (3, 4), (4, 5), (6, 7), (7, 8), (1, 4), (4, 7), (6, 9), (8, 11), (10, 13)],
                    agare={(7, 10): 7, (9, 12): 12, (11, 14): 14}),
         # 10: lådans gula nederdel  13: stolpen  1: locket  4: luckan  7: brevet
         ordning=[(10, 'brevladan-gult', '[curious] Något gult.'), (13, 'brevladan-stolpe', '[curious] En stolpe.'),
                  (1, 'brevladan-lock', '[curious] Ett lock.'), (4, 'brevladan-lucka', '[curious] En smal lucka.'),
                  (7, 'brevladan-brev', '[happy] Ett brev sticker ut!')],
         svar=('en-brevlada', '[happy] En brevlåda!'), levande='skutta', ljud='pop'),
    dict(namn='linbanan', bild=ST2 + 'linbana.png', bg=(196, 230, 214), hojd=1.0, yfast=0.5,
         snitt=dict(x=(0.40, 0.505, 0.62), y=(0.17, 0.43, 0.78), ihop={1: 0, 2: 0, 3: 0, 4: 0, 7: 0, 6: 5, 9: 8, 11: 10, 13: 12, 14: 12, 15: 12},
                    utan=[(0, 1), (1, 2), (2, 3), (0, 4), (3, 7), (5, 6), (8, 9), (10, 11), (12, 13), (13, 14), (14, 15), (1, 5), (2, 6), (5, 9), (6, 10), (9, 10), (4, 5), (6, 7), (9, 13), (10, 14)],
                    agare={(4, 8): 8, (7, 11): 11, (8, 12): 8, (11, 15): 11}),
         # 12: kabinens röda nederdel  8, 10: fönstren  5: kroken  0: linan (med de tomma hörnen bredvid kroken)
         ordning=[(12, 'linbanan-rott', '[curious] Något rött.'), (8, 'linbanan-fonster', '[curious] Ett fönster.'),
                  (10, 'linbanan-fonster-till', '[curious] Ett fönster till.'), (5, 'linbanan-krok', '[curious] En krok på taket.'),
                  (0, 'linbanan-lina', '[happy] En lång lina!')],
         svar=('en-linbana', '[happy] En linbana!'), levande='gunga', ljud='tindra'),
    dict(namn='rullskridskon', bild=ST2 + 'rullskridsko.png', bg=(250, 224, 196), hojd=1.0, yfast=0.5,
         snitt=dict(x=(0.37, 0.46), y=(0.52, 0.655), ihop={1: 2, 3: 4, 5: 4, 7: 6},
                    utan=[(1, 2), (3, 4), (4, 5), (6, 7), (1, 4), (3, 6), (4, 7), (5, 8), (7, 8)], agare={(0, 1): 1, (0, 3): 3, (2, 5): 5}),
         # 4: skons lila nederdel  2: snörena  0: skaftet  6: bakhjulet  8: framhjulet
         ordning=[(4, 'rullskridskon-lila', '[curious] Något lila.'), (2, 'rullskridskon-snoren', '[curious] Gula snören.'),
                  (0, 'rullskridskon-sko', '[curious] En hög sko.'), (6, 'rullskridskon-hjul', '[curious] Ett hjul.'),
                  (8, 'rullskridskon-hjul-till', '[happy] Ett hjul till!')],
         svar=('en-rullskridsko', '[happy] En rullskridsko!'), levande='kora', ljud='swoosh'),
    dict(namn='termosen', bild=ST2 + 'termos.png', bg=(196, 218, 240), hojd=0.96, yfast=0.5,
         snitt=dict(x=(0.62,), y=(0.305, 0.47, 0.71), ihop={1: 0, 5: 3, 7: 3}, utan=[(0, 1), (3, 5), (5, 7), (2, 3), (4, 5), (2, 4), (4, 6)],
                    agare={(0, 2): 0, (6, 7): 6}),
         # 6: det gröna nertill  2: det gröna upptill  3: handtaget  4: gula randen  0: koppen
         ordning=[(6, 'termosen-gront', '[curious] Något grönt.'), (2, 'termosen-gront-ocksa', '[curious] Grönt här också.'),
                  (3, 'termosen-handtag', '[curious] Ett handtag.'), (4, 'termosen-rand', '[curious] En gul rand.'),
                  (0, 'termosen-kopp', '[happy] En liten kopp på toppen!')],
         svar=('en-termos', '[happy] En termos!'), levande='skutta', ljud='klunk'),
]

# Städer och länder (2027-01-01): tre nya saker, Claudes val. Ryggsäcken godkänd av Sanna 1/1, kepsen och kompassen inte än. Samma rutnät som städmixen
SL = 'assets/rekvisita/stader-lander-mix/cut/'
NYA += [
    # ryggsäcken ersätter glassbilen (Sanna 2027-01-01: "change this Puzzle (ice-cream truck", "soemthing else")
    dict(namn='ryggsacken', bild=SL + 'ryggsack.png', bg=(200, 226, 238), hojd=0.94, yfast=0.5,
         snitt=dict(x=(0.40, 0.60), y=(0.36, 0.67), ihop={1: 0, 2: 0, 7: 6, 8: 6}, utan=[(0, 1), (1, 2), (6, 7), (7, 8), (0, 3), (2, 5), (3, 6), (5, 8)]),
         # 6: fickan nertill  3: det orange till vänster  5: det orange till höger  4: knappen  0: remmarna och handtaget
         ordning=[(6, 'ryggsacken-blatt', '[curious] Något blått.'), (3, 'ryggsacken-orange', '[curious] Något orange.'),
                  (5, 'ryggsacken-orange-ocksa', '[curious] Orange här också.'), (4, 'ryggsacken-knapp', '[curious] En gul knapp.'),
                  (0, 'ryggsacken-remmar', '[happy] Två gröna remmar!')],
         svar=('en-ryggsack', '[happy] En ryggsäck!'), levande='studsa'),
    dict(namn='kepsen', bild=SL + 'keps.png', bg=(250, 226, 160), hojd=0.9, yfast=0.5, bredd=0.96,
         snitt=dict(x=(0.28, 0.52), y=(0.277, 0.604), ihop={1: 0, 2: 0, 6: 3, 8: 7}, utan=[(0, 1), (1, 2), (3, 6), (7, 8), (5, 8)],
                    agare={(1, 4): 1, (2, 5): 5, (4, 5): 5, (4, 7): 7}),
         # 3: det röda baktill  4: det röda i mitten  0: knappen  5: stjärnan  7: skärmen
         ordning=[(3, 'kepsen-rott', '[curious] Något rött.'), (4, 'kepsen-rott-ocksa', '[curious] Rött här också.'),
                  (0, 'kepsen-knapp', '[curious] En gul knapp.'), (5, 'kepsen-stjarna', '[curious] En gul stjärna.'),
                  (7, 'kepsen-skarm', '[happy] En blå skärm!')],
         svar=('en-keps', '[happy] En keps!'), levande='skutta', ljud='pop'),
    dict(namn='kompassen', bild=SL + 'kompass.png', bg=(250, 224, 196), hojd=0.96, yfast=0.5,
         snitt=dict(x=(0.40, 0.60), y=(0.275, 0.80), ihop={1: 0, 2: 0, 7: 6, 8: 6}, utan=[(0, 1), (1, 2), (6, 7), (7, 8), (1, 4), (3, 4), (4, 5), (4, 7)]),
         # 6: det gröna nertill  3, 5: sidorna med var sin prick  0: ringen upptill  4: nålen
         ordning=[(6, 'kompassen-gront', '[curious] Något grönt.'), (3, 'kompassen-prick', '[curious] En blå prick.'),
                  (5, 'kompassen-prick-till', '[curious] En blå prick till.'), (0, 'kompassen-ring', '[curious] En liten ring.'),
                  (4, 'kompassen-pil', '[happy] En röd pil!')],
         svar=('en-kompass', '[happy] En kompass!'), levande='gunga', ljud='tindra'),
]

FILMER = {
    'pussel-vanliga': ['applet', 'bilen', 'kaninen', 'kon', 'grisen', 'katten', 'hunden', 'traktorn', 'flygplanet', 'brandbilen', 'baten'],
    'pussel-jul': ['pepparkakan', 'julgranen', 'tomten', 'tomteluvan', 'snoflingan', 'snogubben', 'julklappen', 'groten', 'julskinkan', 'kalken'],
    'pussel-mix-5': ['applet', 'kaninen', 'kon', 'katten'],   # Mix 5: fyra vanliga pussel (2026-11-18)
    'pussel-mix-5b': ['bilen', 'grisen', 'hunden'],   # Mix 5, andra pusselstunden
    'pussel-mix-6': ['badankan', 'paraplyet', 'tandborsten'],   # Mix 6, nya pussel (Sanna 2026-11-28)
    'pussel-mix-6b': ['vattenkannan', 'glassen', 'vanten'],   # Mix 6, andra pusselstunden
    'pussel-lucka-13': ['pepparkakan', 'tomten', 'kalken'],
    'pussel-abc-mix': ['ambulansen', 'bananen', 'delfinen'],
    'pussel-abc-e-h': ['enhorningen', 'faret', 'honan'],   # ABC Mix 2, E–H (2026-12-09)   # ABC-mixen A–J, efter J (2026-12-08); druvorna bort, man säger vindruvor (Sanna 8/12)
    'pussel-abc-i-l': ['jordgloben', 'krokodilen', 'lejonet'],   # ABC Mix 3, I–L (2026-12-25)
    'pussel-mix-9': ['faret', 'honan-bok', 'kycklingen'],   # Mix 9, bondgården (2026-12-13), utan bokstavsmärken
    'pussel-mix-9b': ['fagelskramman', 'ladugarden', 'traktorn-svar'],   # Mix 9, svåra bondgårdspussel, 7–9 bitar (2026-12-13)
    'pussel-bauernhof-1': ['faret', 'honan-bok'],   # tyska mixen Auf dem Bauernhof (2026-12-16): mix 9:s sex pussel, två per skarv
    'pussel-bauernhof-2': ['kycklingen', 'traktorn-svar'],
    'pussel-bauernhof-3': ['fagelskramman', 'ladugarden'],
    'pussel-zima-1': ['snoflingan'],   # polska vintermixen Zima w książeczce (2026-12-16), före 072
    'pussel-zima-2': ['vanten'],   # samma mix, före 066 (vanten)
    **{f'pussel-fordon-{i + 1}': [n] for i, n in enumerate(['brandbilen', 'ambulansen', 'bilen', 'flygplanet-mix', 'traktorn', 'baten-mix'])},   # fordon-mixen (2026-12-25), som resa-mixen
    **{f'pussel-resa-{i + 1}': [n] for i, n in enumerate(['hunden', 'katten', 'noshorningen', 'strutsen', 'kalken', 'vanten'])},   # resa-mixen (2026-12-23): ett pussel per film, varvas med Gissa ljudet
    **{f'pussel-stader-{i + 1}': [n] for i, n in enumerate(['kikaren', 'sparkcykeln', 'kameran', 'solglasogonen', 'taxin'])},   # städmixen (2026-12-29), som resa-mixen
    **{f'pussel-stader2-{i + 1}': [n] for i, n in enumerate(['barnvagnen', 'brevladan', 'linbanan', 'rullskridskon', 'termosen'])},   # Städer 2 (2026-12-30)
    **{f'pussel-lander-{i + 1}': [n] for i, n in enumerate(['ryggsacken', 'kepsen', 'kompassen'])},   # Städer och länder (2027-01-01)
    'pussel-svarare-prov': ['ladugarden-16'],   # prov på de svårare pusslen (2026-12-25)
    'pussel-svarare-prov-12': ['ladugarden-12'],   # samma prov med 12 bitar (2026-12-25)
    'pussel-lucka-10': ['julgranen', 'snogubben', 'julklappen'],   # julkalenderns lucka 10 (Sanna 2026-11-19: ett till julpussel)   # julkalenderns lucka 13 (Sanna 2026-11-17: tre pussel i stället för Lucia)
}


def anslut(PUSSEL, REPLIKER, FILMER_UT):
    """Lägger in pusslen ovan i motorns listor (de nya ersätter gamla med samma namn)."""
    namn = {p['namn'] for p in NYA}
    PUSSEL[:] = [p for p in PUSSEL if p['namn'] not in namn]
    for p in NYA:
        q = dict(p)
        for _, rid, text in p['ordning']:
            if rid: REPLIKER[rid] = text      # rid None: biten läggs tyst (ABC-mixen, Sanna 2026-12-08: färre kommentarer)
        REPLIKER[p['svar'][0]] = p['svar'][1]
        if 'bokstav' in p: REPLIKER[p['bokstav'][2]] = p['bokstav'][3]
        q['ordning'] = [(bit, rid) for bit, rid, _ in p['ordning']]
        q['svar'] = p['svar'][0]
        PUSSEL.append(q)
    FILMER_UT.update(FILMER)
