#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/washington_rader.rs
Som 124:s langder.py (samma läsare ur 110): finns rösten i assets/ljud/roster/bussen-till-washington/ mäts den, annars används uppskattningen här.
Efter inspelningen: kör det här, bygg om, sätt FIKA i stopp/src/washington_vag.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-washington.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-washington'
# raderna som står ordagrant i 110 och 124 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.55, '01b': 2.6, '02': 2.55, '03': 1.85, '04': .86, '05': 2.2, '06': 1.1, '07': 2.2, '08': 2.35, '10': 1.5, '11': 1.05, '12': 2.9, '13': 1.55, '14': 1.5, '15': 2.1, '16': 1.5, '17': 1.3,
            '18': 2.75, '19': .85, '20': 1.95, '21': 2.6, '22': 1.15, '23': 1.35, '24': 1.87, '25': 3.4, '26': 1.45, '27': 2.67, '28': 1.1, '29': 1.7, '30': 1.05, '31': 2.45, '32': .96, '33': 1.45, '34': 1.95, '35': 1.12, '36': .95, '37': 1.8,
            '38': 1.0, '39': .86, '40': 1.95, '41': 1.05, '42': 2.0, '43': 3.0, '44': 2.0, '45': 2.9, '46': 1.15, '47': 1.2, '48': 2.2, '49': .95, '50': .95, '51': .7, '52': .7, '53': .9, '54': .95, '55': 1.05, '56': 2.6, '57': 1.19,
            '58': 2.07, '59': 1.22, '60': 1.5, '61': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 130, skrivna av avsnitt/130-bussen-till-washington/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/washington_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
