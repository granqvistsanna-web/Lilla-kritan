# Savannens melodi (avsnitt 104, och fast melodi i alla resor)

**A är savannens melodi** (Sanna 2026-12-29: *"use this for savanna savann-badd-a.mp3"*), `savann-badd-a-lang.m4a` på −15,4 dB (lika starkt som B på −13,9). B var melodin i alla resor 23–29/12 och ligger kvar i resorna som inte fått en egen, se [`../README.md`](../README.md#melodier-per-plats).

Egen mjuk bädd till *Bussen till savannen*, inte byggd på jingeln (Sanna 22/12: *"but create new tune for this video"*). ElevenLabs Music via API:t, 2 tagningar à 90 s, G-dur som jingeln, bara instrument. Prompterna ligger i `gor.py`.

| Fil | Sort | Song-id | Ljudstyrka |
|---|---|---|---|
| `savann-badd-a.mp3` | kalimba, nylongitarr, 80 slag/min | `LubxMIorm9PsqEYXUESG` | −13,8 LUFS |
| `savann-badd-b.mp3` | marimba och träflöjt, 84 slag/min | `9NJYdRUSnoWIq2jaAsrU` | −16,6 LUFS |

**Vald: B** (Sanna 22/12: först *"Melody A"*, sedan *"use melody b instead"*). `savann-badd-b-lang.m4a` är B loopad och jämnad till 5:00 (`python3 slinga.py b`, skarvar vid 78, 155 och 232 s); den ligger på −13,9 dB i hela filmen (`produktion/kritans-resa/nalle-flow/ljud/bygg-ljud.py`), bussljud C på −13 dB, inget savannljud. I provet (`produktion/kritans-resa/nalle-flow/ljud/melodi-a.mp4`, `-b.mp4`): a −20,2 dB, b −17,4 dB, bussljud C −7 dB. Båda tar slut med tystnad de sista sekunderna, så de måste skarvas med övertoning när de loopas. A är ca 4 dB starkare efter 27 s.
