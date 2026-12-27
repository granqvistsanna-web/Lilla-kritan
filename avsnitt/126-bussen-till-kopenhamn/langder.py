#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/kopenhamn_rader.rs
Som 124:s langder.py (samma läsare ur 110): finns rösten i assets/ljud/roster/bussen-till-kopenhamn/ mäts den, annars används uppskattningen här.
Efter inspelningen: kör det här, bygg om, sätt FIKA i stopp/src/kopenhamn_vag.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-kopenhamn.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-kopenhamn'
# raderna som står ordagrant i 110 och 124 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.5, '01b': 2.45, '02': 2.55, '03': 1.75, '04': .86, '05': 1.82, '06': .9, '07': 1.75, '08': 1.6, '09': 2.2, '10': 1.2, '11': 1.05, '12': 2.55, '13': .95, '14': 1.65, '15': 2.5, '16': 1.2, '17': 1.25,
            '18': 2.75, '19': .95, '20': 2.0, '21': 2.1, '22': 1.2, '23': 1.35, '24': 1.87, '25': 3.25, '26': 1.45, '27': 2.67, '28': 1.1, '29': 1.7, '30': 1.15, '31': 2.2, '32': .96, '33': 1.15, '34': 2.0, '35': 1.12, '36': .8, '37': 1.4,
            '38': 1.0, '39': .86, '40': 1.75, '41': 1.35, '42': 1.3, '43': .85, '44': 1.9, '45': 1.7, '46': 1.15, '47': 1.35, '48': 2.2, '49': .8, '50': .8, '51': .8, '52': .75, '53': 1.05, '54': 1.0, '55': .9, '56': 3.3, '57': 1.19,
            '58': 2.07, '59': 1.22, '60': 1.4, '61': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 126, skrivna av avsnitt/126-bussen-till-kopenhamn/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/kopenhamn_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
