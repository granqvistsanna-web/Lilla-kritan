#!/usr/bin/env python3
"""Replikernas längder till koden: python3 langder.py  ->  produktion/kritans-resa/stopp/src/hav_rader.rs
Som 110:s langder.py (samma läsare): finns rösten i assets/ljud/roster/bussen-till-havet/ mäts den, annars används uppskattningen här.
Efter inspelningen 28/12: kör det här, bygg om, sätt FIKA i stopp/src/hav.rs till det fikan skriver ut, och rendera (nalle-flow/rendera-hav.sh)."""
import importlib.util
from pathlib import Path
H = Path(__file__).resolve().parent; R = H.parents[1]
sp = importlib.util.spec_from_file_location('l110', H.parent / '110-bussen-till-floden/langder.py'); L = importlib.util.module_from_spec(sp); sp.loader.exec_module(L)
L.H = H; L.ROST = R / 'assets/ljud/roster/bussen-till-havet'
# raderna som står ordagrant i 110 har samma tal som där, resten är skattade ur antalet stavelser i samma röst
L.GISSAT = {'01': 2.35, '01b': 1.75, '02': 2.55, '03': 1.4, '04': .86, '05': 1.82, '06': .95, '07': 2.4, '08': 1.95, '09': 1.35, '10': 1.25, '11': 1.05, '12': 2.7, '13': 1.15, '13b': 1.8, '14': 2.05, '15': 2.4, '15b': 2.7, '16': 1.45, '17': 1.1,
            '18': 3.0, '19': 1.1, '20': 1.5, '21': 2.2, '22': 1.5, '23': 1.4, '24': 1.35, '25': 1.87, '26': 3.0, '27': 1.45, '28': 2.67, '29': 1.1, '30': 1.7, '31': .95, '32': 1.9, '33': .96, '34': .9, '35': 1.9, '36': 1.12,
            '37': .95, '38': 1.8, '39': 1.0, '40': .86, '41': 1.6, '42': 1.0, '43': 1.7, '44': 2.4, '45': .95, '46': 2.0, '47': 1.25, '48': 1.35, '49': 2.2, '50': .85, '51': 1.05, '52': 1.0, '53': .95, '54': .85, '55': .95, '56': 1.1,
            '57': 2.96, '58': 1.19, '59': 2.07, '60': 1.22, '61': 1.2, '62': 1.93}
if __name__ == '__main__':
    r = L.rader(); assert {x[0] for x in r} == set(L.GISSAT), 'raderna och uppskattningarna stämmer inte'
    ny = '//! Malins längder i 120, skrivna av avsnitt/120-bussen-till-havet/langder.py: ändra inte för hand.\n' + ''.join(
        f'pub const R{n.upper()}: f64 = {l:.2f};{"" if fin else "   // uppskattad"}\n' for n, _, _, l, fin in r)
    f = R / 'produktion/kritans-resa/stopp/src/hav_rader.rs'
    if not f.exists() or f.read_text() != ny: f.write_text(ny)
    print(f'{len(r)} rader, {sum(x[4] for x in r)} inspelade, {sum(x[3] for x in r):.1f} s tal')
