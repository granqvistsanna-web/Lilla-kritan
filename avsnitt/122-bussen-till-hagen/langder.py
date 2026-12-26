#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/hagen_rader.rs
Som 110:s langder.py (samma läsare): finns rösten i assets/ljud/roster/bussen-till-hagen/ mäts den, annars används uppskattningen här.
Efter inspelningen 28/12: kör det här, bygg om, sätt FIKA i stopp/src/hage.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-hagen.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-hagen'
# raderna som står ordagrant i 110 eller 120 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.35, '02': 2.55, '03': 1.4, '04': .86, '05': 1.82, '06': .85, '07': 1.25, '08': 1.55, '09': 1.15, '10': 1.05, '11': 2.6, '12': .9, '13': 3.5, '14': 1.75, '15': 1.45, '16': 1.15, '17': 1.1,
            '18': 2.4, '19': .85, '20': 1.7, '21': 2.8, '22': 1.5, '23': 1.2, '24': 1.3, '25': 1.87, '26': 3.0, '27': 1.45, '28': 2.67, '29': 1.1, '30': 1.7, '31': .75, '32': 2.1, '33': .96, '34': .95, '35': 1.85, '36': 1.12,
            '37': .85, '38': 1.45, '39': 1.0, '40': .86, '41': 2.4, '42': .8, '43': 1.95, '44': 2.6, '45': 1.45, '46': 1.75, '47': 1.15, '48': 1.35, '49': 2.2, '50': .8, '51': .8, '52': .8, '53': .75, '54': .8, '55': .85, '56': 1.0,
            '57': 3.1, '58': 1.19, '59': 2.07, '60': 1.22, '61': 1.15, '62': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 122, skrivna av avsnitt/122-bussen-till-hagen/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/hagen_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
