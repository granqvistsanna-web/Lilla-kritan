# Ljudet i Gissa teckningen på svenska och engelska (2026-12-13)

Samma ljudfel som i de tyska filmerna är rättade i 39 svenska och 35 engelska filmer. Bara ljudet är nytt: bild, repliker och tider är desamma. På YouTube är bara de fyra schemalagda svenska bytta.

- **Alla nivåer står på ett ställe:** [`ljudniva.json`](ljudniva.json), en rad per ljudfil, för svenska, engelska och tyska. `gissa.js` läser den i alla filmer.
- **Sakens eget ljud** är höjt där det drunknade i musiken. Ugglan har samma hoande som i den tyska (`uggla-4`), biets surr börjar 6,2 s in i filen.
- **Rösten hade samma fel som den tyska**, och mer på svenska: "Hmm." var starkare än frågan, och svaren var mycket starkare än frågan. Det är jämnat i alla filmer.
- **Två ljud till var nästan borta i alla språk:** musens pip och solens pling. De låg i filens första 20 millisekunder, som renderingen klipper bort. Nu används `mus-pip-8` och `tindra-3`. Den tyska musen godkändes därför av misstag i granskningen och är rättad, liksom tyska samlingen, cykeln, igelkotten, grisen, hästen, gungan och bollen.

| | Svenska före | efter | Engelska före | efter |
|---|---|---|---|---|
| Frågan mot "Hmm.", medel | 1,4 dB svagare | 2,6 dB starkare | 2,8 dB svagare | 2,8 dB starkare |
| Spridning mellan replikerna | 2,6 dB | 0,7 dB | 1,2 dB | 0,4 dB |
| Filmens ljudstyrka, medel | −20,9 LUFS | −21,3 LUFS | −21,7 LUFS | −21,8 LUFS |

De gamla filmerna ligger i `aldre/` bredvid varje film. De svenska versioner som laddades upp ligger kvar orörda i `export/` och `export/9x12/`. De engelska i `export/` är bytta till de nya, för de var aldrig uppladdade (på YouTube ligger novemberversionerna med den förra rösten).

## Filmerna och YouTube

YouTube-läget är från `youtube-text.md` och `videos.json`, inte kollat på YouTube. Siffrorna är sakens eget ljud för sig, starkaste ögonblicket, med nivån det har i filmen. Musiken ligger på ca −29 dB på svenska och −31 dB på engelska, så allt i närheten av eller under det drunknade. Filmerna överst i tabellerna är de som fick ett starkare ljud.

### Svenska

