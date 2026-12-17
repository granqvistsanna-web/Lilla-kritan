# Uppladdningsplan 2026-12-17 (förslag)

**Inget är uppladdat än.** Läget är hämtat ur `videos.json` (grenen `data`) och `youtube.md`-filerna, inte kollat i YouTube Studio. Planen väntar på Sannas godkännande.

## 1. Redan schemalagt – ingen åtgärd

| Kanal | Fullt till | Tider |
|---|---|---|
| lilla kritan | 2 jan | 05:00 julkalendern till 24/12; 12:00 varje dag till 2/1 (ABC H–P, 076, 077, 075, 080, 069); 17:00 bara 21, 22 och 24/12 |
| Tiny Crayon TV | 8 jan | 09:00 och 17:00 varje dag |
| Kleine Kreide | – | bara 023-de 27/12 och 065-de 28/2; resten är redan offentligt |
| Mała Kredka | – | inget uppladdat |

## 2. Kontrollera före 29/12

075, 076, 077, 080 och 075/076/077-en laddades upp 13/12, men filmerna i `film/` är skrivna 16/12 05:00. Längderna stämmer med `youtube.md` (075: 6:33), så det är troligen samma film, men jämför innan de går live 29/12–8/1. Är den nya annorlunda: ladda upp den, "Återanvänd detaljer", sätt den gamla privat (den är inte live, så det går bra).

## 3. Klart men inte uppladdat

| Video | Kanal | Saknas | Förslag |
|---|---|---|---|
| **T-grisen** Jultittut grisen (1:53) | lilla kritan | `youtube.md` och miniatyr | **Bråttom, jul.** Text + miniatyr nu, publicera 19/12 17:00 |
| JP-short-064-2 Rulla, rulla … snöboll! | lilla kritan (short) | text i `064…/shorts/texter.md` | 25/12 17:00 |
| JP-short-066-1 En röd pulka! | lilla kritan (short) | text i `066…/shorts/` | 26/12 17:00 |
| GA-pulka (stående) | lilla kritan (short) | text i `gissa/youtube-text.md` | 27/12 17:00 |
| JP-short-073-3 Vems spår är det? | lilla kritan (short) | text i `073…/shorts/` | 28/12 17:00 |
| ABC-SH-l2 Busiga kritan! | lilla kritan (short) | `youtube.md` finns | 29/12 17:00 |
| ABC-SH-n1 Vem är det? | lilla kritan (short) | `youtube.md` finns | 30/12 17:00 |
| 12 Gissa 16:9 (apelsin, banan, ärtskida, potatis, melon, pumpa, rödbeta, aubergine, lök, pizza, spagetti, hamburgare) + GA-sol/-blomma 16:9 | lilla kritan | – | **Fråga Sanna:** var för sig, eller en lång mix "Gissa teckningen: maten" (~6 min)? Liggande filmer blir inte shorts |
| 064-pl Zima w książeczce | Mała Kredka | `pl/youtube.md` finns | Kanalens första video, direkt; i Chrome |
| PUSSEL-mix-9-pl, -9b-pl | Mała Kredka | text | dag 2 och 3 efter 064-pl |

## 4. Väntar på Sannas granskning (Att granska, 39 st)

Inget av detta laddas upp förrän det är godkänt. När det blir klart går det in här:

- **lilla kritan:** 081, 082, 083, 084 (redan uppladdade som **privata** 16/12, bara schemalägga), 085, 087, 089, 090, 093, MIX-9, MIX-10, kedja-prov. Förslag: 12:00 från 3/1, en om dagen, Kritans musik (081–089) varannan dag med bokavsnitten emellan.
- **Tiny Crayon TV:** 081-en, 082-en → från 9/1 09:00.
- **Kleine Kreide:** 020, 021, 024, 049, 056, 060, 076-de → schemat är tomt, en om dagen 09:00 från dagen efter godkännandet.
- **Mała Kredka:** 065, 077, 073, 080, 066, 072, 075, 069, 049, 021, 024, 020, 076, 028, 026, 027, 058-pl, MIX-zima-pl → en om dagen efter 064-pl och pusslen.

## 5. Efter varje uppladdning

- `python3 verktyg/feedback.py status schemalagd <ep>` och länken på feedbacksidan.
- Länken överst i varje `youtube.md` (och i `kanal-de/kanal.md`, `kanal-pl/kanal.md`, `kanal-en/publicera-en.md`).
- Uppladdningen följer minnet *youtube-studio-automation* (10 MB-gränsen via lokal server, spellisterutan laddar sent, en batch per video). Mała Kredka görs i Chrome.
