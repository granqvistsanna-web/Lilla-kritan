#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/kapstaden_rader.rs
Som 124:s langder.py (samma läsare ur 110): finns rösten i assets/ljud/roster/bussen-till-kapstaden/ mäts den, annars används uppskattningen här.
Efter inspelningen: kör det här, bygg om, sätt FIKA i stopp/src/kapstaden_vag.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-kapstaden.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-kapstaden'
# raderna som står ordagrant i 110 och 124 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.5, '01b': 2.6, '02': 2.55, '03': 1.7, '04': .86, '05': 2.5, '06': 1.1, '07': 1.85, '08': 1.95, '10': 1.3, '11': 1.1, '12': 3.2, '13': .75, '14': 1.95, '15': 2.4, '16': 1.15, '17': 1.25,
            '18': 2.4, '19': 1.1, '20': 2.1, '21': 1.7, '22': 1.5, '23': 1.35, '24': 1.87, '25': 3.3, '26': 1.45, '27': 2.67, '28': 1.1, '29': 1.7, '30': .95, '31': 1.85, '32': .96, '33': .9, '34': 1.85, '35': 1.12, '36': 1.05, '37': 1.7,
            '38': 1.0, '39': .86, '40': 2.7, '41': .8, '42': 1.5, '43': 1.7, '44': 2.4, '45': 2.3, '46': 1.5, '47': 1.2, '48': 2.2, '49': .85, '50': .75, '51': 1.05, '52': 1.0, '53': .8, '54': .8, '55': .9, '56': 2.8, '57': 1.19,
            '58': 2.07, '59': 1.22, '60': 1.4, '61': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 132, skrivna av avsnitt/132-bussen-till-kapstaden/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/kapstaden_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
