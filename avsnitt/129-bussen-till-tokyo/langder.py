#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/tokyo_rader.rs
Som 124:s langder.py (samma läsare ur 110): finns rösten i assets/ljud/roster/bussen-till-tokyo/ mäts den, annars används uppskattningen här.
Efter inspelningen: kör det här, bygg om, sätt FIKA i stopp/src/tokyo_vag.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-tokyo.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-tokyo'
# raderna som står ordagrant i 110 och 124 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.4, '01b': 2.45, '02': 2.55, '03': 1.7, '04': .86, '05': 1.82, '06': .9, '07': 2.1, '08': 2.0, '10': 1.2, '11': 1.05, '12': 2.95, '13': .9, '14': 2.15, '15': 2.2, '16': 1.15, '17': 1.1,
            '18': 2.6, '19': 1.45, '20': 3.4, '21': 1.7, '22': 1.65, '23': 1.35, '24': 1.87, '25': 3.2, '26': 1.45, '27': 2.67, '28': 1.1, '29': 1.7, '30': 1.05, '30b': 1.5, '31': 1.75, '31b': 2.7, '32': .96, '33': 1.15, '34': 1.55, '35': 1.12, '36': .95, '37': 1.6,
            '38': 1.0, '39': .86, '40': 2.35, '41': 1.1, '42': 2.0, '43': 1.75, '44': 2.1, '45': 1.75, '46': 1.55, '47': 1.35, '48': 2.2, '49': .8, '50': .8, '51': 1.15, '52': 1.15, '53': .95, '54': .95, '55': .8, '56': 3.0, '57': 1.19,
            '58': 2.07, '59': 1.22, '60': 1.4, '61': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 129, skrivna av avsnitt/129-bussen-till-tokyo/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/tokyo_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