| Film | Sakens ljud före | efter | YouTube |
|---|---|---|---|
| ko | −33,7 | −18,4 | [publik sedan 8 nov](https://youtube.com/shorts/-edpL-n6_v8) |
| hona | −35,9 | −17,4 | [publik sedan 20 nov](https://youtube.com/shorts/IQC2f88gstI) |
| katt | −33,7 | −17,2 | [publik sedan 26 nov](https://youtube.com/shorts/jZPBfFGX6xs) |
| traktor | −34,3 | −20,3 | [publik sedan 30 nov](https://youtube.com/shorts/eXnBD1SAMMo) |
| gris | −28,2 | −17,6 | [publik sedan 11 nov](https://youtube.com/shorts/y0WqiKJE7MI) |
| hast | −26,9 | −17,4 | [publik sedan 17 nov](https://youtube.com/shorts/OlXvvL4doV0) |
| brandbil | −32,9 | −20,4 | [publik sedan 15 nov](https://youtube.com/shorts/69AsuKWj7Eo) |
| tag | −50,4 | −20,4 | [publik sedan 18 nov](https://youtube.com/shorts/uFDLhMZeO1w) |
| bat | −33,3 | −21,0 | [publik sedan 21 nov](https://youtube.com/shorts/WGA2RfH7jTM) |
| flygplan | −40,3 | −17,5 | [publik sedan 24 nov](https://youtube.com/shorts/zzhwyUsxh9s) |
| cykel | −32,0 | −17,5 | [publik sedan 27 nov](https://youtube.com/shorts/sJ-q_Xa_1GU) |
| gungbrada | −37,0 | −21,0 | [publik sedan 28 nov](https://youtube.com/shorts/xnzaB4dYBhw) |
| rutschkana | −43,0 | −20,4 | [publik sedan 16 nov](https://youtube.com/shorts/EZExyGjeBIg) |
| sandlada | −44,3 | −19,6 | [publik sedan 22 nov](https://youtube.com/shorts/UIAYfGG5-IU) |
| spade | −37,5 | −19,7 | [publik sedan 25 nov](https://youtube.com/shorts/Ke8p9l9DhhY) |
| boll | −28,7 | −17,5 | [publik sedan 10 nov](https://youtube.com/shorts/uvU9nrlU-V0) |
| gunga | −27,3 | −20,4 | [publik sedan 13 nov](https://youtube.com/shorts/M9ML72WS9-4) |
| uggla | −70,0 | −16,4 | [publik sedan 11 nov](https://youtube.com/shorts/P0VXRyw8kwg) |
| bi | −36,4 | −20,4 | [publik sedan 11 nov](https://youtube.com/shorts/fgFZBKJGBG8) |
| ekorre | −35,8 | −22,7 | [publik sedan 11 nov](https://youtube.com/shorts/FjpWmV9kaMU) |
| mus | −40,0 | −17,6 | [publik sedan 11 nov](https://youtube.com/shorts/lgdNMSaPBGU) |
| igelkott | −28,1 | −17,5 | [publik sedan 11 nov](https://youtube.com/shorts/FB6CIsvYr_s) |
| apple | −29,6 | −17,6 | inte uppladdad |
| glass | −45,3 | −22,2 | [schemalagd 23 dec, nya ljudet](https://youtube.com/shorts/0ngVRGeIdIc) |
| lov | −35,8 | −22,7 | [schemalagd 26 dec, nya ljudet](https://youtube.com/shorts/5IQEGX333oM) |
| pulka | −25,4 | −20,3 | inte uppladdad |
| sol | −68,2 | −17,6 | inte uppladdad |
| grot | −45,3 | −22,2 | inte uppladdad som Short |
| anka | −17,1 | −17,1 | [publik sedan 23 nov](https://youtube.com/shorts/1TM9MHyLRks) |
| hund | −19,3 | −19,3 | [publik sedan 29 nov](https://youtube.com/shorts/euSMm4f0fog) |
| far | −19,9 | −19,9 | [publik sedan 14 nov](https://youtube.com/shorts/ndBxGD5CDSg) |
| samling | – | – | inte uppladdad |
| buss | −18,0 | −18,0 | [publik sedan 12 nov](https://youtube.com/shorts/DuiFlys_4b8) |
| bil | −20,0 | −20,0 | [publik sedan 9 nov](https://youtube.com/shorts/vg0ui9T-T6I) |
| hink | −20,4 | −20,4 | [publik sedan 19 nov](https://youtube.com/shorts/GSVQhzD_AAM) |
| groda | −13,9 | −13,9 | [publik sedan 11 nov](https://youtube.com/shorts/cWJWSNncp9M) |
| blomma | −15,2 | −15,2 | [schemalagd 25 dec, nya ljudet](https://youtube.com/shorts/kXF6SJDE5Xk) |
| fagel | −13,0 | −13,0 | inte uppladdad |
| snogubbe | −19,0 | −19,0 | [schemalagd 21 dec, nya ljudet](https://youtube.com/shorts/ofJlEpMLJPQ) |

### Engelska

| Film | Sakens ljud före | efter | YouTube |
|---|---|---|---|
| apple | −29,6 | −17,6 | inte uppladdad |
| glass | −45,3 | −22,2 | inte uppladdad |
| lov | −35,8 | −22,7 | inte uppladdad |
| pulka | −25,4 | −20,3 | inte uppladdad |
| sol | −68,2 | −17,6 | inte uppladdad |
| gris | −28,2 | −17,6 | [publik sedan 11 nov](https://youtube.com/shorts/nDW04z3yISo) |
| hast | −26,9 | −17,4 | [publik sedan 17 nov](https://youtube.com/shorts/pitcVTQSAyE) |
| hona | −35,9 | −17,4 | [publik sedan 20 nov](https://youtube.com/shorts/5-U7RrSs10s) |
| katt | −33,7 | −17,2 | [publik sedan 26 nov](https://youtube.com/shorts/H36lM01JqTI) |
| ko | −33,7 | −18,4 | [publik sedan 8 nov](https://youtube.com/shorts/VaYoQ59rjd0) |
| traktor | −34,3 | −20,3 | [publik sedan 30 nov](https://youtube.com/shorts/6K58IDDpMg8) |
| bat | −33,3 | −21,0 | [publik sedan 21 nov](https://youtube.com/shorts/QHj_82jTRPo) |
| brandbil | −32,9 | −20,4 | [publik sedan 15 nov](https://youtube.com/shorts/o6UBKRxyKO0) |
| cykel | −32,0 | −17,5 | [publik sedan 27 nov](https://youtube.com/shorts/7ESdXjtH4fI) |
| flygplan | −40,3 | −17,5 | [publik sedan 24 nov](https://youtube.com/shorts/_II_13UDHcE) |
| tag | −50,4 | −20,4 | [publik sedan 18 nov](https://youtube.com/shorts/ohzroPGUeWw) |
| boll | −28,7 | −17,5 | [publik sedan 10 nov](https://youtube.com/shorts/_M5DRBn9OUc) |
| gunga | −27,3 | −20,4 | [publik sedan 13 nov](https://youtube.com/shorts/qIjjCyMGawA) |
| gungbrada | −37,0 | −21,0 | [publik sedan 16 nov](https://youtube.com/shorts/DNA-KvUf8Vs) |
| rutschkana | −43,0 | −20,4 | [publik sedan 22 nov](https://youtube.com/shorts/mTAcYYucY78) |
| sandlada | −44,3 | −19,6 | [publik sedan 25 nov](https://youtube.com/shorts/mo5Hg-CLN8E) |
| spade | −37,5 | −19,7 | [publik sedan 28 nov](https://youtube.com/shorts/cWCcp66g4Eo) |
| igelkott | −28,1 | −17,5 | inte uppladdad |
| uggla | −70,0 | −16,4 | inte uppladdad |
| blomma | −15,2 | −15,2 | inte uppladdad |
| fagel | −13,0 | −13,0 | inte uppladdad |
| snogubbe | −19,0 | −19,0 | inte uppladdad |
| anka | −17,1 | −17,1 | [publik sedan 23 nov](https://youtube.com/shorts/DWVf65mNejo) |
| far | −19,9 | −19,9 | [publik sedan 14 nov](https://youtube.com/shorts/aHkkT5b2Qnc) |
| hund | −19,3 | −19,3 | [publik sedan 29 nov](https://youtube.com/shorts/oi1ZsFkZWaM) |
| samling | – | – | [privat sedan 13 dec](https://youtube.com/shorts/p1ns4pn4REY) |
| bil | −20,0 | −20,0 | [publik sedan 9 nov](https://youtube.com/shorts/pOOlbXsCZkY) |
| buss | −18,0 | −18,0 | [publik sedan 12 nov](https://youtube.com/shorts/lXoFKfhjlfs) |
| hink | −20,4 | −20,4 | [publik sedan 19 nov](https://youtube.com/shorts/lceeJH4CFwk) |
| groda | −13,9 | −13,9 | inte uppladdad |

## Kvar att bestämma

- **Byta på YouTube:** en uppladdad film kan inte få nytt ljud, den måste laddas upp på nytt och förlorar visningarna. **De fyra schemalagda svenska (snögubben, glassen, blomman, löven) är bytta 13 december** med samma texter och tider, och de gamla är privata.
- **016 Blinka lilla stjärna** hade samma nästan stumma uggla på två ställen (0:21 och 2:24). Filmen i repot har `uggla-4` sedan 13 december, och den ligger på YouTube sedan samma dag (https://youtu.be/JC6coV6B3O0). 071 spelar inget ugglehoande i scenkoden. `uggla-1` till `uggla-3` är orörda.
- De liggande filmerna och de publicerade mixarna har kvar de gamla ljuden. De får de nya nivåerna nästa gång de renderas.
- **Nya ord** behöver en rad i `ljudniva.json` för `svar` och `saga`: rösten ska ligga lika starkt som frågan.
