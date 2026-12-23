# Resa med bussen: mixen av Kritans resa (godkänd av Sanna 2026-12-23, *"Approve the plan"*)

**Sannas önskemål 23/12:** *"plan mix with 1 intro lilla kritan and outro and keep all inro with bus per video. in between use puzzles and gissa ljudet on theme x2"*.

Tolkat så här: ett Lilla Kritan-intro först och ett outro sist, varje resa behåller sitt bussintro (planeten), och i varje mellanrum kommer **två pussel och två Gissa ljudet** på temat från resan som just var. Ca 25 min.

## Ordningen

| # | Del | Ca tid | Läge |
|---|---|---|---|
| 1 | Intro Lilla Kritan, "Resa med bussen", lila | 0:09 | ✅ renderat 23/12, `intro/intro.mp4` (8,7 s) |
| 2 | **Bussen till bondgården** (108) med bussintrot | 4:25 | förhandsvisning finns, väntar på hoppet och Sannas ok |
| 3 | Pussel: hunden | 0:36 | ✅ renderat 23/12 i 1080p utan musik |
| 4 | Gissa ljudet: hästen | 0:31 | klar |
| 5 | Pussel: katten | 0:36 | ✅ renderat 23/12 i 1080p utan musik |
| 6 | Gissa ljudet: ankan | 0:30 | klar |
| 7 | **Bussen till savannen** (104) med bussintrot | 4:21 | godkänd |
| 8 | Pussel: noshörningen | 0:36 | bild och snitt klara 23/12, Malins repliker kvar |
| 9 | Gissa ljudet: ormen | 0:31 | **nytt**, repliker och prompter finns i `gissa-ljudet-savannen/` |
| 10 | Pussel: strutsen | 0:36 | bild och snitt klara 23/12, Malins repliker kvar |
| 11 | Gissa ljudet: flodhästen | 0:31 | **nytt**, repliker och prompter finns i `gissa-ljudet-savannen/` |
| 12 | **Bussen till Nordpolen** (106) med bussintrot | 4:28 | förhandsvisning finns, väntar på hoppet och Sannas ok |
| 13 | Pussel: kälken | 0:36 | ✅ renderat 23/12 i 1080p utan musik |
| 14 | Gissa ljudet: båten | 0:31 | klar |
| 15 | Pussel: vanten | 0:36 | ✅ renderat 23/12 i 1080p utan musik |
| 16 | Gissa ljudet: valrossen | 0:31 | **nytt**: bild, ljud och två repliker |
| 17 | **Bussen till djungeln** (107) med bussintrot, sist | ca 4:25 | inte hopsatt än |
| 18 | Prenumerera-kortet | 0:07 | klart |
| 19 | Outro | ca 0:07 | finns |

Summa ca 24:45. Pusseltiden är räknad ur filmerna med två och tre pussel, djungelns tid är uppskattad.

## Varför så

- **Bondgården först:** barnet känner igen djuren, och allt i första mellanrummet finns redan.
- **Djungeln sist:** papegojan som tutar som bussen är seriens roligaste slut. Då behövs inga djungelspel.
- **Spelen avslöjar inget:** inget av djuren i spelen är med i någon av de fyra resorna. Därför är inte apan, papegojan, elefanten eller lejonet med, fast de står i listan för Gissa ljudet: savannen. Traktorn är också borta, den kör på fältet i 108.
- **Pussel och ljud varannan gång**, så att det blir omväxling i mellanrummet.
- **Nordpolen:** renen hör till tundran och togs bort ur 106. Därför valrossen.

## Så klipps den

- Resorna börjar med sitt eget bussintro. De slutar **före** kritirisen och prenumerera-kortet, som bara kommer en gång, sist.
- *"Och hej då, nallen! Vi ses!"* sägs bara i sista resan. I de tre första slutar delen efter hejdå till platsen (*"Hej då, savannen!"*).
- Kritövergång (`verktyg/kritovergang/`) mellan resa och spel. Inget svep mellan spelen i samma mellanrum.
- Ett musikspår (`gissa-glad-plockig`) under hela mellanrummet. Resorna behåller savannens melodi.
- Varje pussel öppnar med sin egen replik (`RESA` i `pussel-prov.py`), så att inget sägs likadant två gånger.
- Resorna tas ur slutfilmerna, så mixen byggs när alla fyra är godkända.

## Att göra, i ordning

1. Gör klart 106, 107 och 108 (hoppet, hopsättning av 107, Sannas ok).
2. Nya spel: pusslen noshörningen och strutsen, Gissa ljudet ormen, flodhästen och valrossen. Kräver tre siluettbilder, tre ljud ([`nya-gissa.md`](nya-gissa.md)) och 13 korta repliker ([`rost.txt`](rost.txt)). **Fråga före krediter.**
3. Pusslen är sex egna filmer, `pussel-resa-1` … `-6` (hunden, katten, noshörningen, strutsen, kälken, vanten). `-3` och `-4` renderas när rösten finns.
4. Introt, `delar.sh`, bygget och QA.
5. Rätta minuterna på miniatyren och skriv kapitlen.

## YouTube (förslag)

- **Titel:** *Resa med bussen 🚌🦁 Savannen, Nordpolen, djungeln och bondgården | Pussel och gissa ljudet | Lilla Kritan*
- **Miniatyr:** `thumbnail/miniatyr-strimma.png` (utkast 23/12). Kon, lejonet, isbjörnen och papegojan ur de fyra resornas hjältebilder, nallen i bussfönstret. Byggs om med `thumbnail/hjalte.py` och `node verktyg/miniatyr-render.mjs resa-mix`.
- Ljudkrediten från 104 (*Underwater Blub by Department64, CC BY 4.0*) måste stå i mixens beskrivning.
