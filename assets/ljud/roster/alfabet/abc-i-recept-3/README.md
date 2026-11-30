# Röster – Kritans ABC I

Sannas två ElevenLabs-tagningar mottagna 2026-11-30. Malin: 98,351 s. Olivia: 10,919 s. Båda mono, 44,1 kHz, MP3. Originalen finns i `produktion/ljud-original/roster/abc-i-recept-3/malin-1.mp3` och `olivia-1.mp3`; ursprungsnamn och SHA-256 finns i filmens `ljudkontroll/kallor.json`.

Här finns **68 aktiva M4A-klipp**: 60 berättarrepliker med Malin samt fem I-toner och tre ljudningsrader med Olivia. Pottan ingår i Malins inspelade repliker. Metadata med text, fil och exakta längder finns i `produktion/youtube/alfabet/abc-i-recept-3/malin-klipp.json`, `olivia-klipp.json` och `ljudning-klipp.json`. Ljudningslistan är ett urval av Olivias åtta klipp, inga extra inspelningar.

Råklipp: `malin-1/` och `olivia-1/`. De två automatiskt felklippta råfilerna `p-hmm` och `p-vem` är bevarade i `malin-1-automatisk/`. Gränsen mellan dem korrigerades till 12,48 s i originalets paus, så att hela hmm-ljudet kommer med i `p-hmm`. Den korrigerade gränskontrollen ger inga anmärkningar.

Klippens nivå är justerad med riktvärde cirka −3 dBFS och kontroll även av true peak efter AAC-kodning. Högsta uppmätta true peak är −3,3 dBTP. De avkodade klippens sample-toppar ligger mellan −7,0 och −3,3 dBFS. Alla klipp är hörbara och samtliga 68 filer finns. Det är nivåkontroll av enskilda röster; filmens slutmix återstår.

Malins repliker har jämförts maskinellt med manus, först per klipp och sedan i hela tagningens sammanhang. Hela tagningen bekräftar bland annat ”Is!”, ”Is börjar också på I” och ”Var är igelkotten nu?”, som texttolkningen hörde annorlunda i lösryckta klipp. Olivias korta I-toner gav upprepningar i automatisk transkription och delades därför efter pauserna i manusets ordning. Separat transkription av hennes tre ord ger ”I, I, igelkott. I, I, is. I, I, igloo.” Maskinell kontroll godkänner inte röstuttryck eller vokalernas uttal.

Kontrollfiler och korrigerade snitt finns i filmens `ljudkontroll/`. `bered-roster.py` i filmmappen kan återskapa nivåjusterade slutklipp och metadata från råklippen. Ingen ny röst har genererats och inga krediter har använts i detta arbete.

**30/11 kväll (Sanna: "remove aj from letter I sound effect"):** `x-nej` (andra tonen) och `x-undrar` lät som "aj". Båda är omgjorda ur Olivias rena första i i `x-nej` (samma längd, ny tonhöjd, inga krediter). Originalen ligger i `olivia-1/`.
