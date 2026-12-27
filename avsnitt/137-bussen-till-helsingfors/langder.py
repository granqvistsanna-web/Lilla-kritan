#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/helsingfors_rader.rs
Som 132:s langder.py (samma läsare ur 110): finns rösten i assets/ljud/roster/bussen-till-helsingfors/ mäts den, annars används uppskattningen här.
Efter inspelningen: kör det här, bygg om, sätt FIKA i stopp/src/helsingfors_vag.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-helsingfors.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-helsingfors'
# raderna som står ordagrant i 110, 124 och 132 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.5, '01b': 2.6, '02': 2.55, '03': 1.75, '04': .86, '05': 2.3, '06': .85, '07': 1.75, '08': 2.35, '10': 1.25, '11': 1.1, '12': 2.9, '13': 1.35, '14': 2.3, '15': 2.1, '16': 1.2, '17': 1.25,
            '18': 2.75, '19': .85, '20': 1.75, '21': 2.0, '22': 1.2, '23': 1.35, '24': 1.87, '25': 3.3, '26': 1.45, '27': 2.67, '28': 1.1, '29': 1.7, '30': .85, '31': 1.95, '32': .96, '33': .8, '34': 1.35, '35': 1.12, '36': .85, '37': 1.25,
            '38': 1.0, '39': .86, '40': 2.75, '41': 1.3, '42': 1.4, '43': 1.95, '43b': 1.75, '44': 1.7, '45': 1.25, '46': 1.45, '47': 1.2, '48': 2.2, '49': .8, '50': .75, '51': .75, '52': 1.0, '53': .8, '54': .75, '55': .95, '56': 2.7, '57': 1.19,
            '58': 2.07, '59': 1.22, '60': 1.4, '61': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 137, skrivna av avsnitt/137-bussen-till-helsingfors/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/helsingfors_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
